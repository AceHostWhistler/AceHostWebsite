/**
 * Property cards (homepage, /properties): cover photo and counts from Guesty.
 * Client-safe; the data comes from getGuestyCardInfo() in getStaticProps.
 */
export type GuestyCardInfo = {
  cover: string;
  title?: string;
  description?: string;
  guests?: number;
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
};

/** Website path -> Guesty card info. Missing paths keep their catalog data. */
export type GuestyCardMap = Record<string, GuestyCardInfo>;

type CardCounts = {
  guests: number | string;
  bedrooms: number | null;
  bathrooms: number | null;
  beds?: number | null;
};

function withCounts<T extends CardCounts>(card: T, info: GuestyCardInfo): T {
  return {
    ...card,
    guests: info.guests ?? card.guests,
    bedrooms: info.bedrooms ?? card.bedrooms,
    bathrooms: info.bathrooms ?? card.bathrooms,
    beds: info.beds ?? card.beds,
  };
}

function withCopy<T extends { name?: string; description?: string }>(
  card: T,
  info: GuestyCardInfo
): T {
  return {
    ...card,
    ...(info.title ? { name: info.title } : {}),
    ...(info.description ? { description: info.description } : {}),
  };
}

/** For catalog properties (`images[0]` is the card cover). */
export function withGuestyCatalogCard<
  T extends CardCounts & { images: string[]; name?: string; description?: string },
>(property: T, info: GuestyCardInfo | undefined): T {
  if (!info) return property;
  return { ...withCopy(withCounts(property, info), info), images: [info.cover] };
}

/** For homepage listings (`image` is the card cover). */
export function withGuestyHomepageCard<
  T extends CardCounts & { image: string; name?: string },
>(listing: T, info: GuestyCardInfo | undefined): T {
  if (!info) return listing;
  return { ...withCopy(withCounts(listing, info), info), image: info.cover };
}
