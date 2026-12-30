import { placeDepositIfDue } from "@/lib/damageDeposit";
import { createAgreement, type Agreement } from "@/lib/bookingAgreement";
import type { NextApiRequest, NextApiResponse } from "next";
import type Stripe from "stripe";
import {
  bookConfirmedIfAvailable,
  confirmReservation,
  DATES_UNAVAILABLE_MESSAGE,
  isAvailabilityError,
  recordReservationPayment,
  releaseHold,
  abandonUnpaidReservation,
} from "@/lib/guesty/booking";
import { BALANCE_DAYS_BEFORE, emailTeam, esc, fromMinor, getStripe, money } from "@/lib/payments";
import { secretOfferByToken, secretOfferCoupon } from "@/data/listings/secretOffers";
import {
  BALANCE_META_PLAN,
  recordBalancePayment,
  scheduleBalanceInvoice,
} from "@/lib/stripeBalance";
import {
  bookWebsiteDirectStay,
  releaseWebsiteDirectStay,
  websiteDirectBySlug,
} from "@/lib/websiteDirect/booking";

/** Stripe needs the exact raw bytes to verify the signature. */
export const config = { api: { bodyParser: false } };

async function rawBody(req: NextApiRequest): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  return Buffer.concat(chunks);
}

/**
 * POST /api/stripe/webhook
 * Events (Stripe dashboard → Developers → Webhooks):
 *   checkout.session.completed → re-check dates, confirm in Guesty, then capture
 *     (or void the authorization if the dates are gone)
 *   checkout.session.expired   → no-op for new checkouts (dates were never held);
 *     still releases leftover pre-payment Guesty holds
 *   invoice.paid               → remaining 51% recorded in Guesty
 *   invoice.payment_failed     → team email + Stripe hosted invoice link for the guest
 * Returns non-2xx on Guesty failures so Stripe retries.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return res.status(500).json({ error: "STRIPE_WEBHOOK_SECRET is not set" });

  let event: Stripe.Event;
  try {
    const sig = req.headers["stripe-signature"];
    if (typeof sig !== "string") throw new Error("missing stripe-signature");
    event = getStripe().webhooks.constructEvent(await rawBody(req), sig, secret);
  } catch (err) {
    console.warn("[stripe webhook] bad signature", (err as Error).message);
    return res.status(400).json({ error: "Invalid signature" });
  }

  try {
    if (event.type === "checkout.session.completed") {
      await onCheckoutCompleted(event.data.object);
    } else if (event.type === "checkout.session.expired") {
      await onExpired(event.data.object);
    } else if (event.type === "invoice.paid") {
      await recordBalancePayment(event.data.object);
    } else if (event.type === "invoice.payment_failed") {
      await onInvoiceFailed(event.data.object);
    }
    return res.status(200).json({ received: true });
  } catch (err) {
    console.error("[stripe webhook]", event.type, event.id, err);
    return res.status(500).json({ error: "Handler failed" });
  }
}

function paymentIntent(obj: Stripe.PaymentIntent | string | null | undefined) {
  return obj && typeof obj !== "string" ? obj : null;
}

async function onCheckoutCompleted(session: Stripe.Checkout.Session) {
  // Payment links the team sends by email are not website bookings: never
  // confirm or record anything in Guesty for them.
  if (session.payment_link) return;
  const m = session.metadata ?? {};
  if (m.websiteDirect === "1") {
    const stripe = getStripe();
    const full = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ["payment_intent.payment_method"],
    });
    const meta = { ...m, ...(full.metadata ?? {}) };
    const pi = paymentIntent(full.payment_intent);
    if (!pi) throw new Error("checkout session has no payment intent");
    await finalizeWebsiteDirectStay(full, pi, meta);
    return;
  }
  if (!m.guestyListingId && !m.guestyReservationId) return;

  const stripe = getStripe();
  const full = await stripe.checkout.sessions.retrieve(session.id, {
    expand: ["payment_intent.payment_method"],
  });
  const meta = { ...m, ...(full.metadata ?? {}) };
  const pi = paymentIntent(full.payment_intent);

  // Old checkouts created a Guesty hold before Stripe. Keep confirming those.
  if (meta.guestyReservationId && !meta.bookingState) {
    if ((full.payment_status === "paid" || pi?.status === "succeeded") && pi) {
      await confirmLegacyHold(full, pi, meta);
    }
    return;
  }

  if (meta.bookingState === "unavailable") return;
  if (!pi) throw new Error("checkout session has no payment intent");

  await finalizeAuthorizedStay(full, pi, meta);
}

async function finalizeWebsiteDirectStay(
  session: Stripe.Checkout.Session,
  pi: Stripe.PaymentIntent,
  m: Stripe.Metadata
) {
  const stripe = getStripe();
  if (m.bookingState === "unavailable") return;
  if (m.bookingState === "confirmed" && m.websiteConfirmationCode) {
    await recordWebsiteDirectPayment(session, pi, m);
    return;
  }
  if (pi.status === "canceled") {
    await stripe.checkout.sessions.update(session.id, {
      metadata: { ...m, bookingState: "unavailable" },
    });
    return;
  }

  const listing = websiteDirectBySlug(m.websiteDirectSlug || "");
  const checkIn = m.checkIn;
  const checkOut = m.checkOut;
  const guests = Number(m.guests);
  const email =
    m.guestEmail ||
    session.customer_details?.email ||
    session.customer_email ||
    "";
  if (!listing || !checkIn || !checkOut || !guests || !m.firstName || !m.lastName || !email) {
    throw new Error("checkout session is missing website-direct booking fields");
  }

  let confirmationCode = m.websiteConfirmationCode || "";
  if (!confirmationCode) {
    try {
      const booked = await bookWebsiteDirectStay({
        listing,
        checkIn,
        checkOut,
        guests,
        email,
        sessionId: session.id,
      });
      confirmationCode = booked.stay.confirmationCode;
      await stripe.checkout.sessions.update(session.id, {
        metadata: {
          ...m,
          websiteConfirmationCode: confirmationCode,
          bookingState: "booked",
        },
      });
      await stripe.paymentIntents.update(pi.id, {
        metadata: { websiteConfirmationCode: confirmationCode, websiteDirect: "1" },
      });
    } catch (err) {
      if (!isAvailabilityError(err)) throw err;
      await voidOrRefund(pi);
      await stripe.checkout.sessions.update(session.id, {
        metadata: { ...m, bookingState: "unavailable" },
      });
      await emailTeam(
        `Card not charged: dates no longer available - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
        `<h2>A guest reached checkout after the dates were taken</h2>
         <p>We did not charge the card. The guest will see: <em>${esc(DATES_UNAVAILABLE_MESSAGE)}</em></p>
         <p>This stay is website-only and is not in Guesty.</p>
         <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
         <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
         <strong>Guest:</strong> ${esc(session.customer_details?.name ?? `${m.firstName ?? ""} ${m.lastName ?? ""}`)} ${esc(email)}</p>`,
        email
      );
      return;
    }
  }

  if (pi.status === "requires_capture") {
    try {
      await stripe.paymentIntents.capture(pi.id);
    } catch (err) {
      await releaseWebsiteDirectStay(listing.slug, session.id).catch((e) =>
        console.error("[stripe webhook] could not release website-direct stay after failed capture", session.id, e)
      );
      await stripe.checkout.sessions.update(session.id, {
        metadata: { ...m, websiteConfirmationCode: "", bookingState: "pending" },
      });
      throw err;
    }
    const captured = await stripe.paymentIntents.retrieve(pi.id, { expand: ["payment_method"] });
    Object.assign(pi, captured);
  }

  if (pi.status !== "succeeded") {
    throw new Error(`payment intent ${pi.id} is ${pi.status} after capture`);
  }

  await stripe.checkout.sessions.update(session.id, {
    metadata: {
      ...m,
      websiteConfirmationCode: confirmationCode,
      bookingState: "confirmed",
    },
  });

  await recordWebsiteDirectPayment(session, pi, {
    ...m,
    websiteConfirmationCode: confirmationCode,
  });
  await placeDepositIfDue(pi.id);
}

async function recordWebsiteDirectPayment(
  session: Stripe.Checkout.Session,
  pi: Stripe.PaymentIntent,
  m: Stripe.Metadata
) {
  const confirmationCode = m.websiteConfirmationCode;
  if (!confirmationCode) return;
  const stripe = getStripe();
  const currency = (session.currency ?? "cad").toUpperCase();
  const paid = (session.amount_total ?? pi.amount_received ?? 0) / 100;
  const plan = m.paymentPlan === "deposit" ? "deposit" : "full";

  if (!pi.metadata?.websitePaymentEmailed) {
    const agreement = agreementParts(await createAgreement({ session, pi, meta: m }));
    await emailTeam(
      `Website-only booking PAID - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
      `<h2>Card payment received (website only, not in Guesty)</h2>
       <p>Confirmation <strong>${esc(confirmationCode)}</strong>. This stay is on the website backend only.
       Do not look for it in Guesty.</p>
       <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
       <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
       <strong>Plan:</strong> ${plan === "deposit" ? `49% today, 51% on ${esc(m.balanceDueDate || "scheduled date")}` : "paid in full"}<br/>
       <strong>Paid today:</strong> ${money(paid, currency)}<br/>
       <strong>Guest:</strong> ${esc(session.customer_details?.name ?? "")} ${esc(session.customer_details?.email ?? "")}</p>
       ${agreement.html}`,
      session.customer_details?.email ?? undefined,
      agreement.attachments
    );
    await stripe.paymentIntents.update(pi.id, { metadata: { websitePaymentEmailed: "1" } });
  }

  const remainingMinor = Number(m.remaining) || 0;
  if (plan === "deposit" && remainingMinor > 0 && !pi.metadata?.balanceInvoiceId) {
    const customerId = typeof session.customer === "string" ? session.customer : session.customer?.id;
    const pm = pi.payment_method;
    const paymentMethodId = typeof pm === "string" ? pm : pm && !("deleted" in pm && pm.deleted) ? pm.id : null;
    if (!customerId) {
      await emailTeam(
        `ACTION NEEDED: ${m.property} deposit paid but card could not be saved`,
        `<p>The 49% deposit was paid, but Stripe did not return a customer id so the remaining 51%
         cannot be charged automatically. Please send the guest a payment link for
         ${money(fromMinor(remainingMinor), currency)} due ${esc(m.balanceDueDate || "")}.</p>
         <p>Website-only confirmation <strong>${esc(confirmationCode)}</strong> (not in Guesty).</p>`
      );
    } else {
      const invoiceId = await scheduleBalanceInvoice({
        customerId,
        paymentMethodId,
        remainingMinor,
        currency: (session.currency ?? "cad").toLowerCase(),
        dueDate: m.balanceDueDate,
        metadata: m,
        description: `Remaining 51% for ${m.property ?? "AceHost stay"} ${m.checkIn} to ${m.checkOut}`,
      });
      await stripe.paymentIntents.update(pi.id, { metadata: { balanceInvoiceId: invoiceId } });
      if (!paymentMethodId) {
        await emailTeam(
          `ACTION NEEDED: no saved card for ${m.property} balance due ${m.balanceDueDate}`,
          `<p>Deposit paid, but the card could not be saved for an automatic charge.
           A Stripe invoice will be emailed on ${esc(m.balanceDueDate || "the due date")}
           with a secure link for the remaining ${money(fromMinor(remainingMinor), currency)}.</p>
           <p>Website-only confirmation <strong>${esc(confirmationCode)}</strong> (not in Guesty).</p>`
        );
      }
    }
  }
}

async function finalizeAuthorizedStay(
  session: Stripe.Checkout.Session,
  pi: Stripe.PaymentIntent,
  m: Stripe.Metadata
) {
  const stripe = getStripe();
  if (m.bookingState === "confirmed" && m.guestyReservationId) {
    await recordStayPayment(session, pi, m);
    await emailOfferUsed(session, pi, m);
    return;
  }

  if (pi.status === "canceled") {
    await stripe.checkout.sessions.update(session.id, {
      metadata: { ...m, bookingState: "unavailable" },
    });
    return;
  }

  let reservationId = m.guestyReservationId;
  let confirmationCode = m.guestyConfirmationCode || "";

  if (!reservationId) {
    const listingId = m.guestyListingId;
    const checkIn = m.checkIn;
    const checkOut = m.checkOut;
    const guests = Number(m.guests);
    const email =
      m.guestEmail ||
      session.customer_details?.email ||
      session.customer_email ||
      "";
    if (!listingId || !checkIn || !checkOut || !guests || !m.firstName || !m.lastName || !email) {
      throw new Error("checkout session is missing booking fields");
    }
    try {
      const { booking } = await bookConfirmedIfAvailable(
        listingId,
        checkIn,
        checkOut,
        guests,
        {
          firstName: m.firstName,
          lastName: m.lastName,
          email,
          phone: m.phone || "n/a",
        },
        offerCouponFromMetadata(m)
      );
      reservationId = booking.reservationId;
      confirmationCode = booking.confirmationCode ?? "";
      await stripe.checkout.sessions.update(session.id, {
        metadata: {
          ...m,
          guestyReservationId: reservationId,
          guestyConfirmationCode: confirmationCode,
          bookingState: "booked",
        },
      });
      await stripe.paymentIntents.update(pi.id, {
        metadata: { guestyReservationId: reservationId, guestyConfirmationCode: confirmationCode },
      });
    } catch (err) {
      if (!isAvailabilityError(err)) throw err;
      await voidOrRefund(pi);
      await stripe.checkout.sessions.update(session.id, {
        metadata: { ...m, bookingState: "unavailable" },
      });
      const currency = (session.currency ?? "cad").toUpperCase();
      await emailTeam(
        `Card not charged: dates no longer available - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
        `<h2>A guest reached checkout after the dates were taken</h2>
         <p>We did not charge the card. The guest will see: <em>${esc(DATES_UNAVAILABLE_MESSAGE)}</em></p>
         <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
         <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
         <strong>Guest:</strong> ${esc(session.customer_details?.name ?? `${m.firstName ?? ""} ${m.lastName ?? ""}`)} ${esc(email)}</p>`,
        email
      );
      return;
    }
  }

  if (pi.status === "requires_capture") {
    try {
      await stripe.paymentIntents.capture(pi.id);
    } catch (err) {
      await abandonUnpaidReservation(reservationId).catch((e) =>
        console.error("[stripe webhook] could not release after failed capture", reservationId, e)
      );
      await stripe.checkout.sessions.update(session.id, {
        metadata: { ...m, guestyReservationId: "", guestyConfirmationCode: "", bookingState: "pending" },
      });
      throw err;
    }
    const captured = await stripe.paymentIntents.retrieve(pi.id, { expand: ["payment_method"] });
    Object.assign(pi, captured);
  }

  if (pi.status !== "succeeded") {
    throw new Error(`payment intent ${pi.id} is ${pi.status} after capture`);
  }

  await stripe.checkout.sessions.update(session.id, {
    metadata: {
      ...m,
      guestyReservationId: reservationId,
      guestyConfirmationCode: confirmationCode,
      bookingState: "confirmed",
    },
  });

  await recordStayPayment(session, pi, {
    ...m,
    guestyReservationId: reservationId,
    guestyConfirmationCode: confirmationCode,
  });
  await emailOfferUsed(session, pi, { ...m, guestyConfirmationCode: confirmationCode });
  await placeDepositIfDue(pi.id);
}

/** The coupon a private offer checkout was priced with, so Guesty books the same price. */
function offerCouponFromMetadata(m: Stripe.Metadata) {
  if (!m.couponCode) return undefined;
  const offer = secretOfferByToken(m.offerToken);
  return offer && offer.couponCode === m.couponCode
    ? secretOfferCoupon(offer)
    : { code: m.couponCode, label: "Private offer discount" };
}

