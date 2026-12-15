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

function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.round(
    (Date.parse(`${checkOut}T00:00:00Z`) - Date.parse(`${checkIn}T00:00:00Z`)) / 86400000
  );
}

function catalogGuests(p?: PropertyFeature): number {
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
  nights: number
): SearchResult {
  return {
    ...ref,
    title: p?.name ?? ref.nickname.replace(/^[A-Z]+ - /, ""),
    guests: catalogGuests(p),
    bedrooms: p?.bedrooms ?? 0,
    currency: "CAD",
    nights,
    accommodationTotal: 0,
    averageNightly: 0,
    quoted: false,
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
    const p = byPath.get(ref.path);
    if (guests > catalogGuests(p)) continue;
    out.push(fallbackHit(ref, p, nights));
  }
  return out;
}
