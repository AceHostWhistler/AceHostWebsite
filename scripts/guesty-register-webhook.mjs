#!/usr/bin/env node
/**
 * One-time setup: ask Guesty to call the website whenever a listing changes,
 * so new photos, photo order, cover and bed layout show up within a minute.
 *
 *   node scripts/guesty-register-webhook.mjs            # register (or show existing)
 *   node scripts/guesty-register-webhook.mjs --secret   # also print the signing secret
 *
 * Then add the printed secret to Vercel as GUESTY_WEBHOOK_SECRET (Production)
 * and redeploy. Without the webhook, pages still refresh from Guesty every
 * 15 minutes.
 *
 * Reuses the cached Guesty token (.guesty-token.json or Upstash); it never
 * requests a new one (Guesty allows 5 per day).
 */
import { promises as fs } from "fs";
import path from "path";

const WEBHOOK_URL = "https://www.acehost.ca/api/guesty/webhook";
const EVENTS = ["listing.updated", "listing.new", "listing.removed"];
const API = "https://open-api.guesty.com/v1";
const root = process.cwd();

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
  throw new Error("No cached Guesty token. Load any live-booking page first, then retry.");
}

async function guesty(token, method, pathname, body) {
  const res = await fetch(API + pathname, {
    method,
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Guesty ${method} ${pathname} failed (${res.status}): ${text}`);
  return text ? JSON.parse(text) : null;
}

await loadEnvLocal();
const token = await cachedToken();

const existing = await guesty(token, "GET", "/webhooks");
const list = Array.isArray(existing) ? existing : existing?.results ?? existing?.data ?? [];
const found = list.find((w) => w.url === WEBHOOK_URL);
if (found) {
  console.log(`Webhook already registered (${found._id}) for: ${(found.events ?? []).join(", ")}`);
} else {
  const created = await guesty(token, "POST", "/webhooks", { url: WEBHOOK_URL, events: EVENTS });
  console.log(`Registered webhook ${created?._id} -> ${WEBHOOK_URL} (${EVENTS.join(", ")})`);
}

if (process.argv.includes("--secret")) {
  const secret = await guesty(token, "GET", "/webhooks-v2/secret");
  console.log("\nSet this in Vercel as GUESTY_WEBHOOK_SECRET:");
  console.log(typeof secret === "string" ? secret : secret?.secret ?? JSON.stringify(secret));
} else {
  console.log("\nRun again with --secret to print the signing secret for GUESTY_WEBHOOK_SECRET.");
}
