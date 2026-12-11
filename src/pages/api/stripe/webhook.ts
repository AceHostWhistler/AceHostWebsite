import type { NextApiRequest, NextApiResponse } from "next";
import type Stripe from "stripe";
import { confirmReservation, recordReservationPayment, releaseHold } from "@/lib/guesty/booking";
import { emailTeam, esc, getStripe, money } from "@/lib/payments";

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
  const piId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
  const pi = piId ? await stripe.paymentIntents.retrieve(piId) : null;
  const currency = (session.currency ?? "cad").toUpperCase();
  const paid = (session.amount_total ?? 0) / 100;
  const stayTotal = Number(m.stayTotal) || paid;
  const fee = Number(m.cardFee) || 0;

  const status = await confirmReservation(reservationId);
  if (status !== "confirmed") {
    // The hold was declined/cancelled (e.g. by the team) before the guest
    // finished paying. Don't re-book automatically (the dates may be gone):
    // alert the team once, and acknowledge so Stripe stops retrying.
    if (!pi?.metadata?.guestyPaidButInactiveAlerted) {
      await emailTeam(
        `ACTION NEEDED: guest PAID but reservation is ${status} – ${m.property} – ${m.checkIn} → ${m.checkOut}`,
        `<h2>Card payment received for a reservation that is no longer active</h2>
         <p>Guesty reservation <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong> is
         <strong>${esc(status)}</strong>, but the guest has paid ${money(paid, currency)} by card
         (Stripe ${esc(piId ?? session.id)}).</p>
         <p>Either reinstate the booking in Guesty (if the dates are still free) or refund the payment in Stripe.</p>
         <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
         <strong>Dates:</strong> ${esc(m.checkIn ?? "")} → ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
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
      // The reservation total in Guesty is the stay; the card fee is on top.
      amount: stayTotal,
      confirmationCode: m.guestyConfirmationCode || undefined,
      note: `Paid by card on acehost.ca via Stripe (${piId ?? session.id}). Guest paid ${money(paid, currency)} incl. ${m.cardFeePercent ?? ""}% card processing fee of ${money(fee, currency)}.`,
    });
    if (pi) await stripe.paymentIntents.update(pi.id, { metadata: { guestyPaymentRecorded: "1" } });

    await emailTeam(
      `Website booking PAID – ${m.property} – ${m.checkIn} → ${m.checkOut}`,
      `<h2>Card payment received</h2>
       <p>Guesty reservation <strong>${esc(m.guestyConfirmationCode || reservationId)}</strong> is now
       <strong>confirmed</strong> and the payment is recorded.</p>
       <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
       <strong>Dates:</strong> ${esc(m.checkIn ?? "")} → ${esc(m.checkOut ?? "")}, ${esc(m.guests ?? "")} guests<br/>
       <strong>Paid:</strong> ${money(paid, currency)} (stay ${money(stayTotal, currency)} + card fee ${money(fee, currency)})<br/>
       <strong>Guest:</strong> ${esc(session.customer_details?.name ?? "")} ${esc(session.customer_details?.email ?? "")}</p>`,
      session.customer_details?.email ?? undefined
    );
  }
}

async function onExpired(session: Stripe.Checkout.Session) {
  const reservationId = session.metadata?.guestyReservationId;
  if (!reservationId || session.payment_status === "paid") return;
  await releaseHold(reservationId);
}
