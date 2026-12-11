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
import { guestyFetch, redisCommand, redisConfig } from "./client";
import type { GuestyCardInfo, GuestyCardMap } from "./cards";
import {
  GUESTY_LISTING_FIELDS,
  normalizeGuestyListing,
  type GuestyListingMedia,
  type GuestyRawListing,
} from "./media";

/** ISR period for pages showing Guesty photos (the webhook is instant). */
export const GUESTY_MEDIA_REVALIDATE_SEC = 900;

const CACHE_KEY = "guesty:media:v1";
const LAST_GOOD_KEY = "guesty:media:v1:last-good";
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

async function readSnapshot(): Promise<MediaById> {
  const snapshot = (await import("@/data/guesty/mediaSnapshot.json")).default as {
    listings: GuestyRawListing[];
  };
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

/** Guesty photos and rooms for a website page, or null if it has no Guesty listing. */
export async function getGuestyMediaForPath(
  path: string
): Promise<GuestyListingMedia | null> {
  const ref = guestyListingForPath(path);
  if (!ref) return null;
  try {
    const media = (await getAllGuestyMedia())[ref.guestyId];
    return media?.photos.length ? media : null;
  } catch (err) {
    console.error("[guesty media] lookup failed", path, err);
    return null;
  }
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
    const media = byId[ref.guestyId];
    const cover = media?.photos[0]?.url;
    if (!media || !cover) continue;
    const info: GuestyCardInfo = { cover };
    if (media.accommodates !== undefined) info.guests = media.accommodates;
    if (media.bedrooms !== undefined) info.bedrooms = media.bedrooms;
    if (media.beds !== undefined) info.beds = media.beds;
    if (media.bathrooms !== undefined) info.bathrooms = media.bathrooms;
    out[ref.path] = info;
  }
  return out;
}

/** Drop the cached copy so the next render reads Guesty again (webhook). */
export async function invalidateGuestyMedia(): Promise<void> {
  memory = null;
  if (redisConfig()) {
    await redisCommand(["DEL", CACHE_KEY]).catch((err) =>
      console.error("[guesty media] cache clear failed", err)
    );
  }
}
