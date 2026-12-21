/**
 * Damage deposit per home, in the booking's currency. Held on the guest's
 * saved card (a Stripe hold, never a charge) from 3 days before arrival and
 * released 5 days after departure. See src/lib/damageDeposit.ts.
 */
import { guestyListingForPath } from "@/data/guestyListingMap";
import { websiteDirectForPath } from "@/data/listings/websiteDirectBookings";

export const DEFAULT_DAMAGE_DEPOSIT = 300;
export const DEPOSIT_HOLD_DAYS_BEFORE = 3;
export const DEPOSIT_RELEASE_DAYS_AFTER = 5;

const DEPOSIT_BY_GUESTY_ID: Record<string, number> = {
  "6aea4654f9dffe005a3c2256": 1000, // Gables #11 (agreed with the owners)
  "69d7edccb6251600131cbcd4": 10000, // Chalet La Forja
  "69d7edd3cfcd4e00149588df": 10000, // Two Cedars
  "69d7ee02b6251600131cc3cc": 4000, // Panoramic Estate
  "69d7ede6cfcd4e0014958e94": 2000, // Slopeside Villa
  "6a0c9c2b1650c200147d137b": 5000, // TimberVue
  "69d7ee68085e450014cad5f8": 5000, // MountainTop
  "69d7edbfaafb260014c4a3d5": 1000, // Falcon Chalet
  "69d7ee0ae517f80014e3b54b": 500, // Heron Views
  "6ac978f88b7cc6002a6626b6": 400, // Woodrun
  "69d7ee497a29690013d5d43c": 750, // Blueberry (Ravencrest #306)
};

/** Damage deposit for a bookable page path, or 0 if the page can't be booked. */
export function damageDepositForPath(path: string): number {
  if (websiteDirectForPath(path)) return DEFAULT_DAMAGE_DEPOSIT;
  const listing = guestyListingForPath(path);
  if (!listing) return 0;
  return DEPOSIT_BY_GUESTY_ID[listing.guestyId] ?? DEFAULT_DAMAGE_DEPOSIT;
}

function shift(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const depositHoldDate = (checkIn: string) => shift(checkIn, -DEPOSIT_HOLD_DAYS_BEFORE);
export const depositReleaseDate = (checkOut: string) => shift(checkOut, DEPOSIT_RELEASE_DAYS_AFTER);
