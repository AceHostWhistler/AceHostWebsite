import type { NextApiRequest, NextApiResponse } from "next";
import type Stripe from "stripe";
import { confirmReservation, recordReservationPayment, releaseHold } from "@/lib/guesty/booking";
import { BALANCE_DAYS_BEFORE, emailTeam, esc, fromMinor, getStripe, money } from "@/lib/payments";
import {
  BALANCE_META_PLAN,
  recordBalancePayment,
  scheduleBalanceInvoice,
} from "@/lib/stripeBalance";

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
 *   checkout.session.completed → Guesty reservation "confirmed" + payment recorded
 *   checkout.session.expired   → Guesty hold declined (dates released)
 *   invoice.paid               → remaining 51% recorded in Guesty
 *   invoice.payment_failed     → team email + Stripe hosted invoice link for the guest
 * Returns non-2xx on Guesty failures so Stripe retries.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return res.status(500).json({ error: "STRIPE_WEBHOOK_SECRET not set" });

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
      await onPaid(event.data.object);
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

async function onPaid(session: Stripe.Checkout.Session) {
  const m = session.metadata ?? {};
  const reservationId = m.guestyReservationId;
  if (!reservationId || session.payment_status !== "paid") return;

  const stripe = getStripe();
  const full = await stripe.checkout.sessions.retrieve(session.id, {
    expand: ["payment_intent.payment_method"],
  });
  const piObj = full.payment_intent;
  const pi = piObj && typeof piObj !== "string" ? piObj : null;
  const piId = pi?.id ?? (typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id);
  const currency = (session.currency ?? "cad").toUpperCase();
  const paid = (session.amount_total ?? 0) / 100;
  const stayTotal = Number(m.stayTotal) || paid;
  const stayNow = Number(m.stayNow) || stayTotal;
  const fee = Number(m.cardFee) || 0;
  const plan = m.paymentPlan === "deposit" ? "deposit" : "full";

  const status = await confirmReservation(reservationId);
  if (status !== "confirmed") {
    // The hold was declined/cancelled (e.g. by the team) before the guest
    // finished paying. Don't re-book automatically (the dates may be gone):
    // alert the team once, and acknowledge so Stripe stops retrying.
    if (!pi?.metadata?.guestyPaidButInactiveAlerted) {
      await emailTeam(
        `ACTION NEEDED: guest PAID but reservation is ${status} - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
        `<h2>Card payment received for a reservation that is no longer active</h2>
         <p>Guesty reservation <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong> is
         <strong>${esc(status)}</strong>, but the guest has paid ${money(paid, currency)} by card
         (Stripe ${esc(piId ?? session.id)}).</p>
         <p>Either reinstate the booking in Guesty (if the dates are still free) or refund the payment in Stripe.</p>
         <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
         <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
         <strong>Guest:</strong> ${esc(session.customer_details?.name ?? "")} ${esc(session.customer_details?.email ?? "")}</p>`,
        session.customer_details?.email ?? undefined
      );
      if (pi) await stripe.paymentIntents.update(pi.id, { metadata: { guestyPaidButInactiveAlerted: "1" } });
    }
    return;
  }

  // Record the payment once: Stripe may deliver the event more than once, so
  // mark the PaymentIntent after recording and skip if it is already marked.

  if (!pi?.metadata?.guestyPaymentRecorded) {
    await recordReservationPayment({
      reservationId,
      // Guesty ledger is the stay only; the card fee stays in Stripe.
      amount: stayNow,
      confirmationCode: m.guestyConfirmationCode || undefined,
      note:
        plan === "deposit"
          ? `49% deposit paid by card on acehost.ca via Stripe (${piId ?? session.id}). Guest paid ${money(paid, currency)} incl. card fee. Remaining stay ${money(Number(m.stayBalance) || 0, currency)} due ${m.balanceDueDate || `${BALANCE_DAYS_BEFORE} days before arrival`}.`
          : `Paid in full by card on acehost.ca via Stripe (${piId ?? session.id}). Guest paid ${money(paid, currency)} incl. ${m.cardFeePercent ?? ""}% card processing fee of ${money(fee, currency)}.`,
    });
    if (pi) await stripe.paymentIntents.update(pi.id, { metadata: { guestyPaymentRecorded: "1" } });

    await emailTeam(
      `Website booking PAID - ${m.property} - ${m.checkIn} to ${m.checkOut}`,
      `<h2>Card payment received</h2>
       <p>Guesty reservation <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong> is now
       <strong>confirmed</strong>. Stripe processed the card; Guesty has a recorded payment only.</p>
       <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
       <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
       <strong>Plan:</strong> ${plan === "deposit" ? `49% today, 51% on ${esc(m.balanceDueDate || "scheduled date")}` : "paid in full"}<br/>
       <strong>Paid today:</strong> ${money(paid, currency)} (stay ${money(stayNow, currency)} + card fee share)<br/>
       <strong>Guest:</strong> ${esc(session.customer_details?.name ?? "")} ${esc(session.customer_details?.email ?? "")}</p>`,
      session.customer_details?.email ?? undefined
    );
  }

  const remainingMinor = Number(m.remaining) || 0;
  if (plan === "deposit" && remainingMinor > 0 && pi && !pi.metadata?.balanceInvoiceId) {
    const customerId = typeof full.customer === "string" ? full.customer : full.customer?.id;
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

async function onExpired(session: Stripe.Checkout.Session) {
  const reservationId = session.metadata?.guestyReservationId;
  if (!reservationId || session.payment_status === "paid") return;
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
