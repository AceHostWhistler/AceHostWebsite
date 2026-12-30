/**
 * Damage deposit holds for website bookings.
 *
 * The deposit is never charged: it is a card authorization (manual-capture
 * PaymentIntent) on the card the guest saved at checkout. Stripe only takes
 * a fee if we capture it, so releasing it costs nothing.
 *
 *   - placed 3 days before arrival
 *   - card holds expire after 5 to 7 days (it depends on the card), so the
 *     hold is renewed about a day before it would expire: a new hold is
 *     placed first, then the old one is cancelled
 *   - released (cancelled) 5 days after departure
 *   - any failure emails the team
 *
 * To charge for damage: in Stripe, open the "Damage deposit hold" payment
 * and capture the amount (a partial capture releases the rest), before the
 * release date.
 *
 * State lives on the booking's PaymentIntent metadata:
 *   depositAmount, depositHoldDate, depositReleaseDate,
 *   depositState = scheduled | link | held | released | captured | failed | cancelled,
 *   depositHoldId = the current hold PaymentIntent.
 *
 * Guests who paid by wire have no saved card. For them the team sends a
 * deposit-only Stripe payment link about a week before arrival (manual
 * capture, card saved, metadata depositState = "link"). Once the guest
 * completes it, that authorization is the first hold and this job renews and
 * releases it like any other.
 */
import type Stripe from "stripe";
import { guestyFetch } from "@/lib/guesty/client";
import { emailTeam, esc, getStripe, money, pacificToday, toMinor, fromMinor } from "@/lib/payments";
import { damageDepositForPath, depositHoldDate, depositReleaseDate } from "@/data/listings/damageDeposits";

export const DEPOSIT_KIND = "damage-deposit";
/** Renew a hold when it would expire within this many hours. */
const RENEW_WITHIN_HOURS = 40;

/** Metadata to add to a booking PaymentIntent at checkout. */
export function depositMetadata(path: string, checkIn: string, checkOut: string): Record<string, string> {
  const amount = damageDepositForPath(path);
  if (!(amount > 0)) return {};
  return {
    depositAmount: String(amount),
    depositHoldDate: depositHoldDate(checkIn),
    depositReleaseDate: depositReleaseDate(checkOut),
    depositState: "scheduled",
  };
}

type Result = { placed: number; renewed: number; released: number; failed: number; skipped: number };

/** Daily job: place, renew and release damage deposit holds. */
export async function runDamageDeposits(): Promise<Result> {
  const stripe = getStripe();
  const r: Result = { placed: 0, renewed: 0, released: 0, failed: 0, skipped: 0 };
  let page: string | undefined;
  for (;;) {
    const res = await stripe.paymentIntents.search({
      query: "metadata['depositState']:'scheduled' OR metadata['depositState']:'held' OR metadata['depositState']:'link'",
      limit: 100,
      ...(page ? { page } : {}),
    });
    for (const pi of res.data) {
      try {
        await processBooking(pi, r);
      } catch (err) {
        r.failed += 1;
        console.error("[deposit] process", pi.id, err);
      }
    }
    if (!res.has_more || !res.next_page) break;
    page = res.next_page;
  }
  return r;
}

/** Right after a booking is paid: place the hold now if arrival is within 3 days. */
export async function placeDepositIfDue(bookingPiId: string): Promise<void> {
  try {
    const pi = await getStripe().paymentIntents.retrieve(bookingPiId);
    if (pi.metadata?.depositState !== "scheduled") return;
    await processBooking(pi, { placed: 0, renewed: 0, released: 0, failed: 0, skipped: 0 });
  } catch (err) {
    console.error("[deposit] placeDepositIfDue", bookingPiId, err);
  }
}

async function processBooking(pi: Stripe.PaymentIntent, r: Result) {
  const stripe = getStripe();
  const m = pi.metadata ?? {};
  const today = pacificToday();
  const releaseDate = m.depositReleaseDate ?? "";

  // Deposit-only payment link (wire guests): the guest's own authorization is the first hold.
  if (m.depositState === "link") {
    if (pi.status === "canceled") return void (await setState(pi, { depositState: "cancelled" }), (r.skipped += 1));
    if (pi.status === "succeeded") return void (await setState(pi, { depositState: "captured" }), (r.skipped += 1));
    if (pi.status !== "requires_capture") return void (r.skipped += 1); // guest hasn't completed the link yet
    await setState(pi, { depositState: "held", depositHoldId: pi.id });
    r.placed += 1;
    // fall through: release or renew it like any other hold
  }

  if (m.depositState === "scheduled") {
    if (today < (m.depositHoldDate ?? "")) return void (r.skipped += 1);
    if (today >= releaseDate) return void (await setState(pi, { depositState: "released" }), (r.skipped += 1));
    if (await stayCancelled(m)) return void (await setState(pi, { depositState: "cancelled" }), (r.skipped += 1));
    const hold = await placeHold(pi, "place");
    if (hold) {
      await setState(pi, { depositState: "held", depositHoldId: hold.id });
      r.placed += 1;
    } else {
      await setState(pi, { depositState: "failed" });
      r.failed += 1;
    }
    return;
  }

  // held
  const holdId = m.depositHoldId;
  const hold = holdId ? await stripe.paymentIntents.retrieve(holdId, { expand: ["latest_charge"] }) : null;
  if (hold?.status === "succeeded") return void (await setState(pi, { depositState: "captured" }));

  if (today >= releaseDate || (await stayCancelled(m))) {
    if (hold?.status === "requires_capture") await stripe.paymentIntents.cancel(hold.id);
    await setState(pi, { depositState: today >= releaseDate ? "released" : "cancelled" });
    r.released += 1;
    return;
  }

  const live = hold?.status === "requires_capture";
  const captureBefore = live ? captureBeforeMs(hold!) : 0;
  const expiresSoon = !live || captureBefore - Date.now() < RENEW_WITHIN_HOURS * 3600_000;
  if (!expiresSoon) return void (r.skipped += 1);

  const fresh = await placeHold(pi, live ? "renew" : "replace");
  if (fresh) {
    if (live) await stripe.paymentIntents.cancel(hold!.id).catch((e) => console.error("[deposit] cancel old hold", hold!.id, e));
    await setState(pi, { depositState: "held", depositHoldId: fresh.id });
    r.renewed += 1;
  } else {
    // The old hold (if any) stays until it expires; tomorrow's run tries again.
    if (!live) await setState(pi, { depositState: "failed" });
    r.failed += 1;
  }
}

