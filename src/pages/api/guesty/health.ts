import type { NextApiRequest, NextApiResponse } from "next";
import { guestyFetch } from "@/lib/guesty/client";
import { sharedStore } from "@/lib/guesty/sharedStore";
import { tokenStatus } from "@/lib/guesty/token";
import { emailTeam, esc } from "@/lib/payments";

/**
 * GET /api/guesty/health -> 200 when live Guesty data works, 503 when not.
 * Reading it also renews the access token if that is due, so the daily Vercel
 * cron keeps the token alive even without visitors. If Guesty is down, the
 * team gets an email, at most once every ALERT_EVERY_SEC.
 */
const ALERT_EVERY_SEC = 6 * 60 * 60;
const ALERT_KEY = "guesty:alerted";

let last: { at: number; ok: boolean; body: object } | null = null;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).end();
  res.setHeader("Cache-Control", "private, no-store");
  // At most one Guesty call per 30 s per server, whoever asks.
  if (!last || Date.now() - last.at > 30_000) {
    let ok = true;
    try {
      await guestyFetch("/listings", { query: { limit: 1, fields: "_id" } });
    } catch (err) {
      ok = false;
      console.error("[guesty health]", err);
    }
    const status = await tokenStatus();
    last = { at: Date.now(), ok, body: { ok, ...status } };
    if (!ok) await alertTeam(status);
  }
  return res.status(last.ok ? 200 : 503).json(last.body);
}

async function alertTeam(status: Awaited<ReturnType<typeof tokenStatus>>) {
  if (process.env.VERCEL_ENV !== "production") return;
  try {
    const store = sharedStore();
    // Without a shared store the once-per-period promise cannot be kept.
    if (!store || (await store.get(ALERT_KEY))) return;
    await store.set(ALERT_KEY, Date.now(), ALERT_EVERY_SEC);
    await emailTeam(
      "Website: live Guesty availability is offline",
      `<p>acehost.ca cannot reach Guesty, so live calendars and prices for Guesty homes are offline.
       Nest and Hygge are not affected.</p>
       <p>${
         status.blockedUntil
           ? `Guesty is refusing new access tokens until ${esc(status.blockedUntil)}. The site will reconnect by itself after that.`
           : "The site keeps retrying by itself. If this email comes again, check the Vercel logs."
       }</p>`
    );
  } catch (err) {
    console.error("[guesty health] alert failed", err);
  }
}
