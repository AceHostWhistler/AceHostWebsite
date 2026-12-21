/**
 * Server-only booking helpers on top of the Guesty Open API.
 * Guesty is the source of truth: availability, prices, minimum stays and
 * reservations all come from / go to Guesty.
 */
import { guestyFetch, GuestyError, redisTryLock, redisUnlock } from "./client";
import { sharedStore } from "./sharedStore";
import {
  GUESTY_LISTINGS,
  inDateSearch,
  guestyListingById,
  type GuestyListingRef,
} from "@/data/guestyListingMap";
import {
  applyWebsiteBookingWindow,
  stayFitsWebsiteWindow,
} from "@/data/listings/websiteBookingWindows";
import { guestyHomeCardFeePercent } from "@/data/listings/websiteCardFees";
import { withWebsiteCardFee } from "@/lib/payments";

/** Source label every website booking carries in Guesty. */
export const WEBSITE_SOURCE = "Website";

export type CalendarDay = {
  date: string;
  available: boolean;
  price: number;
  currency: string;
  minNights: number;
  /** closed to arrival */
  cta: boolean;
  /** closed to departure */
  ctd: boolean;
};

type RawDay = {
  date: string;
  currency: string;
  price: number;
  minNights: number;
  status: string;
  allotment?: number;
  cta?: boolean;
  ctd?: boolean;
};

const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.round(
    (Date.parse(`${checkOut}T00:00:00Z`) - Date.parse(`${checkIn}T00:00:00Z`)) /
      86400000
  );
}

export function validateStay(checkIn: string, checkOut: string) {
  if (!isRealDate(checkIn) || !isRealDate(checkOut)) {
    throw new GuestyError("Please choose valid dates", 400);
  }
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) throw new GuestyError("Check-out must be after check-in", 400);
  if (nights > 90) throw new GuestyError("Stays over 90 nights: please contact us", 400);
  if (checkIn < propertyToday()) throw new GuestyError("Check-in date is in the past", 400);
  if (checkIn > addDays(propertyToday(), 730)) {
    throw new GuestyError("We take bookings up to two years ahead: please contact us", 400);
  }
  return nights;
}

