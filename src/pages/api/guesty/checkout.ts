import { sweepExpiredHolds } from "@/lib/guesty/holds";
import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import {
  createQuote,
  createReservationFromQuote,
  nightsBetween,
  releaseHold,
  WEBSITE_SOURCE,
} from "@/lib/guesty/booking";
import { guestyListingForPath } from "@/data/guestyListingMap";
import { BookBody, clientIp, sendError, throttled } from "@/lib/guesty/api";
import {
  BALANCE_DAYS_BEFORE,
  balanceDueDate,
  canOfferSplit,
  cardFee,
  cardFeePercent,
  cardPaymentsEnabled,
  CHECKOUT_HOLD_MINUTES,
  DEPOSIT_PERCENT,
  STRIPE_MIN_SESSION_MINUTES,
  emailTeam,
  esc,
  getStripe,
  money,
  splitMoney,
  toMinor,
} from "@/lib/payments";

/**
 * POST /api/guesty/checkout  (guest details, same body as /book)
 *   1. fresh Guesty quote (the price never comes from the browser)
 *   2. "reserved" reservation, source Website: blocks the dates everywhere
 *   3. Stripe Checkout Session for one amount (stay + card fee, or 49% of that).
 *      Split bookings save the card and charge the remaining 51% 30 days before
 *      arrival. /api/stripe/webhook confirms the reservation when paid and
 *      cancels it when the session expires.
 *   -> { url } to redirect to.
 *
 * GET  /api/guesty/checkout?session_id=  -> { paid, confirmationCode }
 * POST /api/guesty/checkout?cancel=1 { sessionId } -> expires an open session
 *   (guest pressed back on Stripe) so the hold is released straight away.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await sweepExpiredHolds();
  try {
    if (req.method === "GET") return await status(req, res);
    if (req.method !== "POST") return res.status(405).end();
    if (req.query.cancel) return await cancel(req, res);
    return await create(req, res);
  } catch (err) {
    return sendError(res, err);
  }
}

async function create(req: NextApiRequest, res: NextApiResponse) {
  if (!cardPaymentsEnabled()) {
    return res.status(400).json({ error: "Card payment isn't available right now. Please choose wire transfer." });
  }
  const body = BookBody.parse(req.body);
  if (body.company) return res.status(200).json({ ok: true }); // bot
  if (throttled(clientIp(req))) {
    return res.status(429).json({ error: "Too many booking attempts. Please contact us directly." });
  }
  const listing = guestyListingForPath(body.path);
  if (!listing) return res.status(404).json({ error: "This property can't be booked online" });

  const quote = await createQuote(listing.guestyId, body.checkIn, body.checkOut, body.guests);
  const fee = cardFee(quote.total);
  const grand = Math.round((quote.total + fee) * 100) / 100;
  const plan = body.paymentPlan === "deposit" && canOfferSplit(body.checkIn) ? "deposit" : "full";
  const parts = splitMoney(grand);
  const chargeNow = plan === "deposit" ? parts.now : grand;
  const stayParts = splitMoney(quote.total);
  const stayNow = plan === "deposit" ? stayParts.now : quote.total;
  const booking = await createReservationFromQuote(
    quote,
    { firstName: body.firstName, lastName: body.lastName, email: body.email, phone: body.phone },
    "reserved"
  );

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    `${(req.headers["x-forwarded-proto"] as string) || "http"}://${req.headers.host}`;
  const nights = nightsBetween(body.checkIn, body.checkOut);
  const currency = quote.currency.toLowerCase();
  const metadata = {
    guestyReservationId: booking.reservationId,
    guestyConfirmationCode: booking.confirmationCode ?? "",
    guestyListingId: listing.guestyId,
    property: listing.nickname,
    checkIn: body.checkIn,
    checkOut: body.checkOut,
    guests: String(body.guests),
    stayTotal: quote.total.toFixed(2),
    stayNow: stayNow.toFixed(2),
    stayBalance: plan === "deposit" ? stayParts.later.toFixed(2) : "0",
    cardFee: fee.toFixed(2),
    cardFeePercent: String(cardFeePercent()),
    paymentPlan: plan,
    depositPercent: plan === "deposit" ? String(DEPOSIT_PERCENT) : "100",
    remaining: plan === "deposit" ? toMinor(parts.later).toString() : "0",
    balanceDueDate: plan === "deposit" ? balanceDueDate(body.checkIn) : "",
    source: WEBSITE_SOURCE,
  };

  const nickname = listing.nickname.replace(/^[A-Z]+ - /, "");
  const due = plan === "deposit" ? balanceDueDate(body.checkIn) : "";
  const lineName =
    plan === "deposit"
      ? `${nickname}: ${DEPOSIT_PERCENT}% due today (${nights} nights)`
      : `${nickname}: ${nights} nights`;
  const lineDesc =
    plan === "deposit"
      ? `${body.checkIn} to ${body.checkOut}, ${body.guests} guests. Includes cleaning, taxes and a ${cardFeePercent()}% card fee. Remaining ${money(parts.later, quote.currency)} is charged automatically ${BALANCE_DAYS_BEFORE} days before arrival (${due}).`
      : `${body.checkIn} to ${body.checkOut}, ${body.guests} guests. Includes cleaning, taxes and a ${cardFeePercent()}% card fee.`;

  let session;
  try {
    session = await getStripe().checkout.sessions.create({
      mode: "payment",
      // Payment methods come from Stripe dashboard → Settings → Payment methods
      // (keep it to Cards: the fee is a card processing fee).
      ...(process.env.STRIPE_PAYMENT_METHOD_CONFIGURATION
        ? { payment_method_configuration: process.env.STRIPE_PAYMENT_METHOD_CONFIGURATION }
        : {}),
      // Pay-later methods aren't cards: keep them out so the fee stays a card fee.
      excluded_payment_method_types: ["klarna", "affirm", "afterpay_clearpay"],
      customer_email: body.email,
      ...(plan === "deposit" ? { customer_creation: "always" as const } : {}),
      client_reference_id: booking.reservationId,
      // Stripe requires at least 30 minutes (+1 for clock skew). Our own sweep
      // (lib/guesty/holds) closes it after CHECKOUT_HOLD_MINUTES if unpaid.
      expires_at: Math.floor(Date.now() / 1000) + STRIPE_MIN_SESSION_MINUTES * 60 + 60,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency,
            unit_amount: toMinor(chargeNow),
            product_data: {
              name: lineName,
              description: lineDesc.slice(0, 500),
            },
          },
        },
      ],
      metadata,
      payment_intent_data: {
        metadata,
        description: `AceHost ${listing.nickname} ${body.checkIn} to ${body.checkOut}${booking.confirmationCode ? ` (${booking.confirmationCode})` : ""}`,
        ...(plan === "deposit" ? { setup_future_usage: "off_session" as const } : {}),
      },
      ...(plan === "deposit"
        ? {
            custom_text: {
              submit: {
                message: `By paying you authorize AceHost to securely save your card and charge the remaining ${money(parts.later, quote.currency)} on ${due} (${BALANCE_DAYS_BEFORE} days before arrival).`,
              },
            },
          }
        : {}),
      success_url: `${origin}${body.path}?booking=paid&session_id={CHECKOUT_SESSION_ID}#book`,
      cancel_url: `${origin}${body.path}?booking=cancelled#book`,
    });
  } catch (err) {
    // No checkout: release the dates again.
    await releaseHold(booking.reservationId).catch((e) =>
      console.error("[checkout] could not cancel hold", booking.reservationId, e)
    );
    throw err;
  }

  await emailTeam(
    `Website booking awaiting card payment – ${listing.nickname} – ${body.checkIn} → ${body.checkOut}`,
    `<h2>Card checkout started on acehost.ca</h2>
     <p>Dates are held in Guesty as <strong>reserved</strong> (source ${WEBSITE_SOURCE}),
     confirmation code <strong>${esc(booking.confirmationCode ?? "n/a")}</strong>.
     The hold is confirmed automatically when the guest pays, or released after ${CHECKOUT_HOLD_MINUTES} minutes if they don't.</p>
     <p><strong>Property:</strong> ${esc(listing.nickname)}<br/>
     <strong>Dates:</strong> ${body.checkIn} → ${body.checkOut} (${nights} nights), ${body.guests} guests<br/>
     <strong>Stay total:</strong> ${money(quote.total, quote.currency)} + card fee ${money(fee, quote.currency)}<br/>
     <strong>Charging today:</strong> ${money(chargeNow, quote.currency)}${plan === "deposit" ? ` (${DEPOSIT_PERCENT}%). Remaining ${money(parts.later, quote.currency)} on ${due}.` : " (paid in full)."}</p>
     <p><strong>Guest:</strong> ${esc(body.firstName)} ${esc(body.lastName)}, ${esc(body.email)}, ${esc(body.phone)}</p>
     ${body.message ? `<p><strong>Message:</strong><br/>${esc(body.message).replace(/\n/g, "<br/>")}</p>` : ""}`,
    body.email
  );

  return res.status(200).json({ url: session.url, sessionId: session.id });
}

async function status(req: NextApiRequest, res: NextApiResponse) {
  const id = z.string().startsWith("cs_").parse(req.query.session_id);
  const s = await getStripe().checkout.sessions.retrieve(id);
  return res.status(200).json({
    paid: s.payment_status === "paid",
    status: s.status,
    confirmationCode: s.metadata?.guestyConfirmationCode || null,
    checkIn: s.metadata?.checkIn ?? null,
    checkOut: s.metadata?.checkOut ?? null,
    guests: Number(s.metadata?.guests) || null,
    paymentPlan: s.metadata?.paymentPlan ?? "full",
    balanceDueDate: s.metadata?.balanceDueDate || null,
  });
}

async function cancel(req: NextApiRequest, res: NextApiResponse) {
  const id = z.object({ sessionId: z.string().startsWith("cs_") }).parse(req.body).sessionId;
  const stripe = getStripe();
  const s = await stripe.checkout.sessions.retrieve(id);
  // Expiring fires checkout.session.expired, and the webhook releases the hold.
  if (s.status === "open") await stripe.checkout.sessions.expire(id);
  return res.status(200).json({ ok: true });
}
