/**
 * Server-only: photos and bed layouts of every website home, read from Guesty.
 *
 * One Guesty request (GET /listings?ids=...) returns all mapped homes, so the
 * whole site costs one call per cache period, well inside Guesty's limits.
 *
 * Freshness:
 *   - shared cache (Upstash) for CACHE_TTL_SEC, plus a short in-memory cache
 *   - pages use ISR (GUESTY_MEDIA_REVALIDATE_SEC)
 *   - the Guesty webhook (/api/guesty/webhook) clears the cache and
 *     revalidates the changed page at once
 * Fallbacks when Guesty is unreachable: last good copy in Upstash, then the
 * committed snapshot (src/data/guesty/mediaSnapshot.json).
 */
import { GUESTY_LISTINGS, guestyListingForPath } from "@/data/guestyListingMap";
import blueberry306Meta from "@/data/listings/meta/luxury-6-bedroom-whistler-village-blueberry";
import { guestyFetch, redisCommand, redisConfig } from "./client";
import type { GuestyCardInfo, GuestyCardMap } from "./cards";
import {
  buildLayoutSpaces,
  buildSleepingRooms,
  GUESTY_LISTING_FIELDS,
  normalizeGuestyListing,
  type GuestyListingMedia,
  type GuestyRawListing,
  type GuestyRawRoomPhoto,
  type GuestyRawSpace,
} from "./media";

/** ISR period for pages showing Guesty photos (the webhook is instant). */
export const GUESTY_MEDIA_REVALIDATE_SEC = 900;

const CACHE_KEY = "guesty:media:v3";
const LAST_GOOD_KEY = "guesty:media:v3:last-good";
const CACHE_TTL_SEC = 300;
const MEMORY_TTL_MS = 60 * 1000;

type MediaById = Record<string, GuestyListingMedia>;
type CachedMedia = { fetchedAt: number; byId: MediaById };

let memory: CachedMedia | null = null;
let inflight: Promise<MediaById> | null = null;

async function fetchFromGuesty(): Promise<MediaById> {
  const ids = GUESTY_LISTINGS.map((l) => l.guestyId);
  const json = await guestyFetch<{ results?: GuestyRawListing[] }>("/listings", {
    query: { ids: ids.join(","), fields: GUESTY_LISTING_FIELDS, limit: 100 },
  });
  const byId: MediaById = {};
  for (const raw of json.results ?? []) {
    if (raw?._id) byId[raw._id] = normalizeGuestyListing(raw);
  }
  if (!Object.keys(byId).length) throw new Error("Guesty returned no listings");
  return byId;
}

async function readRedis(key: string): Promise<CachedMedia | null> {
  if (!redisConfig()) return null;
  try {
    const raw = await redisCommand(["GET", key]);
    return typeof raw === "string" ? (JSON.parse(raw) as CachedMedia) : null;
  } catch (err) {
    console.error("[guesty media] cache read failed", err);
    return null;
  }
}

async function writeRedis(value: CachedMedia): Promise<void> {
  if (!redisConfig()) return;
  const json = JSON.stringify(value);
  await Promise.all([
    redisCommand(["SET", CACHE_KEY, json, "EX", CACHE_TTL_SEC]),
    redisCommand(["SET", LAST_GOOD_KEY, json]),
  ]).catch((err) => console.error("[guesty media] cache write failed", err));
}

type Snapshot = {
  listings: (GuestyRawListing & {
    spaces?: GuestyRawSpace[];
    roomPhotos?: GuestyRawRoomPhoto[];
  })[];
};

async function loadSnapshot(): Promise<Snapshot> {
  return (await import("@/data/guesty/mediaSnapshot.json")).default as unknown as Snapshot;
}

async function readSnapshot(): Promise<MediaById> {
  const snapshot = await loadSnapshot();
  const byId: MediaById = {};
  for (const raw of snapshot.listings) byId[raw._id] = normalizeGuestyListing(raw);
  return byId;
}

async function loadAll(): Promise<MediaById> {
  if (process.env.VERCEL && !redisConfig()) {
    // Without a shared token cache every build worker and serverless instance
    // would request its own Guesty token (limit: 5 per day). Stay offline.
    console.warn("[guesty media] KV_REST_API_URL/TOKEN not set: using the committed snapshot");
    return readSnapshot();
  }
  const cached = await readRedis(CACHE_KEY);
  if (cached) {
    memory = cached;
    return cached.byId;
  }
  try {
    const byId = await fetchFromGuesty();
    memory = { fetchedAt: Date.now(), byId };
    await writeRedis(memory);
    return byId;
  } catch (err) {
    console.error("[guesty media] Guesty unreachable, using fallback", err);
    const lastGood = await readRedis(LAST_GOOD_KEY);
    const byId = lastGood?.byId ?? (await readSnapshot());
    // Retry Guesty after the short memory window rather than on every render.
    memory = { fetchedAt: Date.now(), byId };
    return byId;
  }
}

