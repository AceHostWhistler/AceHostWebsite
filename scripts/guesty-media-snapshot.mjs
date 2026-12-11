#!/usr/bin/env node
/**
 * Refresh src/data/guesty/mediaSnapshot.json: the photos and bed layout of
 * every Guesty listing in src/data/guestyListingMap.ts.
 *
 * The website reads Guesty live (ISR + webhook). This snapshot is only the
 * last-resort fallback used when Guesty and the shared cache are both
 * unreachable, so pages never render without photos. Refresh it now and then:
 *
 *   node scripts/guesty-media-snapshot.mjs
 *
 * Never requests a new OAuth token (Guesty allows 5 per day): it reuses the
 * cached token from .guesty-token.json or Upstash (KV_REST_API_URL/TOKEN).
 * Run the site (or any Guesty API route) once first if neither has one.
 */
import { promises as fs } from "fs";
import path from "path";

const root = process.cwd();
const mapFile = path.join(root, "src/data/guestyListingMap.ts");
const outFile = path.join(root, "src/data/guesty/mediaSnapshot.json");
const FIELDS = "_id pictures listingRooms bedrooms beds bathrooms accommodates";

async function loadEnvLocal() {
  try {
    const text = await fs.readFile(path.join(root, ".env.local"), "utf8");
    for (const line of text.split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    /* optional */
  }
}

async function cachedToken() {
  try {
    const t = JSON.parse(await fs.readFile(path.join(root, ".guesty-token.json"), "utf8"));
    if (t.expiresAt > Date.now() + 60_000) return t.accessToken;
  } catch {
    /* fall through */
  }
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(["GET", "guesty:open-api:token"]),
    });
    const { result } = await res.json();
    if (typeof result === "string") {
      const t = JSON.parse(result);
      if (t.expiresAt > Date.now() + 60_000) return t.accessToken;
    }
  }
  throw new Error("No cached Guesty token. Load any live-booking page locally first, then retry.");
}

await loadEnvLocal();
const ids = [...(await fs.readFile(mapFile, "utf8")).matchAll(/guestyId: "([a-f0-9]+)"/g)].map(
  (m) => m[1]
);
const url = new URL("https://open-api.guesty.com/v1/listings");
url.searchParams.set("ids", ids.join(","));
url.searchParams.set("fields", FIELDS);
url.searchParams.set("limit", "100");
const res = await fetch(url, {
  headers: { Accept: "application/json", Authorization: `Bearer ${await cachedToken()}` },
});
if (!res.ok) throw new Error(`Guesty listings request failed: ${res.status}`);
const { results } = await res.json();

const listings = results.map((l) => ({
  _id: l._id,
  pictures: (l.pictures ?? []).map((p) => ({
    original: p.original,
    ...(p.caption?.trim() ? { caption: p.caption.trim() } : {}),
  })),
  listingRooms: (l.listingRooms ?? []).map((r) => ({
    roomNumber: r.roomNumber,
    beds: (r.beds ?? []).map((b) => ({ type: b.type, quantity: b.quantity })),
  })),
  bedrooms: l.bedrooms,
  beds: l.beds,
  bathrooms: l.bathrooms,
  accommodates: l.accommodates,
}));

await fs.mkdir(path.dirname(outFile), { recursive: true });
await fs.writeFile(
  outFile,
  JSON.stringify({ fetchedAt: new Date().toISOString(), listings }, null, 1) + "\n"
);
const missing = ids.filter((id) => !listings.some((l) => l._id === id));
console.log(
  `Saved ${listings.length} listings, ${listings.reduce((n, l) => n + l.pictures.length, 0)} photos.` +
    (missing.length ? ` Missing in Guesty: ${missing.join(", ")}` : "")
);
