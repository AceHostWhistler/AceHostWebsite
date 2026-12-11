#!/usr/bin/env node
/**
 * Prints every Guesty listing (id, nickname, title, guests, bedrooms, active)
 * as JSON, to help maintain src/data/guestyListingMap.ts.
 *
 * Usage: node scripts/guesty-list-listings.mjs
 * Reads GUESTY_CLIENT_ID / GUESTY_CLIENT_SECRET from .env.local and shares the
 * dev token cache (.guesty-token.json) with `next dev`, so it does not burn
 * one of Guesty's 5 daily tokens on every run.
 */
import { readFileSync, writeFileSync } from "fs";
import path from "path";

const root = process.cwd();
for (const file of [".env.local", ".env"]) {
  try {
    for (const line of readFileSync(path.join(root, file), "utf8").split("\n")) {
      const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
    }
  } catch {}
}

const cacheFile = path.join(root, ".guesty-token.json");
async function token() {
  try {
    const t = JSON.parse(readFileSync(cacheFile, "utf8"));
    if (t.expiresAt - 10 * 60 * 1000 > Date.now()) return t.accessToken;
  } catch {}
  const res = await fetch("https://open-api.guesty.com/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope: "open-api",
      client_id: process.env.GUESTY_CLIENT_ID ?? "",
      client_secret: process.env.GUESTY_CLIENT_SECRET ?? "",
    }),
  });
  const j = await res.json();
  if (!res.ok) throw new Error(`token ${res.status}: ${JSON.stringify(j)}`);
  const t = { accessToken: j.access_token, expiresAt: Date.now() + j.expires_in * 1000 };
  writeFileSync(cacheFile, JSON.stringify(t), { mode: 0o600 });
  return t.accessToken;
}

const fields = "_id nickname title accommodates bedrooms active listed address.full";
const res = await fetch(
  `https://open-api.guesty.com/v1/listings?limit=100&fields=${encodeURIComponent(fields)}`,
  { headers: { Authorization: `Bearer ${await token()}`, Accept: "application/json" } }
);
const j = await res.json();
if (!res.ok) throw new Error(`listings ${res.status}: ${JSON.stringify(j)}`);
console.log(
  JSON.stringify(
    j.results.map((r) => ({
      id: r._id,
      nickname: r.nickname,
      title: r.title,
      guests: r.accommodates,
      bedrooms: r.bedrooms,
      active: r.active,
      address: r.address?.full,
    })),
    null,
    1
  )
);
