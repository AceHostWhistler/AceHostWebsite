import type { ListingWriteupContent } from "@/components/listingWriteup/types";

/**
 * Homes that include AceHost VIP concierge with the stay.
 * Checkout tags, amenity chips, and listing notes should only mention it here.
 */
export const VIP_CONCIERGE_LISTING_SLUGS = [
  "luxury-ski-in-ski-out-7-bedroom-kadenwood",
  "chalet-la-forja-kadenwood",
  "timbervue-luxury-ski-in-ski-out-kadenwood",
  "slopeside-villa-kadenwood",
  "panoramic-estate-kadenwood",
  "two-cedars-kadenwood",
  "ravens-nest-ski-in-ski-out-views",
] as const;

const VIP_SLUGS = new Set<string>(VIP_CONCIERGE_LISTING_SLUGS);

export function listingIncludesVipConcierge(slug: string | undefined | null): boolean {
  return Boolean(slug && VIP_SLUGS.has(slug));
}

/** Whistler listing pages without concierge hide VIP copy. Other pages keep theirs. */
export function listingPageShowsVipConcierge(slug: string | undefined): boolean {
  if (!slug) return true;
  return VIP_SLUGS.has(slug);
}

export function isVipConciergeCopy(text: string): boolean {
  return /vip concierge/i.test(text);
}

export function withoutVipConciergeCopy(items: string[]): string[] {
  return items.filter((item) => !isVipConciergeCopy(item));
}

export function amenitiesForListing(slug: string, items: string[]): string[] {
  return listingIncludesVipConcierge(slug) ? items : withoutVipConciergeCopy(items);
}

export function writeupWithoutVipConcierge(
  content: ListingWriteupContent
): ListingWriteupContent {
  return {
    ...content,
    intro: {
      ...content.intro,
      highlights: withoutVipConciergeCopy(content.intro.highlights),
    },
    stay: content.stay
      ? {
          ...content.stay,
          included: withoutVipConciergeCopy(content.stay.included),
        }
      : content.stay,
    other: content.other
      ? {
          ...content.other,
          notes: content.other.notes
            ? withoutVipConciergeCopy(content.other.notes)
            : content.other.notes,
        }
      : content.other,
  };
}
