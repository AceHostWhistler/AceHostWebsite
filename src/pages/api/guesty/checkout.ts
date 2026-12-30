import { sweepExpiredHolds } from "@/lib/guesty/holds";
import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import { createQuote, listingTermsDetails, nightsBetween, WEBSITE_SOURCE } from "@/lib/guesty/booking";
import { agreementMetadata } from "@/lib/bookingAgreement";
import {
  secretOfferCoupon,
  secretOfferForPath,
  secretOfferPagePath,
} from "@/data/listings/secretOffers";
import { guestyListingForPath } from "@/data/guestyListingMap";
import { guestyHomeCardFeePercent } from "@/data/listings/websiteCardFees";
import { BookBody, clientIp, sendError, throttled } from "@/lib/guesty/api";
import { BOOKING_TERMS_PATH, BOOKING_TERMS_VERSION } from "@/data/bookingTerms";
import { depositMetadata } from "@/lib/damageDeposit";
import {
  createWebsiteDirectQuote,
  websiteDirectCardFeePercent,
  websiteDirectForPath,
} from "@/lib/websiteDirect/booking";
import {
  BALANCE_DAYS_BEFORE,
  balanceDueDate,
  canOfferSplit,
  cardFee,
  cardFeePercent,
  cardPaymentsEnabled,
  foldCardFeeIntoQuote,
  DEPOSIT_PERCENT,
  STRIPE_MIN_SESSION_MINUTES,
  getStripe,
  money,
  splitMoney,
  toMinor,
} from "@/lib/payments";

