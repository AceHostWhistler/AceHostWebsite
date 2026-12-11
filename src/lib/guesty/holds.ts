/**
 * 10-minute card-payment holds.
 *
 * Stripe Checkout sessions can't expire sooner than 30 minutes, so on normal
 * site traffic (calendar, quote, search, checkout calls) we ask Stripe for open
 * website checkout sessions older than CHECKOUT_HOLD_MINUTES, close them and
 * release their Guesty holds. Runs at most every 20 seconds per server, so
 * almost every request skips it. If nobody visits, Stripe's own 30-minute expiry
 * still releases the dates through the webhook.
 */
import { releaseHold } from "./booking";
import { CHECKOUT_HOLD_MINUTES, cardPaymentsEnabled, getStripe } from "@/lib/payments";

let lastSweep = 0;

/** Release unpaid holds older than CHECKOUT_HOLD_MINUTES. Never throws. */
export async function sweepExpiredHolds(): Promise<void> {
  if (!cardPaymentsEnabled() || Date.now() - lastSweep < 20_000) return;
  lastSweep = Date.now();
  try {
    const cutoff = Math.floor(Date.now() / 1000) - CHECKOUT_HOLD_MINUTES * 60;
    const stripe = getStripe();
    const open = await stripe.checkout.sessions.list({
      status: "open",
      created: { gte: cutoff - 60 * 60, lte: cutoff },
      limit: 20,
    });
    for (const s of open.data) {
      const reservationId = s.metadata?.guestyReservationId;
      if (!reservationId) continue; // not a website booking
      try {
        await stripe.checkout.sessions.expire(s.id); // closes the payment page
        await releaseHold(reservationId); // idempotent; the webhook does it too
        console.log(`[holds] released unpaid hold after ${CHECKOUT_HOLD_MINUTES} min`, s.id, reservationId);
      } catch (e) {
        console.error("[holds] could not release", s.id, e);
      }
    }
  } catch (e) {
    console.error("[holds] sweep error", e);
  }
}
