/**
 * Guesty listing photos and bed layout, normalised for the website.
 * Pure helpers: safe to import from client components (no secrets, no fetch).
 */
import { SITE_URL } from "@/data/seo/business";
import roomPhotoOverrides from "@/data/guesty/roomPhotoOverrides.json";

export type GuestyBedType =
  | "KING_BED"
  | "QUEEN_BED"
  | "DOUBLE_BED"
  | "SINGLE_BED"
  | "BUNK_BED"
  | "SOFA_BED"
  | (string & {});

export type GuestyPhoto = {
  /** Guesty picture id (links a room's photo to the gallery). */
  id?: string;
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

/**
 * A room for the "Where you'll sleep" cards: Guesty's room name, beds and
 * the photo assigned to that room in Guesty's bedroom layout.
 */
export type GuestySleepingRoom = {
  name: string;
  beds: { type: GuestyBedType; quantity: number }[];
  /** Guesty space id (links the room to its photos). */
  spaceId?: string;
  /** Room photo on assets.guesty.com; absent when Guesty has none. */
  photo?: string;
  /** Caption of that photo, when it has one. */
  photoCaption?: string;
};

/** A non-sleeping Guesty space (living room, kitchen, bath, gym, ...). */
export type GuestyLayoutSpace = {
  name: string;
  type: string;
  spaceId?: string;
  photo?: string;
  photoCaption?: string;
};

/** A room from Guesty's GET /properties/spaces/unit-type/{listingId}. */
export type GuestyRawSpace = {
  _id?: string;
  name?: string;
  /** BEDROOM, SHARED_SPACE, FULL_BATHROOM, ... */
  type?: string;
  roomNumber?: number;
  /** Bed type -> count (Guesty's `beds` and `other` maps, merged). */
  beds?: Record<string, number>;
};

/** A photo assigned to a room (GET /properties-api/room-photos/property/{id}). */
export type GuestyRawRoomPhoto = {
  spaceId: string;
  photoId?: string;
  photoUrl?: string;
};

export type GuestyListingMedia = {
  guestyId: string;
  /** Guest-facing listing title from Guesty (the Airbnb/direct-booking title). */
  title?: string;
  /** In Guesty order: the first photo is the cover. */
  photos: GuestyPhoto[];
  /** Only rooms that have at least one bed. */
  rooms: GuestyRoom[];
  /** Bedrooms (and shared spaces with beds), each with its photo when found. */
  sleeping?: GuestySleepingRoom[];
  /** The rest of the home: living rooms, kitchen, baths, gym, hot tub, ... */
  layout?: GuestyLayoutSpace[];
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  accommodates?: number;
  /** Airbnb amenity names from Guesty. */
  amenities?: string[];
  /** Public listing copy from Guesty (Airbnb description fields). */
  description?: {
    summary?: string;
    space?: string;
    access?: string;
    interaction?: string;
    neighborhood?: string;
    transit?: string;
    notes?: string;
    houseRules?: string;
  };
};

/** Raw fields read from Guesty's GET /listings (only what the site needs). */
export type GuestyRawListing = {
  _id: string;
  title?: string;
  pictures?: { _id?: string; original?: string; large?: string; caption?: string }[];
  listingRooms?: {
    roomNumber?: number;
    beds?: { type?: string; quantity?: number }[];
  }[];
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  accommodates?: number;
  amenities?: string[];
  publicDescription?: {
    summary?: string;
    space?: string;
    access?: string;
    interactionWithGuests?: string;
    neighborhood?: string;
    transit?: string;
    notes?: string;
    houseRules?: string;
  };
};

export const GUESTY_LISTING_FIELDS =
  "_id title pictures listingRooms bedrooms beds bathrooms accommodates amenities publicDescription";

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
    photos.push({
      ...(picture._id ? { id: picture._id } : {}),
      url,
      ...(caption ? { caption } : {}),
    });
  }
  const media: GuestyListingMedia = {
    guestyId: raw._id,
    photos,
    rooms: normalizeGuestyRooms(raw.listingRooms),
  };
  const title = raw.title?.replace(/\s+/g, " ").trim();
  if (title) media.title = title;
  // Leave missing numbers out entirely: page props cannot hold `undefined`.
  for (const key of ["bedrooms", "beds", "bathrooms", "accommodates"] as const) {
    const value = finiteNumber(raw[key]);
    if (value !== undefined) media[key] = value;
  }
  const amenities = (raw.amenities ?? []).map((item) => item.trim()).filter(Boolean);
  if (amenities.length) media.amenities = amenities;
  const pd = raw.publicDescription;
  if (pd) {
    const description: NonNullable<GuestyListingMedia["description"]> = {};
    const map = {
      summary: pd.summary,
      space: pd.space,
      access: pd.access,
      interaction: pd.interactionWithGuests,
      neighborhood: pd.neighborhood,
      transit: pd.transit,
      notes: pd.notes,
      houseRules: pd.houseRules,
    } as const;
    for (const [key, value] of Object.entries(map)) {
      const text = value?.replace(/\s+/g, " ").trim();
      if (text) description[key as keyof typeof description] = value!.trim();
    }
    if (Object.keys(description).length) media.description = description;
  }
  return media;
}

