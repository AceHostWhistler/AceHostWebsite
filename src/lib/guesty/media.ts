/**
 * Guesty listing photos and bed layout, normalised for the website.
 * Pure helpers: safe to import from client components (no secrets, no fetch).
 */
import { SITE_URL } from "@/data/seo/business";

export type GuestyBedType =
  | "KING_BED"
  | "QUEEN_BED"
  | "DOUBLE_BED"
  | "SINGLE_BED"
  | "BUNK_BED"
  | "SOFA_BED"
  | (string & {});

export type GuestyPhoto = {
  /** Full-size image on assets.guesty.com */
  url: string;
  /** Guesty caption, when the owner wrote one */
  caption?: string;
};

export type GuestyRoom = {
  /** "Bedroom 1", "Bedroom 2", ... or "Living area" for Guesty's shared space */
  name: string;
  shared: boolean;
  beds: { type: GuestyBedType; quantity: number }[];
};

export type GuestyListingMedia = {
  guestyId: string;
  /** In Guesty order: the first photo is the cover. */
  photos: GuestyPhoto[];
  /** Only rooms that have at least one bed. */
  rooms: GuestyRoom[];
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  accommodates?: number;
};

/** Raw fields read from Guesty's GET /listings (only what the site needs). */
export type GuestyRawListing = {
  _id: string;
  pictures?: { original?: string; large?: string; caption?: string }[];
  listingRooms?: {
    roomNumber?: number;
    beds?: { type?: string; quantity?: number }[];
  }[];
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  accommodates?: number;
};

export const GUESTY_LISTING_FIELDS =
  "_id pictures listingRooms bedrooms beds bathrooms accommodates";

const GUESTY_IMAGE_HOST = "https://assets.guesty.com/";

function finiteNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

/**
 * Guesty's listingRooms is a fixed array of slots: slot i is bedroom i
 * (roomNumber === i, though some listings imported from Airbnb are 1-based),
 * and a slot whose roomNumber is 0 after the first position is the shared
 * space (living room sofa bed, etc.). Empty slots are ignored.
 */
export function normalizeGuestyRooms(
  raw: GuestyRawListing["listingRooms"]
): GuestyRoom[] {
  const bedrooms: GuestyRoom[] = [];
  const shared: GuestyRoom[] = [];
  (raw ?? []).forEach((slot, index) => {
    const beds = (slot.beds ?? [])
      .filter((bed) => bed.type && (bed.quantity ?? 0) > 0)
      .map((bed) => ({ type: bed.type as GuestyBedType, quantity: bed.quantity as number }));
    if (!beds.length) return;
    const isShared = slot.roomNumber === 0 && index > 0;
    (isShared ? shared : bedrooms).push({ name: "", shared: isShared, beds });
  });
  bedrooms.forEach((room, i) => (room.name = `Bedroom ${i + 1}`));
  shared.forEach(
    (room, i) => (room.name = shared.length > 1 ? `Living area ${i + 1}` : "Living area")
  );
  return [...bedrooms, ...shared];
}

export function normalizeGuestyListing(raw: GuestyRawListing): GuestyListingMedia {
  const photos: GuestyPhoto[] = [];
  const seen = new Set<string>();
  for (const picture of raw.pictures ?? []) {
    const url = picture.original || picture.large;
    if (!url || !url.startsWith(GUESTY_IMAGE_HOST) || seen.has(url)) continue;
    seen.add(url);
    const caption = picture.caption?.replace(/\s+/g, " ").trim();
    photos.push(caption ? { url, caption } : { url });
  }
  const media: GuestyListingMedia = {
    guestyId: raw._id,
    photos,
    rooms: normalizeGuestyRooms(raw.listingRooms),
  };
  // Leave missing numbers out entirely: page props cannot hold `undefined`.
  for (const key of ["bedrooms", "beds", "bathrooms", "accommodates"] as const) {
    const value = finiteNumber(raw[key]);
    if (value !== undefined) media[key] = value;
  }
  return media;
}

