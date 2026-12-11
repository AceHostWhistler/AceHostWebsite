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
  cardFee,
  cardFeePercent,
  cardPaymentsEnabled,
  CHECKOUT_HOLD_MINUTES,
  STRIPE_MIN_SESSION_MINUTES,
  emailTeam,
  esc,
  getStripe,
  money,
  toMinor,
} from "@/lib/payments";

/**
 * POST /api/guesty/checkout  (guest details, same body as /book)
 *   1. fresh Guesty quote (the price never comes from the browser)
 *   2. "reserved" reservation, source Website: blocks the dates everywhere
 *   3. Stripe Checkout Session for quote total + card processing fee, with the
 *      reservation id in metadata. /api/stripe/webhook confirms the
 *      reservation when paid and cancels it when the session expires.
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
    cardFee: fee.toFixed(2),
    cardFeePercent: String(cardFeePercent()),
    source: WEBSITE_SOURCE,
  };

  let session;
  try {
    session = await getStripe().checkout.sessions.create({
      mode: "payment",
      // Payment methods come from Stripe dashboard → Settings → Payment methods
      // (keep it to Cards: the fee below is a card processing fee).
      ...(process.env.STRIPE_PAYMENT_METHOD_CONFIGURATION
        ? { payment_method_configuration: process.env.STRIPE_PAYMENT_METHOD_CONFIGURATION }
        : {}),
      // Pay-later methods aren't cards: keep them out so the fee stays a card fee.
      excluded_payment_method_types: ["klarna", "affirm", "afterpay_clearpay"],
      customer_email: body.email,
      client_reference_id: booking.reservationId,
      // Stripe requires at least 30 minutes (+1 for clock skew). Our own sweep
      // (lib/guesty/holds) closes it after CHECKOUT_HOLD_MINUTES if unpaid.
      expires_at: Math.floor(Date.now() / 1000) + STRIPE_MIN_SESSION_MINUTES * 60 + 60,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency,
            unit_amount: toMinor(quote.total),
            product_data: {
              name: `${listing.nickname.replace(/^[A-Z]+ - /, "")}: ${nights} nights`,
              description: `${body.checkIn} to ${body.checkOut}, ${body.guests} guests. Includes cleaning fee and taxes.`,
            },
          },
        },
        ...(fee > 0
          ? [
              {
                quantity: 1,
                price_data: {
                  currency,
                  unit_amount: toMinor(fee),
                  product_data: { name: `Card processing fee (${cardFeePercent()}%)` },
                },
              },
            ]
          : []),
      ],
      metadata,
      payment_intent_data: {
        metadata,
        description: `AceHost ${listing.nickname} ${body.checkIn}–${body.checkOut}${booking.confirmationCode ? ` (${booking.confirmationCode})` : ""}`,
      },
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
     <strong>Stay total:</strong> ${money(quote.total, quote.currency)} + card fee ${money(fee, quote.currency)}</p>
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
