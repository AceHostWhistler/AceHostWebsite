/**
 * Guesty webhook: when a listing changes in Guesty (photos, order, cover,
 * rooms), refresh the cached Guesty data and re-render that home's page and
 * the property cards right away instead of waiting for ISR.
 *
 * Setup (once): register https://<site>/api/guesty/webhook in Guesty for the
 * events listing.updated, listing.new and listing.removed, and put its signing
 * secret (GET /v1/webhooks-v2/secret, "whsec_...") in GUESTY_WEBHOOK_SECRET.
 * Requests are signed by Svix; unsigned or stale requests are rejected.
 */
import { createHmac, timingSafeEqual } from "crypto";
import type { NextApiRequest, NextApiResponse } from "next";
import { GUESTY_LISTINGS, guestyListingById } from "@/data/guestyListingMap";
import { getAllGuestyMedia, invalidateGuestyMedia } from "@/lib/guesty/listingMedia";

export const config = { api: { bodyParser: false } };

const TOLERANCE_SEC = 5 * 60;
const CARD_PAGES = ["/", "/properties"];
const EXTRA_LOCALES = ["fr", "it"];

async function readRawBody(req: NextApiRequest): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function header(req: NextApiRequest, ...names: string[]): string | undefined {
  for (const name of names) {
    const value = req.headers[name];
    if (typeof value === "string" && value) return value;
  }
  return undefined;
}

/** Svix / Standard Webhooks signature check. */
function verifySignature(req: NextApiRequest, rawBody: string, secret: string): boolean {
  const id = header(req, "svix-id", "webhook-id");
  const timestamp = header(req, "svix-timestamp", "webhook-timestamp");
  const signatures = header(req, "svix-signature", "webhook-signature");
  if (!id || !timestamp || !signatures) return false;
  const sentAt = Number(timestamp);
  if (!Number.isFinite(sentAt) || Math.abs(Date.now() / 1000 - sentAt) > TOLERANCE_SEC) {
    return false;
  }
  const key = Buffer.from(secret.startsWith("whsec_") ? secret.slice(6) : secret, "base64");
  const expected = createHmac("sha256", key)
    .update(`${id}.${timestamp}.${rawBody}`)
    .digest();
  return signatures.split(" ").some((part) => {
    const [version, signature] = part.split(",");
    if (version !== "v1" || !signature) return false;
    const given = Buffer.from(signature, "base64");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

type ListingEvent = {
  event?: string;
  listing?: { _id?: string; id?: string };
  listingId?: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const secret = process.env.GUESTY_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[guesty webhook] GUESTY_WEBHOOK_SECRET is not set");
    return res.status(503).json({ error: "Webhook not configured" });
  }

  const rawBody = await readRawBody(req);
  if (!verifySignature(req, rawBody, secret)) {
    return res.status(401).json({ error: "Invalid signature" });
  }

  let payload: ListingEvent;
  try {
    payload = JSON.parse(rawBody) as ListingEvent;
  } catch {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  if (!payload.event?.startsWith("listing.")) {
    return res.status(200).json({ ok: true, ignored: payload.event ?? "unknown" });
  }

  const listingId = payload.listing?._id ?? payload.listing?.id ?? payload.listingId;
  const ref = listingId ? guestyListingById(listingId) : undefined;
  if (listingId && !ref) {
    // A Guesty listing with no page on the website.
    return res.status(200).json({ ok: true, ignored: "unmapped listing" });
  }

  // Fetch fresh photos once, so the pages below all read the new cache
  // (each page re-reads its own rooms from Guesty as it re-renders).
  await invalidateGuestyMedia(ref ? [ref.guestyId] : undefined);
  await getAllGuestyMedia();

  const pages = ref ? [ref.path] : GUESTY_LISTINGS.map((l) => l.path);
  const paths = [...pages, ...CARD_PAGES];
  // Other locales only for a single home: keeps a full refresh within Guesty's 15 s.
  const localized = (ref ? paths : []).flatMap((p) =>
    EXTRA_LOCALES.map((locale) => `/${locale}${p === "/" ? "" : p}`)
  );
  const results = await Promise.allSettled(
    [...paths, ...localized].map((p) => res.revalidate(p).then(() => p))
  );
  const revalidated = results.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
  const failed = results.length - revalidated.length;
  if (failed) console.warn(`[guesty webhook] ${failed} page(s) not revalidated`);

  return res.status(200).json({ ok: true, revalidated });
}