function captureBeforeMs(hold: Stripe.PaymentIntent): number {
  const ch = hold.latest_charge && typeof hold.latest_charge !== "string" ? hold.latest_charge : null;
  const cb = ch?.payment_method_details?.card?.capture_before;
  // Without a date from the card network, assume the shortest window (5 days).
  return cb ? cb * 1000 : hold.created * 1000 + 5 * 86400_000;
}

async function placeHold(
  booking: Stripe.PaymentIntent,
  why: "place" | "renew" | "replace"
): Promise<Stripe.PaymentIntent | null> {
  const stripe = getStripe();
  const m = booking.metadata ?? {};
  const amount = Number(m.depositAmount);
  const customer = typeof booking.customer === "string" ? booking.customer : booking.customer?.id;
  const paymentMethod =
    typeof booking.payment_method === "string" ? booking.payment_method : booking.payment_method?.id;
  const currency = booking.currency;
  if (!customer || !paymentMethod) {
    await emailFailure(booking, why, "The guest's card was not saved at checkout, so no hold can be placed.");
    return null;
  }
  try {
    const hold = await stripe.paymentIntents.create(
      {
        amount: toMinor(amount),
        currency,
        customer,
        payment_method: paymentMethod,
        off_session: true,
        confirm: true,
        capture_method: "manual",
        description: `Damage deposit hold - ${m.property ?? ""} ${m.checkIn ?? ""} to ${m.checkOut ?? ""}`.slice(0, 500),
        metadata: {
          kind: DEPOSIT_KIND,
          bookingPaymentIntent: booking.id,
          property: m.property ?? "",
          checkIn: m.checkIn ?? "",
          checkOut: m.checkOut ?? "",
          releaseDate: m.depositReleaseDate ?? "",
          guestyConfirmationCode: m.guestyConfirmationCode ?? "",
          websiteConfirmationCode: m.websiteConfirmationCode ?? "",
          guestEmail: m.guestEmail ?? "",
        },
      },
      { idempotencyKey: `deposit:${booking.id}:${pacificToday()}:${why}` }
    );
    if (hold.status !== "requires_capture") {
      await stripe.paymentIntents.cancel(hold.id).catch(() => undefined);
      await emailFailure(booking, why, `Stripe returned status "${hold.status}" (the bank may want the guest to confirm).`);
      return null;
    }
    return hold;
  } catch (err) {
    const e = err as { message?: string; decline_code?: string; code?: string };
    await emailFailure(booking, why, [e.decline_code || e.code, e.message].filter(Boolean).join(": ") || "Unknown error");
    return null;
  }
}

async function stayCancelled(m: Stripe.Metadata): Promise<boolean> {
  const id = m.guestyReservationId;
  if (!id) return false;
  try {
    const r = await guestyFetch<{ status?: string }>(`/reservations/${id}`, { query: { fields: "status" } });
    return ["canceled", "cancelled", "declined", "expired"].includes((r.status ?? "").toLowerCase());
  } catch {
    return false; // can't tell: keep going
  }
}

async function setState(pi: Stripe.PaymentIntent, patch: Record<string, string>) {
  await getStripe().paymentIntents.update(pi.id, { metadata: patch });
  Object.assign(pi.metadata, patch);
}

async function emailFailure(booking: Stripe.PaymentIntent, why: "place" | "renew" | "replace", reason: string) {
  const m = booking.metadata ?? {};
  const cur = booking.currency.toUpperCase();
  const what =
    why === "renew"
      ? "Renewing the damage deposit hold failed. The current hold stays until it expires; we'll try again tomorrow."
      : "Placing the damage deposit hold failed.";
  await emailTeam(
    `ACTION NEEDED: damage deposit hold failed - ${m.property ?? ""} - ${m.checkIn ?? ""}`,
    `<h2>Damage deposit hold failed</h2>
     <p>${esc(what)}</p>
     <p><strong>Reason:</strong> ${esc(reason)}</p>
     <p><strong>Property:</strong> ${esc(m.property ?? "")}<br/>
     <strong>Dates:</strong> ${esc(m.checkIn ?? "")} to ${esc(m.checkOut ?? "")}<br/>
     <strong>Deposit:</strong> ${money(Number(m.depositAmount) || fromMinor(0), cur)}<br/>
     <strong>Guest:</strong> ${esc(`${m.firstName ?? ""} ${m.lastName ?? ""}`)} ${esc(m.guestEmail ?? "")} ${esc(m.phone ?? "")}<br/>
     <strong>Confirmation:</strong> ${esc(m.guestyConfirmationCode || m.websiteConfirmationCode || "")}<br/>
     <strong>Stripe booking payment:</strong> ${esc(booking.id)}</p>
     <p>Please contact the guest for another card, or collect the deposit another way.</p>`
  );
}
