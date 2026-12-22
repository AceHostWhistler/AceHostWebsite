/**
 * Secret website-only stays. Calendar, quote and Stripe live on this site.
 * Nothing is created in Guesty for these bookings.
 */
export type NightlyBand = {
  firstNight: string;
  lastNight: string;
  nightly: number;
};

export type MinNightBand = {
  firstNight: string;
  lastNight: string;
  minNights: number;
};

/** Held nights on the website calendar. No guest names. */
export type HeldStay = {
  checkIn: string;
  checkOut: string;
};

export type WebsiteDirectListing = {
  slug: string;
  path: string;
  nickname: string;
  title: string;
  guests: number;
  bedrooms: number;
  currency: "CAD";
  firstNight: string;
  lastNight: string;
  minNights: number;
  /** Thursday, Friday and Saturday arrivals use this minimum when higher. */
  weekendArrivalMinNights?: number;
  minNightBands?: MinNightBand[];
  bands: NightlyBand[];
  heldStays?: HeldStay[];
  cleaningFee: number;
  /** 1 = no weekly rate. 0.88 = 12% off stays of 7+ nights. */
  weeklyPriceFactor: number;
  /** Card fee % added to website prices. Omit for CARD_FEE_PERCENT (3). 0 = guests see the band rate. */
  cardFeePercent?: number;
};

export const WEBSITE_DIRECT_LISTINGS: WebsiteDirectListing[] = [
  {
    slug: "the-nest-ski-in-ski-out",
    path: "/listings/the-nest-ski-in-ski-out",
    nickname: "The Nest",
    title: "The Nest",
    guests: 11,
    bedrooms: 5,
    currency: "CAD",
    firstNight: "2026-12-28",
    lastNight: "2027-01-01",
    minNights: 5,
    bands: [{ firstNight: "2026-12-28", lastNight: "2027-01-01", nightly: 5000 }],
    heldStays: [{ checkIn: "2026-12-28", checkOut: "2027-01-01" }],
    cleaningFee: 980,
    weeklyPriceFactor: 0.88,
    cardFeePercent: 0,
  },
  {
    slug: "hygge-chalet",
    path: "/listings/hygge-chalet",
    nickname: "Hygge Chalet",
    title: "Hygge Chalet",
    guests: 22,
    bedrooms: 10,
    currency: "CAD",
    firstNight: "2026-12-15",
    lastNight: "2027-11-15",
    minNights: 3,
    weekendArrivalMinNights: 4,
    minNightBands: [
      { firstNight: "2027-02-08", lastNight: "2027-02-16", minNights: 5 },
      { firstNight: "2027-03-17", lastNight: "2027-03-23", minNights: 5 },
      { firstNight: "2027-04-15", lastNight: "2027-11-15", minNights: 4 },
    ],
    bands: [
      { firstNight: "2027-02-11", lastNight: "2027-02-14", nightly: 5400 },
      { firstNight: "2027-02-08", lastNight: "2027-02-16", nightly: 4500 },
      { firstNight: "2027-03-17", lastNight: "2027-03-23", nightly: 5700 },
      { firstNight: "2027-04-15", lastNight: "2027-11-15", nightly: 2800 },
      { firstNight: "2026-12-15", lastNight: "2027-04-14", nightly: 3800 },
    ],
    heldStays: [
      { checkIn: "2026-12-20", checkOut: "2026-12-27" },
      { checkIn: "2026-12-27", checkOut: "2027-01-01" },
      { checkIn: "2027-01-22", checkOut: "2027-01-24" },
      { checkIn: "2027-02-01", checkOut: "2027-02-08" },
      { checkIn: "2027-03-06", checkOut: "2027-03-13" },
    ],
    cleaningFee: 1500,
    weeklyPriceFactor: 0.9,
  },
];

const byPath = new Map(WEBSITE_DIRECT_LISTINGS.map((l) => [l.path, l]));
const bySlug = new Map(WEBSITE_DIRECT_LISTINGS.map((l) => [l.slug, l]));

export const websiteDirectForPath = (path: string) => byPath.get(path);
export const websiteDirectBySlug = (slug: string) => bySlug.get(slug);