// ---------------------------------------------------------------------------
// Rooms and their photos ("Where you'll sleep")
// ---------------------------------------------------------------------------

/** Guesty's space rooms that sleep someone, named and ordered for display. */
export function normalizeGuestySpaces(spaces: GuestyRawSpace[]): GuestySleepingRoom[] {
  const toBeds = (map: GuestyRawSpace["beds"]) =>
    Object.entries(map ?? {})
      .filter(([, n]) => typeof n === "number" && n > 0)
      .map(([type, quantity]) => ({ type: type as GuestyBedType, quantity }));
  const sorted = [...spaces].sort((a, b) => (a.roomNumber ?? 0) - (b.roomNumber ?? 0));
  const bedrooms = sorted.filter((s) => s.type === "BEDROOM");
  const shared = sorted.filter((s) => s.type !== "BEDROOM" && toBeds(s.beds).length > 0);
  const named = (list: GuestyRawSpace[], fallback: string) => {
    const names = list.map((s) => s.name?.replace(/\s+/g, " ").trim() || fallback);
    // "Bedroom", "Bedroom", ... (no numbers in Guesty): number them.
    const counts = new Map<string, number>();
    names.forEach((n) => counts.set(n, (counts.get(n) ?? 0) + 1));
    return list.map((space, i) => ({
      name: (counts.get(names[i]) ?? 0) > 1 ? `${names[i]} ${i + 1}` : names[i],
      beds: toBeds(space.beds),
      ...(space._id ? { spaceId: space._id } : {}),
    }));
  };
  return [...named(bedrooms, "Bedroom"), ...named(shared, "Living area")];
}

const bedsOnSpace = (map: GuestyRawSpace["beds"]) =>
  Object.entries(map ?? {}).filter(([, n]) => typeof n === "number" && n > 0);

