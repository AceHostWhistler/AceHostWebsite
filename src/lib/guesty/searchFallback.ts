/**
 * When Guesty's Open API token is exhausted, date search would otherwise 502
 * and hide every Guesty home. This lists the mapped Whistler homes from the
 * website catalog so guests can still enquire. It does not claim live
 * availability or invent a nightly rate.
 */
import {
  GUESTY_LISTINGS,
  inDateSearch,
  type GuestyListingRef,
} from "@/data/guestyListingMap";
import { websiteDirectForPath } from "@/lib/websiteDirect/booking";
import { getAllCatalogProperties, type PropertyFeature } from "@/data/properties/catalog";
import { getPropertyListingPath } from "@/data/properties/listingPath";
import type { SearchResult } from "@/lib/guesty/booking";
import { isAirbnbLink } from "@/lib/airbnbStay";
import { SEARCH_AIRBNB_BY_PATH } from "@/data/listings/searchAirbnbLinks";

/** Homes in date search that are not on the catalog grid. */
const LISTING_EXTRAS: Record<
  string,
  { guests: number; bedrooms: number; title: string; airbnbLink?: string }
> = {
  "/listings/luxe-cozy-3-bed-whistler-village": {
    guests: 6,
    bedrooms: 3,
    title: "Blackcomb Pines | Luxe 3-Bedroom | Blackcomb",
    airbnbLink:
      "https://www.airbnb.ca/rooms/1249285355870765792?guests=1&adults=1&s=67&unique_share_id=dcc074b1-0fe5-477a-bc67-701bc6736b13",
  },
};

function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.round(
    (Date.parse(`${checkOut}T00:00:00Z`) - Date.parse(`${checkIn}T00:00:00Z`)) / 86400000
  );
}

function catalogGuests(p?: PropertyFeature, extraGuests?: number): number {
  if (typeof extraGuests === "number" && extraGuests > 0) return extraGuests;
  if (!p) return 99;
  if (typeof p.guests === "number" && p.guests > 0) return p.guests;
  const n = parseInt(String(p.guests), 10);
  return n > 0 ? n : 99;
}

function catalogByPath(): Map<string, PropertyFeature> {
  return new Map(getAllCatalogProperties().map((p) => [getPropertyListingPath(p), p]));
}

function fallbackHit(
  ref: GuestyListingRef,
  p: PropertyFeature | undefined,
  extra: (typeof LISTING_EXTRAS)[string] | undefined,
  nights: number
): SearchResult {
  const airbnb = extra?.airbnbLink ?? SEARCH_AIRBNB_BY_PATH[ref.path] ?? p?.airbnbLink;
  return {
    ...ref,
    title: extra?.title ?? p?.name ?? ref.nickname.replace(/^[A-Z]+ - /, ""),
    guests: catalogGuests(p, extra?.guests),
    bedrooms: extra?.bedrooms ?? p?.bedrooms ?? 0,
    currency: "CAD",
    nights,
    accommodationTotal: 0,
    averageNightly: 0,
    quoted: false,
    airbnbLink: isAirbnbLink(airbnb) ? airbnb : undefined,
  };
}

/** Mapped Whistler homes that sleep this party, with no live quote. */
export function searchCatalogFallback(
  checkIn: string,
  checkOut: string,
  guests: number
): SearchResult[] {
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) return [];
  const byPath = catalogByPath();
  const out: SearchResult[] = [];
  for (const ref of GUESTY_LISTINGS) {
    if (!inDateSearch(ref)) continue;
    if (websiteDirectForPath(ref.path)) continue;
    const extra = LISTING_EXTRAS[ref.path];
    const p = byPath.get(ref.path);
    if (guests > catalogGuests(p, extra?.guests)) continue;
    out.push(fallbackHit(ref, p, extra, nights));
  }
  return out;
}
