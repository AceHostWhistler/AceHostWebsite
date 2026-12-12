/**
 * Website-only holiday stays: local calendar and quote, Redis occupancy,
 * Stripe payment. No Guesty reservation.
 */
import { randomBytes } from "crypto";
import {
  websiteDirectBySlug,
  websiteDirectForPath,
  WEBSITE_DIRECT_LISTINGS,
  type WebsiteDirectListing,
} from "@/data/listings/websiteDirectBookings";
import {
  DATES_UNAVAILABLE_MESSAGE,
  nightsBetween,
  stayIsBookable,
  validateStay,
  type CalendarDay,
  type Quote,
  type SearchResult,
} from "@/lib/guesty/booking";
import { GuestyError, redisCommand, redisTryLock, redisUnlock } from "@/lib/guesty/client";

export { websiteDirectBySlug, websiteDirectForPath };

const TAXES = [
  { title: "MRDT", rate: 0.03 },
  { title: "PST", rate: 0.08 },
  { title: "GST", rate: 0.05 },
] as const;

const round2 = (n: number) => Math.round(n * 100) / 100;

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function eachDate(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = from; d <= to; d = addDays(d, 1)) out.push(d);
  return out;
}

function nightlyRate(listing: WebsiteDirectListing, date: string): number {
  return listing.bands.find((b) => date >= b.firstNight && date <= b.lastNight)?.nightly ?? 0;
}

export type WebsiteDirectStay = {
  confirmationCode: string;
  sessionId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  email: string;
  paidAt: string;
};

const memoryStays = new Map<string, WebsiteDirectStay[]>();

function occupancyKey(slug: string) {
  return `website-direct:stays:${slug}`;
}

function rangesOverlap(aIn: string, aOut: string, bIn: string, bOut: string) {
  return aIn < bOut && bIn < aOut;
}

async function loadStays(slug: string): Promise<WebsiteDirectStay[]> {
  try {
    const raw = await redisCommand(["GET", occupancyKey(slug)]);
    if (typeof raw === "string") {
      const parsed = JSON.parse(raw) as WebsiteDirectStay[];
      if (Array.isArray(parsed)) {
        memoryStays.set(slug, parsed);
        return parsed;
      }
    }
  } catch (err) {
    console.error("[website-direct] occupancy read failed", slug, err);
  }
  return memoryStays.get(slug) ?? [];
}

async function saveStays(slug: string, stays: WebsiteDirectStay[]): Promise<void> {
  memoryStays.set(slug, stays);
  try {
    await redisCommand(["SET", occupancyKey(slug), JSON.stringify(stays)]);
  } catch (err) {
    console.error("[website-direct] occupancy write failed", slug, err);
  }
}

function nightIsTaken(stays: WebsiteDirectStay[], date: string, excludeSessionId?: string) {
  return stays.some(
    (s) => s.sessionId !== excludeSessionId && date >= s.checkIn && date < s.checkOut
  );
}

export async function getWebsiteDirectCalendar(
  listing: WebsiteDirectListing,
  startDate: string,
  endDate: string,
  excludeSessionId?: string
): Promise<CalendarDay[]> {
  const stays = await loadStays(listing.slug);
  return eachDate(startDate, endDate).map((date) => {
    const inWindow = date >= listing.firstNight && date <= listing.lastNight;
    const remaining = nightsBetween(date, addDays(listing.lastNight, 1));
    return {
      date,
      available:
        inWindow && nightlyRate(listing, date) > 0 && !nightIsTaken(stays, date, excludeSessionId),
      price: nightlyRate(listing, date),
      currency: listing.currency,
      minNights: inWindow ? listing.minNights : 1,
      cta: !inWindow || remaining < listing.minNights,
      ctd: false,
    };
  });
}

function quoteLines(listing: WebsiteDirectListing, checkIn: string, checkOut: string): Quote["lines"] {
  const nights = nightsBetween(checkIn, checkOut);
  const fare = round2(
    eachDate(checkIn, addDays(checkOut, -1)).reduce((sum, date) => sum + nightlyRate(listing, date), 0)
  );
  const lines: Quote["lines"] = [{ title: "Accommodation fare", amount: fare, isTax: false }];
  let discounted = fare;
  if (nights >= 7 && listing.weeklyPriceFactor < 1) {
    const discount = round2(fare * (listing.weeklyPriceFactor - 1));
    if (discount) {
      lines.push({ title: "Weekly stay discount", amount: discount, isTax: false });
      discounted = round2(fare + discount);
    }
  }
  if (listing.cleaningFee > 0) {
    lines.push({ title: "Cleaning fee", amount: round2(listing.cleaningFee), isTax: false });
  }
  for (const tax of TAXES) {
    lines.push({
      title: tax.title,
      amount: round2(discounted * tax.rate),
      isTax: true,
    });
  }
  return lines;
}