function spaceFallbackName(type: string | undefined): string {
  const words = (type ?? "space").toLowerCase().replace(/_/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function layoutDisplayName(names: string[], i: number): string {
  const name = names[i];
  const base = name.replace(/\s+\d+$/, "");
  const sameBase = names.filter((n) => n.replace(/\s+\d+$/, "") === base);
  if (sameBase.length === 1 && /\s+\d+$/.test(name) && !/bathroom/i.test(name)) {
    return base;
  }
  return name;
}

/** Guesty spaces that are not bedrooms and do not sleep anyone. */
export function normalizeGuestyLayoutSpaces(spaces: GuestyRawSpace[]): GuestyLayoutSpace[] {
  const sleepingIds = new Set(
    spaces
      .filter((s) => s.type === "BEDROOM" || bedsOnSpace(s.beds).length > 0)
      .map((s) => s._id)
      .filter((id): id is string => Boolean(id))
  );
  const layout = [...spaces]
    .filter((s) => s._id && !sleepingIds.has(s._id))
    .sort((a, b) => (a.roomNumber ?? 0) - (b.roomNumber ?? 0));
  const names = layout.map(
    (s) => s.name?.replace(/\s+/g, " ").trim() || spaceFallbackName(s.type)
  );
  return layout.map((space, i) => ({
    name: layoutDisplayName(names, i),
    type: space.type ?? "SHARED_SPACE",
    ...(space._id ? { spaceId: space._id } : {}),
  }));
}

const NUMBER_WORDS: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
};
const NUM = "(\\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten)";
const toNumber = (word: string) => NUMBER_WORDS[word.toLowerCase()] ?? Number(word);

/** Words that make a caption about something other than the room itself. */
const NOT_THE_ROOM =
  /\b(bath(room)?s?|en[\s-]?suite|ensuite|closets?|hallway|shower|bathtub|tub|powder|toilet|vanity|exterior|drone|entrance|stair(s|case)?|laundry|mudroom|garage|balcony|patio|deck|sitting area|windows?|kitchen|dining)\b/i;
const NEVER_A_ROOM = /\b(floor ?plan|day ?bed)\b/i;

const BED_WORDS: [RegExp, string][] = [
  [/\bking\b/i, "KING_BED"],
  [/\bqueen\b/i, "QUEEN_BED"],
  [/\b(double|full)(-size)?\s+beds?\b/i, "DOUBLE_BED"],
  [/\b(twin|single)s?\b/i, "SINGLE_BED"],
  [/\bbunks?\b/i, "BUNK_BED"],
  [/\b(sofa[\s-]?beds?|pull[\s-]?out|murphy|sleeper)\b/i, "SOFA_BED"],
];

type RoomTarget = { room: number; rank: number };

/** True when the words right after a room reference are about a bathroom, closet... */
function followedByOtherSpace(after: string): boolean {
  // Clause ends at punctuation or a dash with a space ("Bedroom 3- has"), not "walk-in".
  const clause = after.split(/[.,;:|()]|[-–—]\s|\s[-–—]|\b(with|has|have|features?|featuring|includes?|located|and|is)\b/i)[0] ?? "";
  const words = clause.trim().split(/\s+/).slice(0, 4).join(" ");
  return NOT_THE_ROOM.test(words);
}

/** Which room a photo caption shows, if it clearly shows one. */
function captionTarget(caption: string, rooms: GuestySleepingRoom[]): RoomTarget | null {
  if (NEVER_A_ROOM.test(caption)) return null;
  const bedroomIdx = rooms
    .map((room, i) => ({ room, i }))
    .filter(({ room }) => !/living|shared|lounge|den\b/i.test(room.name));
  const byNumber = (n: number) =>
    rooms.findIndex((r) => new RegExp(`bedroom\\s*#?\\s*${n}\\b`, "i").test(r.name));
  const masterRoom = () => {
    const i = rooms.findIndex((r) => /master|primary/i.test(r.name) && !/(master|primary)\s*#?\s*2/i.test(r.name));
    return i >= 0 ? i : bedroomIdx[0]?.i ?? -1;
  };

  type Ref = { at: number; end: number; room: number; rank: number };
  const refs: Ref[] = [];
  const add = (re: RegExp, resolve: (m: RegExpExecArray) => number, rank: number) => {
    const m = re.exec(caption);
    if (m) refs.push({ at: m.index, end: m.index + m[0].length, room: resolve(m), rank });
  };
  add(/\b(second|2nd)\s+(master|primary)\b|\b(master|primary)\s*#\s*2\b/i, () => {
    const i = rooms.findIndex((r) => /(master|primary)\s*#?\s*2/i.test(r.name));
    return i >= 0 ? i : byNumber(2);
  }, 1);
  add(new RegExp(`\\bbed\\s?room\\s*#?\\s*${NUM}\\b`, "i"), (m) => byNumber(toNumber(m[1])), 1);
  add(/\b(master|primary)(\s+bed\s?rooms?|\s+suite)?(\s*#?\s*1\b)?/i, masterRoom, 1);
  add(/\bbunk\s*(bed\s*)?room\b/i, () => -2, 2);
  add(/\b(sofa[\s-]?beds?|pull[\s-]?out|murphy|sleeper)\b/i, () => -2, 2);
  add(/\b(bed\s?rooms?|beds?)\b/i, () => -2, 3);
  add(/\bliving\s*(room|area)\b/i, () => {
    const i = rooms.findIndex((r) => /living|shared|lounge/i.test(r.name));
    return i;
  }, 4);
  if (!refs.length) return null;
  refs.sort((a, b) => a.at - b.at || a.rank - b.rank);
  const first = refs[0];
  // "Bathroom 2. Ensuite to Bedroom 2", "Hallway to master bedroom": not the room.
  if (NOT_THE_ROOM.test(caption.slice(0, first.at))) return null;
  if (followedByOtherSpace(caption.slice(first.end))) return null;
  if (first.room >= 0) return { room: first.room, rank: first.rank };
  if (first.room === -1) return null;

  // No room named: infer from the bed types the caption mentions, if only one room fits.
  const wanted = BED_WORDS.filter(([re]) => re.test(caption)).map(([, type]) => type);
  if (!wanted.length) return null;
  const fits = rooms
    .map((room, i) => ({ room, i }))
    .filter(({ room }) =>
      wanted.every((type) => {
        const has = (t: string) => room.beds.some((b) => b.type === t);
        // "Bunk bed with a queen on the bottom": Guesty lists just the bunk.
        if (wanted.includes("BUNK_BED") && has("BUNK_BED") && type !== "KING_BED") return true;
        if (type === "BUNK_BED") {
          return has("BUNK_BED") || /bunk/i.test(room.name) ||
            (has("SINGLE_BED") && (has("QUEEN_BED") || has("DOUBLE_BED")));
        }
        return has(type);
      })
    );
  return fits.length === 1 ? { room: fits[0].i, rank: Math.max(first.rank, 2) } : null;
}

/**
 * Pick a photo for each room from Guesty captions ("Bedroom 2", "Master
 * bedroom", "Bunk room", "Living room sofa bed"...). Guesty's API does not
 * link photos to rooms, so captions are the only link: a room whose photos
 * are not captioned gets no photo.
 */
export function attachRoomPhotos(
  rooms: GuestySleepingRoom[],
  photos: GuestyPhoto[]
): GuestySleepingRoom[] {
  const best: (RoomTarget & { photo: number })[] = [];
  photos.forEach((photo, index) => {
    if (!photo.caption) return;
    const target = captionTarget(photo.caption, rooms);
    if (!target) return;
    const current = best[target.room];
    if (!current || target.rank < current.rank) best[target.room] = { ...target, photo: index };
  });
  return rooms.map((room, i) => {
    if (room.photo || !best[i]) return room;
    const photo = photos[best[i].photo];
    return {
      ...room,
      photo: photo.url,
      ...(photo.caption ? { photoCaption: photo.caption } : {}),
    };
  });
}

type SpaceWithPhoto = { spaceId?: string; photo?: string; photoCaption?: string };

function assignGuestySpacePhotos<T extends SpaceWithPhoto>(
  rooms: T[],
  media: GuestyListingMedia,
  roomPhotos?: GuestyRawRoomPhoto[] | null
): T[] {
  const byId = new Map(media.photos.filter((p) => p.id).map((p) => [p.id as string, p]));
  return rooms.map((room) => {
    const preferredId = room.spaceId
      ? (roomPhotoOverrides as Record<string, string>)[room.spaceId]
      : undefined;
    const preferred = preferredId ? byId.get(preferredId) : undefined;
    if (preferred) {
      return {
        ...room,
        photo: preferred.url,
        ...(preferred.caption ? { photoCaption: preferred.caption } : {}),
      };
    }
    // Guesty keeps a room's link to a photo after that photo is replaced in
    // the gallery (the old file stays online), so skip links whose photo is
    // no longer in the listing and use the room's current photo instead.
    const links = room.spaceId
      ? (roomPhotos ?? []).filter((p) => p.spaceId === room.spaceId && (p.photoId || p.photoUrl))
      : [];
    const live = (p: GuestyRawRoomPhoto) => !p.photoId || byId.size === 0 || byId.has(p.photoId);
    const assigned = links.find(live) ?? (byId.size === 0 ? links[0] : undefined);
    if (!assigned) return room;
    const gallery = assigned.photoId ? byId.get(assigned.photoId) : undefined;
    const url = gallery?.url ?? assigned.photoUrl;
    if (!url) return room;
    return {
      ...room,
      photo: url,
      ...(gallery?.caption ? { photoCaption: gallery.caption } : {}),
    };
  });
}

/**
 * Rooms for the "Where you'll sleep" cards: Guesty's rooms (spaces), each
 * with the first photo assigned to it in Guesty's bedroom layout. A room
 * with no photo there falls back to a gallery photo whose caption names it.
 * Without spaces, the listing's bed layout (listingRooms) is used.
 */
export function buildSleepingRooms(
  media: GuestyListingMedia,
  spaces: GuestyRawSpace[] | null | undefined,
  roomPhotos?: GuestyRawRoomPhoto[] | null
): GuestySleepingRoom[] {
  const fromSpaces = spaces?.length ? normalizeGuestySpaces(spaces) : [];
  const rooms: GuestySleepingRoom[] = fromSpaces.length
    ? fromSpaces
    : media.rooms.map((room) => ({ name: room.name, beds: room.beds }));
  return attachRoomPhotos(assignGuestySpacePhotos(rooms, media, roomPhotos), media.photos);
}

function attachLayoutCaptions(
  spaces: GuestyLayoutSpace[],
  photos: GuestyPhoto[]
): GuestyLayoutSpace[] {
  return spaces.map((space) => {
    if (space.photo) return space;
    const needle = space.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const photo = photos.find(
      (p) => p.caption && new RegExp(`\\b${needle}\\b`, "i").test(p.caption)
    );
    if (!photo) return space;
    return {
      ...space,
      photo: photo.url,
      ...(photo.caption ? { photoCaption: photo.caption } : {}),
    };
  });
}

/**
 * Living rooms, kitchen, baths and the rest of Guesty's layout, each with
 * the photo Guesty assigned to that space when it has one.
 */
export function buildLayoutSpaces(
  media: GuestyListingMedia,
  spaces: GuestyRawSpace[] | null | undefined,
  roomPhotos?: GuestyRawRoomPhoto[] | null
): GuestyLayoutSpace[] {
  if (!spaces?.length) return [];
  const withPhotos = attachLayoutCaptions(
    assignGuestySpacePhotos(normalizeGuestyLayoutSpaces(spaces), media, roomPhotos),
    media.photos
  );
  return withPhotos.filter((space) => Boolean(space.photo));
}

/** "1 king bed, 2 single beds" (Airbnb style). */
export function describeBedsShort(beds: GuestyRoom["beds"]): string {
  return beds
    .map((bed) => `${bed.quantity} ${bedLabel(bed.type, bed.quantity).toLowerCase()}`)
    .join(", ");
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

/** "Where you'll sleep" section: one photo card per room. */
export function guestySleepingLayout(media: GuestyListingMedia) {
  const { summary } = guestyBedroomLayout(media);
  return {
    title: "Where you'll sleep",
    summary,
    floors: [],
    sleeping: (media.sleeping ?? []).map((room) => ({
      name: room.name,
      details: describeBedsShort(room.beds),
      ...(room.photo
        ? { photo: { url: room.photo, alt: room.photoCaption || room.name } }
        : {}),
    })),
    layout: guestyLayoutRooms(media),
  };
}

function layoutRoomDetails(room: GuestyLayoutSpace): string {
  if (/bathroom/i.test(room.name)) return "";
  if (room.type === "FULL_BATHROOM") return "Full bathroom";
  if (room.type === "HALF_BATHROOM") return "Half bathroom";
  return "";
}

/** Living room, kitchen, baths and other Guesty spaces for the home tour. */
export function guestyLayoutRooms(media: GuestyListingMedia) {
  return (media.layout ?? [])
    .filter((room) => Boolean(room.photo))
    .map((room) => ({
      name: room.name,
      details: layoutRoomDetails(room),
      type: room.type,
      photo: {
        url: room.photo as string,
        alt: room.photoCaption || room.name,
      },
    }));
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