/** YYYY-MM-DD that exists on the calendar (rejects 2027-02-30, 2027-13-01). */
function isRealDate(s: string): boolean {
  if (!ISO.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** "Today" where the homes are (Pacific time), not the server's UTC date. */
function propertyToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Vancouver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** Max guests for a listing, from Guesty (cached 1h). */
async function listingCapacity(guestyId: string): Promise<number | null> {
  return cached(`cap:${guestyId}`, 60 * 60_000, async () => {
    const l = await guestyFetch<{ accommodates?: number }>(`/listings/${guestyId}`, {
      query: { fields: "accommodates" },
    });
    return typeof l.accommodates === "number" && l.accommodates > 0 ? l.accommodates : null;
  });
}

/** Home details printed in the guest's rental terms (cached 1h). */
export type HomeTermsDetails = { location: string; checkInTime: string; checkOutTime: string; maxGuests: number | null };
export async function listingTermsDetails(guestyId: string): Promise<HomeTermsDetails> {
  return cached(`terms:${guestyId}`, 60 * 60_000, async () => {
    const l = await guestyFetch<{
      defaultCheckInTime?: string;
      defaultCheckOutTime?: string;
      accommodates?: number;
      address?: { city?: string; state?: string; country?: string };
    }>(`/listings/${guestyId}`, {
      query: { fields: "defaultCheckInTime defaultCheckOutTime accommodates address.city address.state address.country" },
    });
    const a = l.address ?? {};
    return {
      location: [a.city, a.country === "Canada" ? "BC, Canada" : a.country].filter(Boolean).join(", "),
      checkInTime: l.defaultCheckInTime || "16:00",
      checkOutTime: l.defaultCheckOutTime || "10:00",
      maxGuests: typeof l.accommodates === "number" && l.accommodates > 0 ? l.accommodates : null,
    };
  });
}

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/* ---------------- small in-memory cache (per serverless instance) -------- */
const cache = new Map<string, { at: number; value: unknown }>();
async function cached<T>(key: string, ttlMs: number, fn: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return hit.value as T;
  const value = await fn();
  cache.set(key, { at: Date.now(), value });
  if (cache.size > 500) cache.delete(cache.keys().next().value as string);
  return value;
}

/* ------------------------- Direct reservations markup -------------------- */
/*
 * Guesty → Revenue management → Markups sets a % per channel. Website quotes
 * land on channel "manual_reservations" (Guesty's "Direct reservations") and
 * every quote carries the markup it applied in money.settingsSnapshot.markup.
 * The Open API has no endpoint or webhook for markup settings, so read it from
 * a throwaway quote and keep it for a short time: a change in Guesty reaches
 * the calendar and search prices within MARKUP_TTL_MS. Quotes (and so the
 * amount actually charged) always use the live value.
 */
const MARKUP_TTL_MS = 10 * 60 * 1000;
const markupCache = new Map<string, { at: number; pct: number }>();

type RawMarkup = { amount?: number; units?: string } | undefined;

function markupPercent(m: RawMarkup): number {
  if (!m || typeof m.amount !== "number") return 0;
  if (m.units && m.units !== "PERCENTAGE") {
    console.warn("[guesty] non-percentage Direct markup ignored for nightly prices", m);
    return 0;
  }
  return m.amount;
}

function rememberMarkup(guestyId: string, m: RawMarkup) {
  markupCache.set(guestyId, { at: Date.now(), pct: markupPercent(m) });
}

export function applyMarkup(price: number, pct: number): number {
  return pct ? Math.round(price * (1 + pct / 100) * 100) / 100 : price;
}

/** Current Direct reservations markup (%) for a listing; 0 if unknown. */
export async function getDirectMarkupPercent(guestyId: string): Promise<number> {
  const hit = markupCache.get(guestyId);
  if (hit && Date.now() - hit.at < MARKUP_TTL_MS) return hit.pct;
  // Shared between servers: a search would otherwise need one quote per home
  // on every new server, and Guesty allows 120 requests a minute.
  const store = process.env.VERCEL ? sharedStore() : null;
  const key = `guesty:markup:${guestyId}`;
  const shared = await store?.get<{ at: number; pct: number }>(key).catch(() => null);
  if (shared && Date.now() - shared.at < MARKUP_TTL_MS) {
    markupCache.set(guestyId, shared);
    return shared.pct;
  }
  const lastKnown = hit ?? shared ?? null;
  try {
    // ignore* flags: this quote only reads settings, it never books anything.
    const day = addDays(new Date().toISOString().slice(0, 10), 60);
    const q = await guestyFetch<RawQuote>("/quotes", {
      method: "POST",
      body: {
        listingId: guestyId,
        checkInDateLocalized: day,
        checkOutDateLocalized: addDays(day, 1),
        guestsCount: 1,
        source: WEBSITE_SOURCE,
        ignoreCalendar: true,
        ignoreTerms: true,
        ignoreBlocks: true,
      },
    });
    rememberMarkup(guestyId, q.rates?.ratePlans?.[0]?.money?.money?.settingsSnapshot?.markup);
    // Kept for a day as the last known value; it only counts as current for MARKUP_TTL_MS.
    await store?.set(key, markupCache.get(guestyId), 86400).catch(() => undefined);
  } catch (err) {
    console.error("[guesty] could not read Direct markup", guestyId, err);
    // Keep the last known value (or 0) and retry after a minute.
    markupCache.set(guestyId, { at: Date.now() - MARKUP_TTL_MS + 60_000, pct: lastKnown?.pct ?? 0 });
  }
  return markupCache.get(guestyId)!.pct;
}

/* ---------------------------------- calendar ----------------------------- */
export async function getCalendar(
  guestyId: string,
  startDate: string,
  endDate: string
): Promise<CalendarDay[]> {
  const [days, markup] = await Promise.all([
    cached(`cal:${guestyId}:${startDate}:${endDate}`, 60_000, () =>
      guestyFetch<{ data?: { days?: RawDay[] } }>(
        `/availability-pricing/api/calendar/listings/${guestyId}`,
        { query: { startDate, endDate } }
      ).then((res) => res.data?.days ?? [])
    ),
    getDirectMarkupPercent(guestyId),
  ]);
  return toCalendarDays(guestyId, days, markup);
}

/**
 * Calendar for a home's page. If Guesty is briefly unreachable, shows the last
 * copy (at most LAST_GOOD_SEC old) instead of an error. Display only: prices
 * and dates are always confirmed with Guesty before a card is charged.
 */
export async function getDisplayCalendar(
  guestyId: string,
  startDate: string,
  endDate: string
): Promise<{ days: CalendarDay[]; live: boolean }> {
  const key = `guesty:calendar:${guestyId}`;
  const store = process.env.VERCEL ? sharedStore() : null;
  try {
    const days = await getCalendar(guestyId, startDate, endDate);
    // Only the booking panel's long range is worth keeping; save it every few minutes.
    if (store && nightsBetween(startDate, endDate) > 300 && days.length) {
      await cached(`saved:${key}`, LAST_GOOD_SAVE_MS, () =>
        store.set(key, days, LAST_GOOD_SEC).then(() => true)
      ).catch((err) => console.error("[guesty] could not save calendar copy", guestyId, err));
    }
    return { days, live: true };
  } catch (err) {
    const saved = store ? await store.get<CalendarDay[]>(key).catch(() => null) : null;
    const days = saved?.filter((d) => d.date >= startDate && d.date <= endDate);
    if (!days?.length) throw err;
    console.error("[guesty] calendar unreachable, showing the last copy", guestyId, err);
    return { days, live: false };
  }
}
const LAST_GOOD_SEC = 6 * 60 * 60;
const LAST_GOOD_SAVE_MS = 15 * 60 * 1000;

function toCalendarDays(guestyId: string, days: RawDay[], markup: number): CalendarDay[] {
  return applyWebsiteBookingWindow(
    guestyId,
    days.map((d) => ({
      date: d.date,
      available:
        typeof d.allotment === "number" ? d.allotment > 0 : d.status === "available",
      // Calendar returns base prices. Quotes add Guesty's "Direct reservations"
      // markup, then the website folds card processing into accommodation, so
      // nightly prices include both (Airbnb / other channels stay cheaper).
      price: withWebsiteCardFee(applyMarkup(d.price, markup), guestyHomeCardFeePercent(guestyId)),
      currency: d.currency,
      minNights: d.minNights ?? 1,
      cta: !!d.cta,
      ctd: !!d.ctd,
    }))
  );
}

/** Check a stay against the per-day calendar (Wheelhouse min nights etc.). */
export function stayIsBookable(
  days: CalendarDay[],
  checkIn: string,
  checkOut: string
): { ok: boolean; reason?: string; nightlyTotal: number; currency?: string } {
  const nights = nightsBetween(checkIn, checkOut);
  const byDate = new Map(days.map((d) => [d.date, d]));
  let nightlyTotal = 0;
  for (let i = 0; i < nights; i++) {
    const day = byDate.get(addDays(checkIn, i));
    if (!day || !day.available) return { ok: false, reason: "unavailable", nightlyTotal };
    nightlyTotal += day.price;
  }
  const first = byDate.get(checkIn)!;
  if (first.cta) return { ok: false, reason: "no_arrival", nightlyTotal };
  if (byDate.get(checkOut)?.ctd) return { ok: false, reason: "no_departure", nightlyTotal };
  if (nights < first.minNights) {
    return { ok: false, reason: `min_nights:${first.minNights}`, nightlyTotal };
  }
  return { ok: true, nightlyTotal, currency: first.currency };
}

/* ----------------------------------- search ------------------------------ */
export type SearchResult = GuestyListingRef & {
  title: string;
  guests: number;
  bedrooms: number;
  currency: string;
  nights: number;
  accommodationTotal: number;
  averageNightly: number;
  /** False when this card is a catalog fallback, not a live Guesty quote. */
  quoted?: boolean;
  airbnbLink?: string;
};

type RawListing = {
  _id: string;
  title?: string;
  accommodates?: number;
  bedrooms?: number;
};

export async function searchAvailable(
  checkIn: string,
  checkOut: string,
  guests: number
): Promise<SearchResult[]> {
  const nights = validateStay(checkIn, checkOut);
  const key = `search:${checkIn}:${checkOut}:${guests}`;
  let incomplete = false;
  const results = await cached(key, 120_000, async () => {
    const res = await guestyFetch<{ results: RawListing[] }>("/listings", {
      query: {
        limit: 100,
        fields: "_id title accommodates bedrooms",
        available: JSON.stringify({ checkIn, checkOut, minOccupancy: guests }),
      },
    });
    const candidates = (res.results ?? []).filter((r) => {
      const ref = guestyListingById(r._id);
      return ref && inDateSearch(ref);
    });

    // Guesty's search only checks base terms; confirm per-day rules (dynamic
    // min nights, closed to arrival/departure) against the calendar. Keep
    // concurrency low: Guesty allows 15 req/s per account.
    const out: SearchResult[] = [];
    const queue = [...candidates];
    const worker = async () => {
      for (let l = queue.shift(); l; l = queue.shift()) {
        try {
          const days = await getCalendar(l._id, checkIn, checkOut);
          const check = stayIsBookable(days, checkIn, checkOut);
          if (!check.ok) continue;
          out.push({
            ...guestyListingById(l._id)!,
            title: l.title ?? "",
            guests: l.accommodates ?? 0,
            bedrooms: l.bedrooms ?? 0,
            currency: check.currency ?? "CAD",
            nights,
            accommodationTotal: Math.round(check.nightlyTotal),
            averageNightly: Math.round(check.nightlyTotal / nights),
          });
        } catch (err) {
          // Offer it without a price rather than silently hiding the home.
          console.error("[guesty] calendar check failed", l._id, err);
          incomplete = true;
          out.push({
            ...guestyListingById(l._id)!,
            title: l.title ?? "",
            guests: l.accommodates ?? 0,
            bedrooms: l.bedrooms ?? 0,
            currency: "CAD",
            nights,
            accommodationTotal: 0,
            averageNightly: 0,
            quoted: false,
          });
        }
      }
    };
    await Promise.all(Array.from({ length: 4 }, worker));
    // Keep a stable order matching the site's listing order.
    const order = new Map(GUESTY_LISTINGS.map((g, i) => [g.guestyId, i]));
    return out.sort((a, b) => order.get(a.guestyId)! - order.get(b.guestyId)!);
  });
  if (incomplete) cache.delete(key);
  return results;
}

/* ----------------------------------- quote ------------------------------- */
type QuoteLine = { title: string; amount: number; isTax: boolean };
const round2 = (n: number) => Math.round(n * 100) / 100;

/** Clear, Airbnb-style name for a discount; never the internal Guesty promotion name. */
function discountLabel(promoType: string, minStay: number, nights: number): string {
  const t = promoType.toLowerCase();
  if (t.includes("early")) return "Early bird discount";
  if (t.includes("last")) return "Last-minute discount";
  // A length-of-stay promotion open to any stay is our flat book-direct price.
  if (t.startsWith("los") && minStay <= 1) return BOOK_DIRECT_LABEL;
  return stayDiscountLabel(nights);
}
const BOOK_DIRECT_LABEL = "Book direct discount";

function stayDiscountLabel(nights: number): string {
  if (nights >= 28) return "Monthly stay discount";
  if (nights >= 7) return "Weekly stay discount";
  return `${nights}-night stay discount`;
}

/**
 * Turn Guesty invoice items into the lines guests see. The listing's weekly /
 * monthly price factor is baked silently into Guesty's accommodation fare; we
 * show the full nightly total and the stay discount separately (as Airbnb
 * does), merged with any length-of-stay promotion into one line, and give
 * promotions plain names. Amounts still add up to Guesty's exact total.
 */
function guestFacingLines(
  items: { title: string; amount: number; isTax?: boolean; type?: string }[],
  days: { date: string; price: number }[],
  promotions: { name?: string; type?: string; rule?: { minStayDays?: number } }[],
  nights: number,
  markup: number,
  couponLabel?: string
): QuoteLine[] {
  const promoByName = new Map(promotions.map((p) => [(p.name ?? "").trim(), p]));
  // Day prices come before the Direct markup; the fare includes it.
  const nightlySum = round2(days.reduce((s, d) => s + applyMarkup(d.price || 0, markup), 0));
  const out: QuoteLine[] = [];
  let stayDiscount = 0;
  const other = new Map<string, number>();

  for (const i of items) {
    const amount = round2(i.amount);
    const isPromo = i.type === "PROMOTION" || (amount < 0 && !i.isTax);
    if (i.type === "ACCOMMODATION_FARE" || i.title.trim() === "Accommodation fare") {
      // Show the undiscounted nightly total when Guesty applied a weekly/monthly factor.
      if (days.length === nights && nightlySum > amount + 0.5) {
        out.push({ title: "Accommodation fare", amount: nightlySum, isTax: false });
        stayDiscount += round2(amount - nightlySum);
      } else {
        out.push({ title: "Accommodation fare", amount, isTax: false });
      }
    } else if (couponLabel && i.type === "DISCOUNT") {
      // A coupon from a private offer link: its own line, never merged.
      other.set(couponLabel, round2((other.get(couponLabel) ?? 0) + amount));
    } else if (isPromo) {
      const p = promoByName.get(i.title.trim());
      const label = discountLabel(p?.type ?? "", p?.rule?.minStayDays ?? 0, nights);
      if (label === stayDiscountLabel(nights)) stayDiscount += amount;
      else other.set(label, round2((other.get(label) ?? 0) + amount));
    } else {
      out.push({ title: i.title.trim(), amount, isTax: !!i.isTax });
    }
  }

  // Discounts go right after the fees, before taxes.
  const discounts: QuoteLine[] = [];
  if (stayDiscount < 0) discounts.push({ title: stayDiscountLabel(nights), amount: round2(stayDiscount), isTax: false });
  for (const [title, amount] of other) discounts.push({ title, amount, isTax: false });
  const firstTax = out.findIndex((l) => l.isTax);
  out.splice(firstTax === -1 ? out.length : firstTax, 0, ...discounts);
  return out;
}
export type Quote = {
  quoteId: string;
  listingId: string;
  checkIn: string;
  checkOut: string;
  ratePlanId: string;
  expiresAt: string;
  currency: string;
  lines: { title: string; amount: number; isTax: boolean }[];
  total: number;
  cancellationPolicy?: string;
};

type RawPromotion = { name?: string; type?: string; rule?: { minStayDays?: number } };
type RawQuote = {
  _id: string;
  expiresAt: string;
  rates?: {
    ratePlans?: {
      notApplicable: unknown;
      ratePlan: { _id: string; cancellationPolicy?: string };
      money?: {
        money?: {
          settingsSnapshot?: { markup?: { amount?: number; units?: string } };
          invoiceItems?: {
            title: string;
            amount: number;
            currency: string;
            isTax?: boolean;
            type?: string;
          }[];
        };
      };
      days?: { date: string; price: number }[];
    }[];
  };
  promotions?: RawPromotion | RawPromotion[];
  coupons?: { couponCode?: string; isValid?: boolean }[];
};

export const DATES_UNAVAILABLE_MESSAGE = "Sorry, your dates are no longer available.";

const FRIENDLY_ERRORS: Record<string, string> = {
  ERR_TERMS_NOT_APPLICABLE:
    "These dates don't meet the minimum stay for this property. Try a longer stay.",
  VALIDATION_ERROR: DATES_UNAVAILABLE_MESSAGE,
};

export function isAvailabilityError(err: unknown): boolean {
  return err instanceof GuestyError && err.status >= 400 && err.status < 500 && !isAccessError(err);
}

/** Guesty refused or limited our access. Says nothing about the dates: try again later. */
function isAccessError(err: GuestyError): boolean {
  return [401, 403, 408, 429].includes(err.status);
}

/** A Guesty coupon applied to a website quote (private offer links). */
export type QuoteCoupon = { code: string; label: string };

export async function createQuote(
  guestyId: string,
  checkIn: string,
  checkOut: string,
  guests: number,
  coupon?: QuoteCoupon
): Promise<Quote> {
  validateStay(checkIn, checkOut);
  if (!stayFitsWebsiteWindow(guestyId, checkIn, checkOut)) {
    throw new GuestyError(DATES_UNAVAILABLE_MESSAGE, 400);
  }
  // Guesty quotes any guest count, so enforce the home's maximum here.
  const capacity = await listingCapacity(guestyId);
  if (capacity && guests > capacity) {
    throw new GuestyError(`This home sleeps up to ${capacity} guests.`, 400);
  }
  let q: RawQuote;
  try {
    q = await guestyFetch<RawQuote>("/quotes", {
      method: "POST",
      body: {
        listingId: guestyId,
        checkInDateLocalized: checkIn,
        checkOutDateLocalized: checkOut,
        guestsCount: guests,
        numberOfGuests: {
          numberOfAdults: guests,
          numberOfChildren: 0,
          numberOfInfants: 0,
        },
        source: WEBSITE_SOURCE,
        ignoreCalendar: false,
        ignoreTerms: false,
        ignoreBlocks: false,
        ...(coupon ? { couponCode: coupon.code } : {}),
      },
    });
  } catch (err) {
    if (err instanceof GuestyError && err.status === 400) {
      const code = (err.body as { error?: { code?: string } })?.error?.code ?? "";
      throw new GuestyError(FRIENDLY_ERRORS[code] ?? err.message, 400);
    }
    throw err;
  }

  if (coupon && !q.coupons?.some((c) => c.couponCode === coupon.code && c.isValid !== false)) {
    console.error("[guesty] private offer coupon not applied", guestyId, coupon.code, q.coupons);
    throw new GuestyError("This private offer isn't available right now. Please contact us to book.", 400);
  }
  const plan = q.rates?.ratePlans?.find((p) => !p.notApplicable);
  if (plan) rememberMarkup(guestyId, plan.money?.money?.settingsSnapshot?.markup);
  const items = plan?.money?.money?.invoiceItems;
  if (!plan || !items?.length) {
    throw new GuestyError(DATES_UNAVAILABLE_MESSAGE, 400);
  }
  const lines = guestFacingLines(
    items,
    plan.days ?? [],
    [q.promotions ?? []].flat(),
    nightsBetween(checkIn, checkOut),
    markupPercent(plan.money?.money?.settingsSnapshot?.markup),
    coupon?.label
  );
  return {
    quoteId: q._id,
    listingId: guestyId,
    checkIn,
    checkOut,
    ratePlanId: plan.ratePlan._id,
    expiresAt: q.expiresAt,
    currency: items[0].currency,
    lines,
    total: Math.round(lines.reduce((s, l) => s + l.amount, 0) * 100) / 100,
    cancellationPolicy: plan.ratePlan.cancellationPolicy,
  };
}

/* --------------------------------- reservation --------------------------- */
export type GuestDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type BookingResult = {
  reservationId: string;
  confirmationCode?: string;
  status: string;
};

/**
 * Status website bookings get in Guesty. "reserved" holds and blocks the
 * dates until the team confirms (payment is collected from Guesty);
 * "confirmed" books outright; "inquiry" does not block dates.
 */
export function websiteBookingStatus(): "reserved" | "confirmed" | "inquiry" {
  const s = process.env.GUESTY_WEBSITE_BOOKING_STATUS;
  return s === "confirmed" || s === "inquiry" ? s : "reserved";
}

/**
 * Fresh quote + confirmed reservation. Dates are not held until this succeeds.
 * Call immediately before capturing a card payment.
 */
export async function bookConfirmedIfAvailable(
  listingId: string,
  checkIn: string,
  checkOut: string,
  guests: number,
  guest: GuestDetails,
  coupon?: QuoteCoupon
): Promise<{ quote: Quote; booking: BookingResult }> {
  const quote = await createQuote(listingId, checkIn, checkOut, guests, coupon);
  const booking = await createReservationFromQuote(quote, guest, "confirmed");
  return { quote, booking };
}

export async function createReservationFromQuote(
  quote: Quote,
  guest: GuestDetails,
  status: "reserved" | "confirmed" | "inquiry" = websiteBookingStatus()
): Promise<BookingResult> {
  // One website booking per home at a time, then double-check Guesty: two
  // simultaneous requests for the same dates can otherwise both succeed.
  return withListingLock(quote.listingId, async () => {
    const res = await guestyFetch<{
      _id?: string;
      reservationId?: string;
      confirmationCode?: string;
      status?: string;
    }>("/reservations-v3/quote", {
      method: "POST",
      body: {
        quoteId: quote.quoteId,
        ratePlanId: quote.ratePlanId,
        status,
        ...(status === "reserved" ? { reservedUntil: -1 } : {}),
        guest: {
          firstName: guest.firstName,
          lastName: guest.lastName,
          email: guest.email,
          phones: [guest.phone],
        },
        ignoreCalendar: false,
        ignoreTerms: false,
        ignoreBlocks: false,
      },
    }).catch((err) => {
      if (isAvailabilityError(err)) {
        throw new GuestyError(DATES_UNAVAILABLE_MESSAGE, 400);
      }
      throw err;
    });
    const reservationId = res.reservationId ?? res._id;
    if (!reservationId) throw new GuestyError("Guesty did not return a reservation id", 502, res);
    const booking = {
      reservationId,
      confirmationCode: res.confirmationCode,
      status: res.status ?? status,
    };
    await backOutIfDoubleBooked(booking, quote);
    return booking;
  });
}

type OverlapRow = {
  reservationId: string;
  createdAt?: string;
  checkInDateLocalized?: string;
  checkOutDateLocalized?: string;
};

/**
 * If another active reservation overlaps ours and was created first, release
 * ours and tell the guest. The earliest reservation always wins, so of two
 * racing requests exactly one keeps the dates.
 */
async function backOutIfDoubleBooked(booking: BookingResult, quote: Quote): Promise<void> {
  let rows: OverlapRow[];
  try {
    const r = await guestyFetch<{ results?: OverlapRow[] }>("/reservations-v3/search", {
      query: {
        "filter[listingId]": quote.listingId,
        "filter[status]": "reserved,confirmed,awaiting_payment,checked_in",
        "filter[checkIn][lt]": quote.checkOut,
        "filter[checkOut][gt]": quote.checkIn,
        limit: 100,
      },
    });
    rows = r.results ?? [];
  } catch (err) {
    console.error("[guesty] overlap check failed; keeping reservation", booking.reservationId, err);
    return;
  }
  const overlapping = rows.filter(
    (x) =>
      x.reservationId === booking.reservationId ||
      ((x.checkInDateLocalized ?? "") < quote.checkOut &&
        (x.checkOutDateLocalized ?? "") > quote.checkIn)
  );
  if (!overlapping.some((x) => x.reservationId !== booking.reservationId)) return;
  if (!overlapping.some((x) => x.reservationId === booking.reservationId)) {
    overlapping.push({ reservationId: booking.reservationId, createdAt: "9999" });
  }
  overlapping.sort(
    (a, b) =>
      (a.createdAt ?? "").localeCompare(b.createdAt ?? "") ||
      a.reservationId.localeCompare(b.reservationId)
  );
  if (overlapping[0].reservationId === booking.reservationId) return;

  console.warn("[guesty] double booking detected, releasing", booking.reservationId);
  await releaseOrCancel(booking.reservationId, booking.status);
  throw new GuestyError(DATES_UNAVAILABLE_MESSAGE, 400);
}

async function releaseOrCancel(reservationId: string, status: string): Promise<void> {
  if (status === "confirmed") {
    await guestyFetch(`/reservations-v3/${reservationId}/status`, {
      method: "PUT",
      body: { status: "canceled", cancellationReason: "Others", cancellationNote: "Website double-booking guard" },
    });
  } else {
    await releaseHold(reservationId);
  }
}

const localLocks = new Map<string, Promise<void>>();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Serialise website bookings per listing: in-process queue + Redis lock. */
async function withListingLock<T>(listingId: string, fn: () => Promise<T>): Promise<T> {
  const prev = localLocks.get(listingId) ?? Promise.resolve();
  let release!: () => void;
  const mine = new Promise<void>((r) => (release = r));
  const chain = prev.then(() => mine);
  localLocks.set(listingId, chain);
  await prev;

  const key = `guesty:lock:listing:${listingId}`;
  const token = `${Date.now()}-${Math.random()}`;
  let distributed: boolean | null = null;
  try {
    const deadline = Date.now() + 15_000;
    while (Date.now() < deadline) {
      distributed = await redisTryLock(key, token, 30_000).catch(() => null);
      if (distributed !== false) break; // acquired, or no Redis
      await sleep(200 + Math.random() * 300);
    }
    if (distributed === false) {
      throw new GuestyError("We're finishing another booking for this home. Please try again in a moment.", 400);
    }
    return await fn();
  } finally {
    if (distributed) await redisUnlock(key, token);
    release();
    if (localLocks.get(listingId) === chain) localLocks.delete(listingId);
  }
}

/** Current Guesty status of a reservation (e.g. reserved, confirmed, declined). */
export async function getReservationStatus(reservationId: string): Promise<string> {
  const r = await guestyFetch<{ status?: string }>(`/reservations/${reservationId}`, {
    query: { fields: "status" },
  });
  return r.status ?? "unknown";
}

/** Statuses that no longer hold the dates. */
export const INACTIVE_STATUSES = new Set(["declined", "canceled", "cancelled", "expired", "closed"]);

/**
 * Confirm a website hold once paid. Safe to repeat (Stripe redelivers
 * events). Returns the status the reservation ended in; an inactive status
 * means it could not be confirmed and a person has to step in.
 */
export async function confirmReservation(reservationId: string): Promise<string> {
  const current = await getReservationStatus(reservationId);
  if (current === "confirmed" || INACTIVE_STATUSES.has(current)) return current;
  await guestyFetch(`/reservations-v3/${reservationId}/status`, {
    method: "PUT",
    body: { status: "confirmed" },
  });
  return "confirmed";
}

/**
 * Release an unpaid website hold. Guesty refuses to cancel a "reserved"
 * reservation (404 "Reservation not cancellable"); declining it frees the
 * calendar straight away. Safe to repeat; never touches a confirmed booking.
 */
export async function releaseHold(reservationId: string): Promise<void> {
  const current = await getReservationStatus(reservationId);
  if (current !== "reserved" && current !== "inquiry" && current !== "awaiting_payment") return;
  await guestyFetch(`/reservations-v3/${reservationId}/status`, {
    method: "PUT",
    body: { status: "declined" },
  });
}

/** Drop a website booking that never had a successful card capture. */
export async function abandonUnpaidReservation(reservationId: string): Promise<void> {
  const current = await getReservationStatus(reservationId);
  if (INACTIVE_STATUSES.has(current)) return;
  if (current === "confirmed") {
    await guestyFetch(`/reservations-v3/${reservationId}/status`, {
      method: "PUT",
      body: {
        status: "canceled",
        cancellationReason: "Others",
        cancellationNote: "Card capture failed; dates released",
      },
    });
    return;
  }
  await releaseHold(reservationId);
}

/** POST /payments/record: an offline (here: Stripe) payment on a reservation. */
export async function recordReservationPayment(p: {
  reservationId: string;
  amount: number;
  confirmationCode?: string;
  note: string;
}): Promise<void> {
  await guestyFetch("/payments/record", {
    method: "POST",
    body: {
      reservationId: p.reservationId,
      amount: Math.round(p.amount * 100) / 100,
      paymentMethod: { method: "CREDIT" },
      ...(p.confirmationCode ? { confirmationCode: p.confirmationCode } : {}),
      note: p.note.slice(0, 500),
    },
  });
}