export async function createWebsiteDirectQuote(
  listing: WebsiteDirectListing,
  checkIn: string,
  checkOut: string,
  guests: number,
  excludeSessionId?: string
): Promise<Quote> {
  validateStay(checkIn, checkOut);
  if (guests > listing.guests) {
    throw new GuestyError(`This home sleeps up to ${listing.guests} guests.`, 400);
  }
  const lastNight = addDays(checkOut, -1);
  if (checkIn < listing.firstNight || lastNight > listing.lastNight) {
    throw new GuestyError(DATES_UNAVAILABLE_MESSAGE, 400);
  }
  const days = await getWebsiteDirectCalendar(listing, checkIn, checkOut, excludeSessionId);
  const check = stayIsBookable(days, checkIn, checkOut);
  if (!check.ok) {
    throw new GuestyError(
      check.reason?.startsWith("min_nights:")
        ? "These dates don't meet the minimum stay for this property. Try a longer stay."
        : DATES_UNAVAILABLE_MESSAGE,
      400
    );
  }
  const lines = quoteLines(listing, checkIn, checkOut);
  return {
    quoteId: `web-${listing.slug}-${checkIn}-${checkOut}`,
    listingId: `website:${listing.slug}`,
    checkIn,
    checkOut,
    ratePlanId: "website-direct",
    expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    currency: listing.currency,
    lines,
    total: round2(lines.reduce((s, l) => s + l.amount, 0)),
  };
}

export async function searchWebsiteDirect(
  checkIn: string,
  checkOut: string,
  guests: number
): Promise<SearchResult[]> {
  const nights = nightsBetween(checkIn, checkOut);
  const out: SearchResult[] = [];
  for (const listing of WEBSITE_DIRECT_LISTINGS) {
    if (guests > listing.guests) continue;
    try {
      const quote = await createWebsiteDirectQuote(listing, checkIn, checkOut, guests);
      const accommodation = quote.lines.find((l) => l.title === "Accommodation fare")?.amount ?? 0;
      out.push({
        path: listing.path,
        guestyId: `website:${listing.slug}`,
        nickname: listing.nickname,
        title: listing.title,
        guests: listing.guests,
        bedrooms: listing.bedrooms,
        currency: listing.currency,
        nights,
        accommodationTotal: Math.round(accommodation),
        averageNightly: Math.round(accommodation / nights),
      });
    } catch {
      /* not available for these dates */
    }
  }
  return out;
}

function newConfirmationCode() {
  return `AHWEB-${randomBytes(3).toString("hex").toUpperCase()}`;
}

const localLocks = new Map<string, Promise<void>>();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function withStayLock<T>(slug: string, fn: () => Promise<T>): Promise<T> {
  const prev = localLocks.get(slug) ?? Promise.resolve();
  let release!: () => void;
  const mine = new Promise<void>((r) => (release = r));
  const chain = prev.then(() => mine);
  localLocks.set(slug, chain);
  await prev;

  const key = `website-direct:lock:${slug}`;
  const token = `${Date.now()}-${Math.random()}`;
  let distributed: boolean | null = null;
  try {
    const deadline = Date.now() + 15_000;
    while (Date.now() < deadline) {
      distributed = await redisTryLock(key, token, 30_000).catch(() => null);
      if (distributed !== false) break;
      await sleep(200 + Math.random() * 300);
    }
    if (distributed === false) {
      throw new GuestyError("We're finishing another booking for this home. Please try again in a moment.", 400);
    }
    return await fn();
  } finally {
    if (distributed) await redisUnlock(key, token);
    release();
    if (localLocks.get(slug) === chain) localLocks.delete(slug);
  }
}

export async function bookWebsiteDirectStay(args: {
  listing: WebsiteDirectListing;
  checkIn: string;
  checkOut: string;
  guests: number;
  email: string;
  sessionId: string;
}): Promise<{ quote: Quote; stay: WebsiteDirectStay }> {
  return withStayLock(args.listing.slug, async () => {
    const stays = await loadStays(args.listing.slug);
    const existing = stays.find((s) => s.sessionId === args.sessionId);
    const quote = await createWebsiteDirectQuote(
      args.listing,
      args.checkIn,
      args.checkOut,
      args.guests,
      args.sessionId
    );
    if (existing) return { quote, stay: existing };
    if (
      stays.some(
        (s) =>
          s.sessionId !== args.sessionId &&
          rangesOverlap(s.checkIn, s.checkOut, args.checkIn, args.checkOut)
      )
    ) {
      throw new GuestyError(DATES_UNAVAILABLE_MESSAGE, 400);
    }
    const stay: WebsiteDirectStay = {
      confirmationCode: newConfirmationCode(),
      sessionId: args.sessionId,
      checkIn: args.checkIn,
      checkOut: args.checkOut,
      guests: args.guests,
      email: args.email,
      paidAt: new Date().toISOString(),
    };
    await saveStays(args.listing.slug, [...stays, stay]);
    return { quote, stay };
  });
}

export async function releaseWebsiteDirectStay(slug: string, sessionId: string): Promise<void> {
  await withStayLock(slug, async () => {
    const stays = await loadStays(slug);
    await saveStays(
      slug,
      stays.filter((s) => s.sessionId !== sessionId)
    );
  });
}