/** Photos and rooms of every mapped home, keyed by Guesty listing id. */
export async function getAllGuestyMedia(): Promise<MediaById> {
  if (memory && Date.now() - memory.fetchedAt < MEMORY_TTL_MS) return memory.byId;
  if (!inflight) {
    inflight = loadAll().finally(() => {
      inflight = null;
    });
  }
  return inflight;
}

// ---------------------------------------------------------------------------
// Rooms ("spaces": names like "Master Bedroom 1" and their beds) and the
// photos assigned to each room in Guesty's bedroom layout
// ---------------------------------------------------------------------------
// Two Guesty requests per listing, so they are cached per listing for longer
// than photos (rooms rarely change; the webhook clears them at once) and
// fetched only for the page being rendered.

const SPACES_KEY = (id: string) => `guesty:rooms:v2:${id}`;
const SPACES_LAST_GOOD_KEY = (id: string) => `guesty:rooms:v2:last-good:${id}`;
const SPACES_TTL_SEC = 6 * 60 * 60;
const SPACES_MEMORY_TTL_MS = 15 * 60 * 1000;
/** At most 4 spaces requests a second per instance: Guesty allows 15/s, 120/min. */
const SPACES_MIN_GAP_MS = 250;

/** A listing's rooms and the photos Guesty assigns to them. */
export type GuestyRooms = { spaces: GuestyRawSpace[]; roomPhotos: GuestyRawRoomPhoto[] };
type CachedSpaces = { fetchedAt: number } & GuestyRooms;
const spacesMemory = new Map<string, CachedSpaces>();
const spacesInflight = new Map<string, Promise<GuestyRooms | null>>();
let spacesQueue: Promise<unknown> = Promise.resolve();

type RawSpacesResponse = {
  spaces?: (GuestyRawSpace & { other?: Record<string, number> })[];
};

function throttled<T>(task: () => Promise<T>): Promise<T> {
  const run = spacesQueue.then(task);
  spacesQueue = run
    .catch(() => null)
    .then(() => new Promise((resolve) => setTimeout(resolve, SPACES_MIN_GAP_MS)));
  return run;
}

type RawRoomPhotosResponse = { roomPhotos?: GuestyRawRoomPhoto[] };

async function fetchSpaces(guestyId: string): Promise<GuestyRooms> {
  const json = await throttled(() =>
    guestyFetch<RawSpacesResponse>(`/properties/spaces/unit-type/${guestyId}`)
  );
  const photos = await throttled(() =>
    guestyFetch<RawRoomPhotosResponse>(`/properties-api/room-photos/property/${guestyId}`)
  );
  const roomPhotos = (photos.roomPhotos ?? [])
    .filter((p) => p.spaceId && (p.photoId || p.photoUrl))
    .map((p) => ({ spaceId: p.spaceId, photoId: p.photoId, photoUrl: p.photoUrl }));
  const spaces = (json.spaces ?? []).map((space) => ({
    _id: space._id,
    name: space.name,
    type: space.type,
    roomNumber: space.roomNumber,
    beds: Object.fromEntries(
      Object.entries({ ...(space.beds ?? {}), ...(space.other ?? {}) }).filter(
        ([, n]) => typeof n === "number" && n > 0
      )
    ),
  }));
  return { spaces, roomPhotos };
}

async function readRedisSpaces(key: string): Promise<GuestyRooms | null> {
  if (!redisConfig()) return null;
  try {
    const raw = await redisCommand(["GET", key]);
    if (typeof raw !== "string") return null;
    const cached = JSON.parse(raw) as CachedSpaces;
    return { spaces: cached.spaces ?? [], roomPhotos: cached.roomPhotos ?? [] };
  } catch (err) {
    console.error("[guesty spaces] cache read failed", err);
    return null;
  }
}

async function snapshotSpaces(guestyId: string): Promise<GuestyRooms | null> {
  const listing = (await loadSnapshot()).listings.find((l) => l._id === guestyId);
  return listing?.spaces
    ? { spaces: listing.spaces, roomPhotos: listing.roomPhotos ?? [] }
    : null;
}

