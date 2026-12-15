/**
 * Server-only: which Nest / Hygge dates are sold, read from Stripe.
 *
 * These stays are not in Guesty. Every sale is a completed Stripe Checkout
 * Session whose metadata holds the home, dates and booking state, so Stripe is
 * the permanent record and no sale can be forgotten when a server restarts.
 */
import type Stripe from "stripe";
import { GuestyError } from "@/lib/guesty/client";
import { getStripe } from "@/lib/payments";

/** Just before website-only booking went live (2026-12-12). */
const FIRST_SALE = Math.floor(Date.UTC(2026, 11, 1) / 1000);
const CACHE_MS = 20_000;

export type StripeStay = {
  slug: string;
  sessionId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  email: string;
  confirmationCode: string;
  paidAt: string;
  /** When the checkout was started (unix seconds). */
  startedAt: number;
  /** Booked and not refunded: these nights are taken. */
  sold: boolean;
  /** Card authorized, booking still being finalized. */
  pending: boolean;
};

function toStay(s: Stripe.Checkout.Session): StripeStay | null {
  const m = s.metadata ?? {};
  if (m.websiteDirect !== "1" || !m.websiteDirectSlug || !m.checkIn || !m.checkOut) return null;
  const pi = s.payment_intent && typeof s.payment_intent !== "string" ? s.payment_intent : null;
  const charge = pi?.latest_charge && typeof pi.latest_charge !== "string" ? pi.latest_charge : null;
  const alive = pi?.status !== "canceled" && !charge?.refunded;
  return {
    slug: m.websiteDirectSlug,
    sessionId: s.id,
    checkIn: m.checkIn,
    checkOut: m.checkOut,
    guests: Number(m.guests) || 0,
    email: m.guestEmail ?? "",
    confirmationCode: m.websiteConfirmationCode ?? "",
    paidAt: new Date(s.created * 1000).toISOString(),
    startedAt: s.created,
    sold: alive && (m.bookingState === "booked" || m.bookingState === "confirmed"),
    pending: alive && m.bookingState === "pending",
  };
}

/** A restricted Stripe key may not be allowed to read charges (refund status). */
let canReadCharges = true;

async function fetchStays(): Promise<StripeStay[]> {
  const expand = [canReadCharges ? "data.payment_intent.latest_charge" : "data.payment_intent"];
  const out: StripeStay[] = [];
  try {
    const sessions = getStripe().checkout.sessions.list({
      status: "complete",
      created: { gte: FIRST_SALE },
      limit: 100,
      expand,
    });
    for await (const s of sessions) {
      const stay = toStay(s);
      if (stay) out.push(stay);
    }
    return out;
  } catch (err) {
    if (canReadCharges && (err as { type?: string }).type === "StripePermissionError") {
      canReadCharges = false;
      return fetchStays();
    }
    throw err;
  }
}

let cache: { at: number; stays: StripeStay[] } | null = null;
let inflight: Promise<StripeStay[]> | null = null;

/** All website-only checkouts that were completed. `fresh` skips the short cache. */
export async function listStripeStays(fresh = false): Promise<StripeStay[]> {
  if (fresh) {
    const stays = await fetchStays();
    cache = { at: Date.now(), stays };
    return stays;
  }
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.stays;
  if (!inflight) {
    inflight = fetchStays()
      .then((stays) => {
        cache = { at: Date.now(), stays };
        return stays;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export function forgetPaidStays(): void {
  cache = null;
}

const unavailable = () => new GuestyError("Sorry, your dates are no longer available.", 400);

/**
 * Mark a checkout as booked in Stripe, making sure only one guest can win the
 * same nights even when two pay at the same moment on different servers: check,
 * write, then check again. A guest already booked wins; between two who are
 * still being finalized, the checkout started first wins.
 */
export async function claimStay(
  slug: string,
  stay: { sessionId: string; checkIn: string; checkOut: string; confirmationCode: string }
): Promise<void> {
  const rivals = async () => {
    const all = await listStripeStays(true);
    const mine = all.find((s) => s.sessionId === stay.sessionId);
    const overlapping = all.filter(
      (s) =>
        s.slug === slug &&
        s.sessionId !== stay.sessionId &&
        (s.sold || s.pending) &&
        s.checkIn < stay.checkOut &&
        s.checkOut > stay.checkIn
    );
    const isEarlier = (s: StripeStay) =>
      !mine ||
      s.startedAt < mine.startedAt ||
      (s.startedAt === mine.startedAt && s.sessionId < mine.sessionId);
    return { sold: overlapping.some((s) => s.sold), earlier: overlapping.some(isEarlier) };
  };

  const before = await rivals();
  if (before.sold || before.earlier) throw unavailable();

  const sessions = getStripe().checkout.sessions;
  await sessions.update(stay.sessionId, {
    metadata: { websiteConfirmationCode: stay.confirmationCode, bookingState: "booked" },
  });
  if ((await rivals()).earlier) {
    await sessions.update(stay.sessionId, {
      metadata: { websiteConfirmationCode: "", bookingState: "pending" },
    });
    forgetPaidStays();
    throw unavailable();
  }
}
