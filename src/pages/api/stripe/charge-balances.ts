import type { NextApiRequest, NextApiResponse } from "next";
import { chargeDueBalances } from "@/lib/stripeBalance";

/**
 * Daily job: charge the remaining 51% on split website bookings whose
 * balance date has arrived. Vercel Cron calls this; Stripe then emails
 * the guest if the saved card is declined.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET" && req.method !== "POST") return res.status(405).end();
  if (!isCron(req)) return res.status(401).json({ error: "Unauthorized" });

  try {
    const result = await chargeDueBalances();
    return res.status(200).json({ ok: true, ...result });
  } catch (err) {
    console.error("[stripe] charge-balances", err);
    return res.status(500).json({ error: "Charge job failed" });
  }
}

function isCron(req: NextApiRequest): boolean {
  if (req.headers["x-vercel-cron"] === "1") return true;
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization === `Bearer ${secret}`) return true;
  return false;
}