/** One email per paid booking made through a private offer link. */
async function emailOfferUsed(session: Stripe.Checkout.Session, pi: Stripe.PaymentIntent, m: Stripe.Metadata) {
  if (!m.offerToken || pi.metadata?.offerEmailed) return;
  const currency = (session.currency ?? "cad").toUpperCase();
  const paid = (session.amount_total ?? pi.amount_received ?? 0) / 100;
  const stayTotal = Number(m.stayTotal) || paid;
  await emailTeam(
    `Private offer link used: ${m.offerName || m.property} - ${m.checkIn} to ${m.checkOut}`,
    `<h2>Someone booked through a private offer link</h2>
     <p><strong>Offer:</strong> ${esc(m.offerName ?? "")} (Guesty coupon ${esc(m.couponCode ?? "")})<br/>
     <strong>Property:</strong> ${esc(m.property ?? "")}<br/>
     <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
     <strong>Stay total:</strong> ${money(stayTotal, currency)}<br/>
     <strong>Paid today:</strong> ${money(paid, currency)}${m.paymentPlan === "deposit" ? ` (49% deposit, balance due ${esc(m.balanceDueDate || "later")})` : ""}<br/>
     <strong>Guesty confirmation:</strong> ${esc(m.guestyConfirmationCode ?? "")}<br/>
     <strong>Guest:</strong> ${esc(session.customer_details?.name ?? `${m.firstName ?? ""} ${m.lastName ?? ""}`)} ${esc(m.guestEmail ?? session.customer_details?.email ?? "")}</p>`,
    m.guestEmail || session.customer_details?.email || undefined
  );
  await getStripe().paymentIntents.update(pi.id, { metadata: { offerEmailed: "1" } });
}