const BED_LABELS: Record<string, [string, string]> = {
  KING_BED: ["King bed", "King beds"],
  QUEEN_BED: ["Queen bed", "Queen beds"],
  DOUBLE_BED: ["Double bed", "Double beds"],
  SINGLE_BED: ["Single bed", "Single beds"],
  BUNK_BED: ["Bunk bed", "Bunk beds"],
  SOFA_BED: ["Sofa bed", "Sofa beds"],
  AIR_MATTRESS: ["Air mattress", "Air mattresses"],
  COUCH: ["Couch", "Couches"],
  FLOOR_MATTRESS: ["Floor mattress", "Floor mattresses"],
  TODDLER_BED: ["Toddler bed", "Toddler beds"],
  CRIB: ["Crib", "Cribs"],
  WATER_BED: ["Water bed", "Water beds"],
  HAMMOCK: ["Hammock", "Hammocks"],
};

function bedLabel(type: string, quantity: number): string {
  const known = BED_LABELS[type];
  if (known) return quantity === 1 ? known[0] : known[1];
  const words = type.toLowerCase().replace(/_/g, " ");
  const name = words.charAt(0).toUpperCase() + words.slice(1);
  return quantity === 1 ? name : `${name}s`;
}

/** "1 King bed", "1 Queen bed and 1 Single bed", "2 Double beds, 2 Single beds and 1 Crib" */
export function describeBeds(beds: GuestyRoom["beds"]): string {
  const parts = beds.map((bed) => `${bed.quantity} ${bedLabel(bed.type, bed.quantity)}`);
  if (parts.length <= 1) return parts[0] ?? "";
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

function plural(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`;
}

/** Bedroom layout in the shape the listing write-ups render. */
export function guestyBedroomLayout(media: GuestyListingMedia, title = "Bedroom Layout") {
  const facts = [
    media.bedrooms !== undefined ? plural(media.bedrooms, "bedroom", "bedrooms") : null,
    media.beds !== undefined ? plural(media.beds, "bed", "beds") : null,
  ].filter(Boolean);
  const summary =
    media.accommodates !== undefined
      ? `Up to ${plural(media.accommodates, "guest", "guests")}${facts.length ? ` across ${facts.join(" and ")}` : ""}.`
      : undefined;
  return {
    title,
    summary,
    floors: [
      {
        label: "Layout",
        hideLabel: true,
        bedrooms: media.rooms.map((room) => ({
          name: room.name,
          details: describeBeds(room.beds),
        })),
      },
    ],
  };
}

/** Header numbers ("8 Guests · 2 Bedrooms ...") from Guesty when it has them. */
export function guestyHeaderCounts<
  T extends {
    guests: number | string;
    bedrooms: number | string | null;
    bathrooms: number | string | null;
    beds?: number | string | null;
  },
>(header: T, media: GuestyListingMedia | null | undefined): T {
  if (!media) return header;
  return {
    ...header,
    guests: media.accommodates ?? header.guests,
    bedrooms: media.bedrooms ?? header.bedrooms,
    bathrooms: media.bathrooms ?? header.bathrooms,
    beds: media.beds ?? header.beds,
  };
}

/** Alt text: the Guesty caption, else "<property> photo N". */
export function guestyPhotoAlt(media: GuestyListingMedia, index: number, fallbackPrefix: string) {
  return media.photos[index]?.caption || `${fallbackPrefix} ${index + 1}`;
}

/**
 * Share image (og:image, schema) for a Guesty photo: the original is several
 * MB, so serve a 1200px JPEG through the site's own image optimizer.
 */
export function guestyShareImageUrl(url: string): string {
  return `${SITE_URL}/_next/image?url=${encodeURIComponent(url)}&w=1200&q=80`;
}

/** Site-optimized (resized WebP/AVIF) URL of a Guesty photo for plain <img>. */
export function guestyOptimizedPath(url: string, width = 1920, quality = 85): string {
  return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=${quality}`;
}

export function isGuestyImage(src: string | undefined): boolean {
  return !!src && src.startsWith(GUESTY_IMAGE_HOST);
}