async function loadSpaces(guestyId: string): Promise<GuestyRooms | null> {
  const cached = await readRedisSpaces(SPACES_KEY(guestyId));
  if (cached) return cached;
  const offline =
    (process.env.VERCEL && !redisConfig()) ||
    // A build renders every page at once: use the last good copy, and let ISR
    // fetch Guesty afterwards one page at a time.
    process.env.NEXT_PHASE === "phase-production-build";
  if (!offline) {
    try {
      const rooms = await fetchSpaces(guestyId);
      if (redisConfig()) {
        const json = JSON.stringify({ fetchedAt: Date.now(), ...rooms });
        await Promise.all([
          redisCommand(["SET", SPACES_KEY(guestyId), json, "EX", SPACES_TTL_SEC]),
          redisCommand(["SET", SPACES_LAST_GOOD_KEY(guestyId), json]),
        ]).catch((err) => console.error("[guesty spaces] cache write failed", err));
      }
      return rooms;
    } catch (err) {
      console.error("[guesty spaces] Guesty unreachable, using fallback", guestyId, err);
    }
  }
  return (await readRedisSpaces(SPACES_LAST_GOOD_KEY(guestyId))) ?? snapshotSpaces(guestyId);
}

/** Guesty rooms of one listing (null if unknown: the page falls back to listingRooms). */
export async function getGuestySpaces(guestyId: string): Promise<GuestyRooms | null> {
  const memo = spacesMemory.get(guestyId);
  if (memo && Date.now() - memo.fetchedAt < SPACES_MEMORY_TTL_MS) {
    return { spaces: memo.spaces, roomPhotos: memo.roomPhotos };
  }
  let pending = spacesInflight.get(guestyId);
  if (!pending) {
    pending = loadSpaces(guestyId)
      .catch((err) => {
        console.error("[guesty spaces] lookup failed", guestyId, err);
        return null;
      })
      .then((rooms) => {
        if (rooms) spacesMemory.set(guestyId, { fetchedAt: Date.now(), ...rooms });
        return rooms;
      })
      .finally(() => spacesInflight.delete(guestyId));
    spacesInflight.set(guestyId, pending);
  }
  return pending;
}

/**
 * Guesty photos, rooms and "Where you'll sleep" cards for a website page, or
 * null if it has no Guesty listing.
 */
export async function getGuestyMediaForPath(
  path: string
): Promise<GuestyListingMedia | null> {
  const ref = guestyListingForPath(path);
  if (!ref) return null;
  try {
    const media = (await getAllGuestyMedia())[ref.guestyId];
    if (!media?.photos.length) return null;
    const rooms = await getGuestySpaces(ref.guestyId);
    return {
      ...media,
      sleeping: buildSleepingRooms(media, rooms?.spaces, rooms?.roomPhotos),
      layout: buildLayoutSpaces(media, rooms?.spaces, rooms?.roomPhotos),
    };
  } catch (err) {
    console.error("[guesty media] lookup failed", path, err);
    return null;
  }
}


function listingPathPrefersWebsiteCopy(path: string): boolean {
  return (
    path === `/listings/${blueberry306Meta.slug}` &&
    Boolean(blueberry306Meta.preferWebsiteCopy)
  );
}

/** Cover photo and counts for every property card, keyed by website path. */
export async function getGuestyCardInfo(): Promise<GuestyCardMap> {
  let byId: MediaById;
  try {
    byId = await getAllGuestyMedia();
  } catch (err) {
    console.error("[guesty media] card info failed", err);
    return {};
  }
  const out: GuestyCardMap = {};
  for (const ref of GUESTY_LISTINGS) {
    if (ref.calendarOnly) continue;
    const media = byId[ref.guestyId];
    const cover = media?.photos[0]?.url;
    if (!media || !cover) continue;
    const info: GuestyCardInfo = { cover };
    // Airbnb/website copy wins for homes marked preferWebsiteCopy. Keep Guesty photos.
    if (!listingPathPrefersWebsiteCopy(ref.path)) {
      if (media.accommodates !== undefined) info.guests = media.accommodates;
      if (media.bedrooms !== undefined) info.bedrooms = media.bedrooms;
      if (media.beds !== undefined) info.beds = media.beds;
      if (media.bathrooms !== undefined) info.bathrooms = media.bathrooms;
      if (media.title) info.title = media.title;
      const summary = media.description?.summary?.replace(/\s+/g, " ").trim();
      if (summary) info.description = summary;
    }
    out[ref.path] = info;
  }
  return out;
}

/**
 * Drop the cached copy so the next render reads Guesty again (webhook).
 * Rooms are cleared for the given listings (default: every mapped home).
 */
export async function invalidateGuestyMedia(guestyIds?: string[]): Promise<void> {
  memory = null;
  const ids = guestyIds ?? GUESTY_LISTINGS.map((l) => l.guestyId);
  ids.forEach((id) => spacesMemory.delete(id));
  if (redisConfig()) {
    await redisCommand(["DEL", CACHE_KEY, ...ids.map(SPACES_KEY)]).catch((err) =>
      console.error("[guesty media] cache clear failed", err)
    );
  }
}
