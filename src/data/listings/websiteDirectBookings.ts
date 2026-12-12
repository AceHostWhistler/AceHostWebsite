/**
 * Secret website-only stays. Calendar, quote and Stripe live on this site.
 * Nothing is created in Guesty for these bookings.
 */
export type NightlyBand = {
  firstNight: string;
  lastNight: string;
  nightly: number;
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
  bands: NightlyBand[];
  cleaningFee: number;
  /** 1 = no weekly rate. 0.88 = 12% off stays of 7+ nights. */
  weeklyPriceFactor: number;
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
    firstNight: "2026-12-17",
    lastNight: "2027-01-01",
    minNights: 5,
    bands: [
      { firstNight: "2026-12-17", lastNight: "2026-12-26", nightly: 2500 },
      { firstNight: "2026-12-27", lastNight: "2027-01-01", nightly: 4000 },
    ],
    cleaningFee: 980,
    weeklyPriceFactor: 0.88,
  },
];

const byPath = new Map(WEBSITE_DIRECT_LISTINGS.map((l) => [l.path, l]));
const bySlug = new Map(WEBSITE_DIRECT_LISTINGS.map((l) => [l.slug, l]));

export const websiteDirectForPath = (path: string) => byPath.get(path);
export const websiteDirectBySlug = (slug: string) => bySlug.get(slug);