/**
 * POST /api/guesty/checkout  (guest details, same body as /book)
 *   1. fresh Guesty quote (the price never comes from the browser)
 *   2. Stripe Checkout Session that authorizes the card but does not capture
 *      yet. Dates are not held in Guesty. /api/stripe/webhook re-checks
 *      availability, creates the reservation, then captures (or voids the
 *      authorization if the dates are gone).
 *   -> { url } to redirect to.
 *
 * GET  /api/guesty/checkout?session_id=  -> { paid, datesUnavailable, confirmationCode }
 * POST /api/guesty/checkout?cancel=1 { sessionId } -> expires an open session
 *   (guest pressed back on Stripe).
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

function metaValue(s: string, max = 500) {
  return s.slice(0, max);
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
  const direct = websiteDirectForPath(body.path);
  const listing = guestyListingForPath(body.path);
  if (!direct && !listing) return res.status(404).json({ error: "This property can't be booked online" });
  const offer = listing ? secretOfferForPath(body.offer, body.path) : undefined;

  const rawQuote = direct
    ? await createWebsiteDirectQuote(direct, body.checkIn, body.checkOut, body.guests)
    : await createQuote(listing!.guestyId, body.checkIn, body.checkOut, body.guests, secretOfferCoupon(offer));
  // Guesty / website-direct stay total is what we record on the reservation.
  // The same card-processing amount as before is folded into accommodation and charged on Stripe.
  const feePercent = direct ? websiteDirectCardFeePercent(direct) : guestyHomeCardFeePercent(listing!.guestyId);
  const fee = cardFee(rawQuote.total, feePercent);
  const quote = foldCardFeeIntoQuote(rawQuote, feePercent);
  const grand = quote.total;
  const plan = body.paymentPlan === "deposit" && canOfferSplit(body.checkIn) ? "deposit" : "full";
  const parts = splitMoney(grand);
  const chargeNow = plan === "deposit" ? parts.now : grand;
  const stayParts = splitMoney(rawQuote.total);
  const stayNow = plan === "deposit" ? stayParts.now : rawQuote.total;

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    `${(req.headers["x-forwarded-proto"] as string) || "http"}://${req.headers.host}`;
  const nights = nightsBetween(body.checkIn, body.checkOut);
  const currency = quote.currency.toLowerCase();
  const displayName = direct ? direct.nickname : listing!.nickname;
  const metadata: Record<string, string> = {
    bookingState: "pending",
    property: displayName,
    path: body.path,
    checkIn: body.checkIn,
    checkOut: body.checkOut,
    guests: String(body.guests),
    firstName: metaValue(body.firstName, 80),
    lastName: metaValue(body.lastName, 80),
    phone: metaValue(body.phone, 30),
    guestEmail: metaValue(body.email, 120),
    acceptedTerms: `yes, version ${metaValue(body.termsVersion || BOOKING_TERMS_VERSION, 40)}`,
    // When, from where and for what home the guest ticked the terms box (for the signed agreement PDF).
    agreement: agreementMetadata({
      acceptedAt: new Date().toISOString(),
      ip: clientIp(req),
      home: direct
        ? { location: "Whistler, BC, Canada", checkInTime: "16:00", checkOutTime: "10:00", maxGuests: direct.guests }
        : await listingTermsDetails(listing!.guestyId).catch(() => null),
      taxes: quote.lines.filter((l) => l.isTax).map((l) => ({ title: l.title, amount: l.amount })),
      total: grand,
    }),
    ...depositMetadata(body.path, body.checkIn, body.checkOut),
    stayTotal: rawQuote.total.toFixed(2),
    stayNow: stayNow.toFixed(2),
    stayBalance: plan === "deposit" ? stayParts.later.toFixed(2) : "0",
    cardFee: fee.toFixed(2),
    cardFeePercent: String(feePercent),
    paymentPlan: plan,
    depositPercent: plan === "deposit" ? String(DEPOSIT_PERCENT) : "100",
    remaining: plan === "deposit" ? toMinor(parts.later).toString() : "0",
    balanceDueDate: plan === "deposit" ? balanceDueDate(body.checkIn) : "",
    source: WEBSITE_SOURCE,
    ...(direct
      ? { websiteDirect: "1", websiteDirectSlug: direct.slug }
      : { guestyListingId: listing!.guestyId }),
    ...(offer ? { offerToken: offer.token, offerName: offer.name, couponCode: offer.couponCode } : {}),
  };

  // Guests on a private offer page go back to it, not the public listing.
  const returnPath = offer ? secretOfferPagePath(offer) : body.path;
  const nickname = displayName.replace(/^[A-Z]+ - /, "");
  const due = plan === "deposit" ? balanceDueDate(body.checkIn) : "";
  const lineName =
    plan === "deposit"
      ? `${nickname}: ${DEPOSIT_PERCENT}% due today (${nights} nights)`
      : `${nickname}: ${nights} nights`;
  const lineDesc =
    plan === "deposit"
      ? `${body.checkIn} to ${body.checkOut}, ${body.guests} guests. Includes cleaning and taxes. Remaining ${money(parts.later, quote.currency)} is charged automatically ${BALANCE_DAYS_BEFORE} days before arrival (${due}).`
      : `${body.checkIn} to ${body.checkOut}, ${body.guests} guests. Includes cleaning and taxes.`;

  const depositAmount = Number(metadata.depositAmount) || 0;
  const depositNote = depositAmount
    ? ` (${money(depositAmount, quote.currency)}, held 3 days before arrival and released 5 days after departure)`
    : "";

  const session = await getStripe().checkout.sessions.create({
    mode: "payment",
    ...(process.env.STRIPE_PAYMENT_METHOD_CONFIGURATION
      ? { payment_method_configuration: process.env.STRIPE_PAYMENT_METHOD_CONFIGURATION }
      : {}),
    excluded_payment_method_types: ["klarna", "affirm", "afterpay_clearpay"],
    customer_email: body.email,
    // Card saved on every booking (balance and any damage charges).
    customer_creation: "always" as const,
    client_reference_id: metaValue(
      `${direct ? direct.slug : listing!.guestyId}:${body.checkIn}:${body.checkOut}`,
      200
    ),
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
      capture_method: "manual",
      metadata,
      description: `AceHost ${displayName} ${body.checkIn} to ${body.checkOut}`,
      setup_future_usage: "off_session" as const,
    },
    custom_text: {
      submit: {
        message:
          plan === "deposit"
            ? `By paying you agree to the [AceHost Booking Terms and Conditions](${origin}${BOOKING_TERMS_PATH}) and authorize AceHost to securely save your card, charge the remaining ${money(parts.later, quote.currency)} on ${due} (${BALANCE_DAYS_BEFORE} days before arrival), and place the damage deposit hold${depositNote}.`
            : `By paying you agree to the [AceHost Booking Terms and Conditions](${origin}${BOOKING_TERMS_PATH}) and authorize AceHost to securely save your card and place the damage deposit hold${depositNote}.`,
      },
    },
    success_url: `${origin}${returnPath}?booking=paid&session_id={CHECKOUT_SESSION_ID}#book`,
    cancel_url: `${origin}${returnPath}?booking=cancelled#book`,
  });

  return res.status(200).json({ url: session.url, sessionId: session.id });
}

async function status(req: NextApiRequest, res: NextApiResponse) {
  const id = z.string().startsWith("cs_").parse(req.query.session_id);
  const s = await getStripe().checkout.sessions.retrieve(id);
  const state = s.metadata?.bookingState ?? "";
  const datesUnavailable = state === "unavailable";
  const paid = s.payment_status === "paid" && !datesUnavailable;
  return res.status(200).json({
    paid,
    pending: s.status === "complete" && !paid && !datesUnavailable,
    datesUnavailable,
    status: s.status,
    confirmationCode:
      s.metadata?.websiteConfirmationCode || s.metadata?.guestyConfirmationCode || null,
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
  if (s.status === "open") await stripe.checkout.sessions.expire(id);
  return res.status(200).json({ ok: true });
}