/** The signed agreement line + attachment for a "booking PAID" email. */
function agreementParts(a: Agreement | null) {
  if (!a) {
    return {
      html: `<p><strong>Signed booking agreement:</strong> could not be created automatically. The guest accepted the Booking Terms at checkout (see acceptedTerms on the Stripe payment).</p>`,
      attachments: undefined,
    };
  }
  return {
    html: `<p><strong>Signed booking agreement:</strong> attached (${esc(a.filename)}).${a.url ? ` A copy is also saved in Stripe: <a href="${esc(a.url)}">open the PDF</a>.` : ""}</p>`,
    attachments: [{ filename: a.filename, content: a.content, contentType: "application/pdf" }],
  };
}

async function voidOrRefund(pi: Stripe.PaymentIntent) {
  const stripe = getStripe();
  if (pi.status === "requires_capture") {
    await stripe.paymentIntents.cancel(pi.id);
    return;
  }
  if (pi.status === "succeeded") {
    await stripe.refunds.create({ payment_intent: pi.id });
  }
}

async function recordStayPayment(
  session: Stripe.Checkout.Session,
  pi: Stripe.PaymentIntent,
  m: Stripe.Metadata
) {
  const reservationId = m.guestyReservationId;
  if (!reservationId) return;
  const stripe = getStripe();
  const currency = (session.currency ?? "cad").toUpperCase();
  const paid = (session.amount_total ?? pi.amount_received ?? 0) / 100;
  const stayTotal = Number(m.stayTotal) || paid;
  const stayNow = Number(m.stayNow) || stayTotal;
  const plan = m.paymentPlan === "deposit" ? "deposit" : "full";
  const piId = pi.id;

  if (!pi.metadata?.guestyPaymentRecorded) {
    await recordReservationPayment({
      reservationId,
      amount: stayNow,
      confirmationCode: m.guestyConfirmationCode || undefined,
      note:
        plan === "deposit"
          ? `49% deposit paid by card on acehost.ca via Stripe (${piId}). Guest paid ${money(paid, currency)}. Remaining stay ${money(Number(m.stayBalance) || 0, currency)} due ${m.balanceDueDate || `${BALANCE_DAYS_BEFORE} days before arrival`}.`
          : `Paid in full by card on acehost.ca via Stripe (${piId}). Guest paid ${money(paid, currency)}.`,
    });
    await stripe.paymentIntents.update(pi.id, { metadata: { guestyPaymentRecorded: "1" } });

    const agreement = agreementParts(await createAgreement({ session, pi, meta: m }));
    await emailTeam(
      `Website booking PAID - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
      `<h2>Card payment received</h2>
       <p>Guesty reservation <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong> is now
       <strong>confirmed</strong>. Stripe processed the card; Guesty has a recorded payment only.</p>
       <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
       <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
       <strong>Plan:</strong> ${plan === "deposit" ? `49% today, 51% on ${esc(m.balanceDueDate || "scheduled date")}` : "paid in full"}<br/>
       <strong>Paid today:</strong> ${money(paid, currency)}<br/>
       <strong>Guest:</strong> ${esc(session.customer_details?.name ?? "")} ${esc(session.customer_details?.email ?? "")}</p>
       ${agreement.html}`,
      session.customer_details?.email ?? undefined,
      agreement.attachments
    );
  }

  const remainingMinor = Number(m.remaining) || 0;
  if (plan === "deposit" && remainingMinor > 0 && !pi.metadata?.balanceInvoiceId) {
    const customerId = typeof session.customer === "string" ? session.customer : session.customer?.id;
    const pm = pi.payment_method;
    const paymentMethodId = typeof pm === "string" ? pm : pm && !("deleted" in pm && pm.deleted) ? pm.id : null;
    if (!customerId) {
      await emailTeam(
        `ACTION NEEDED: ${m.property} deposit paid but card could not be saved`,
        `<p>The 49% deposit was paid, but Stripe did not return a customer id so the remaining 51%
         cannot be charged automatically. Please send the guest a payment link for
         ${money(fromMinor(remainingMinor), currency)} due ${esc(m.balanceDueDate || "")}.</p>
         <p>Guesty <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong></p>`
      );
    } else {
      const invoiceId = await scheduleBalanceInvoice({
        customerId,
        paymentMethodId,
        remainingMinor,
        currency: (session.currency ?? "cad").toLowerCase(),
        dueDate: m.balanceDueDate,
        metadata: m,
        description: `Remaining 51% for ${m.property ?? "AceHost stay"} ${m.checkIn} to ${m.checkOut}`,
      });
      await stripe.paymentIntents.update(pi.id, { metadata: { balanceInvoiceId: invoiceId } });
      if (!paymentMethodId) {
        await emailTeam(
          `ACTION NEEDED: no saved card for ${m.property} balance due ${m.balanceDueDate}`,
          `<p>Deposit paid, but the card could not be saved for an automatic charge.
           A Stripe invoice will be emailed on ${esc(m.balanceDueDate || "the due date")}
           with a secure link for the remaining ${money(fromMinor(remainingMinor), currency)}.</p>
           <p>Guesty <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong></p>`
        );
      }
    }
  }
}

async function confirmLegacyHold(
  session: Stripe.Checkout.Session,
  pi: Stripe.PaymentIntent,
  m: Stripe.Metadata
) {
  const reservationId = m.guestyReservationId;
  if (!reservationId) return;
  const stripe = getStripe();
  const status = await confirmReservation(reservationId);
  if (status !== "confirmed") {
    if (!pi.metadata?.guestyPaidButInactiveAlerted) {
      await emailTeam(
        `ACTION NEEDED: guest PAID but reservation is ${status} - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
        `<h2>Card payment received for a reservation that is no longer active</h2>
         <p>Guesty reservation <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong> is
         <strong>${esc(status)}</strong>, but the guest has paid ${money((session.amount_total ?? 0) / 100, (session.currency ?? "cad").toUpperCase())} by card
         (Stripe ${esc(pi.id)}).</p>
         <p>Either reinstate the booking in Guesty (if the dates are still free) or refund the payment in Stripe.</p>
         <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
         <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
         <strong>Guest:</strong> ${esc(session.customer_details?.name ?? "")} ${esc(session.customer_details?.email ?? "")}</p>`,
        session.customer_details?.email ?? undefined
      );
      await stripe.paymentIntents.update(pi.id, { metadata: { guestyPaidButInactiveAlerted: "1" } });
    }
    return;
  }
  await recordStayPayment(session, pi, m);
}

async function onExpired(session: Stripe.Checkout.Session) {
  const reservationId = session.metadata?.guestyReservationId;
  if (!reservationId || session.payment_status === "paid") return;
  if (session.metadata?.bookingState === "confirmed") return;
  await releaseHold(reservationId);
}

async function onInvoiceFailed(invoice: Stripe.Invoice) {
  const m = invoice.metadata ?? {};
  if (m.paymentPlan !== BALANCE_META_PLAN) return;
  const currency = (invoice.currency ?? "cad").toUpperCase();
  const url = invoice.hosted_invoice_url;
  await emailTeam(
    `ACTION NEEDED: stay balance declined - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
    `<h2>The remaining 51% card charge was declined</h2>
     <p>Guesty reservation <strong>${esc(m.guestyConfirmationCode || m.guestyReservationId || "")}</strong>
     is still confirmed. Stripe will retry, and the guest can pay via the secure invoice link.</p>
     <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
     <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}<br/>
     <strong>Amount:</strong> ${money(fromMinor(invoice.amount_due ?? 0), currency)}</p>
     ${url ? `<p><a href="${esc(url)}">Guest payment link</a></p>` : ""}
     <p>You will also see this decline in the Stripe dashboard. Guesty does not charge the card.</p>`
  );
}
