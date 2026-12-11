import type { NextApiRequest, NextApiResponse } from "next";
import { DISPLAY_CURRENCIES } from "@/components/booking/currency";

type Rates = { base: "CAD"; date: string; rates: Record<string, number> };
let memo: { at: number; data: Rates } | null = null;
const TTL = 6 * 60 * 60_000;
const SYMBOLS = DISPLAY_CURRENCIES.map((c) => c.code).filter((c) => c !== "CAD");

async function fetchRates(): Promise<Rates> {
  // European Central Bank reference rates (free, no key), with a fallback source.
  try {
    const r = await fetch(`https://api.frankfurter.dev/v1/latest?base=CAD&symbols=${SYMBOLS.join(",")}`);
    if (r.ok) {
      const j = await r.json();
      if (j?.rates?.USD) return { base: "CAD", date: j.date, rates: j.rates };
    }
  } catch {}
  const r = await fetch("https://open.er-api.com/v6/latest/CAD");
  const j = await r.json();
  if (j?.result !== "success") throw new Error("No exchange rates");
  const rates = Object.fromEntries(SYMBOLS.map((c) => [c, j.rates[c]]).filter(([, v]) => typeof v === "number"));
  return { base: "CAD", date: new Date(j.time_last_update_unix * 1000).toISOString().slice(0, 10), rates };
}

/** GET /api/fx: display-only exchange rates from CAD. Payments are always in CAD. */
export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  try {
    const stale = !memo || Date.now() - memo.at > TTL || SYMBOLS.some((c) => typeof memo!.data.rates[c] !== "number");
    const current = stale || !memo ? (memo = { at: Date.now(), data: await fetchRates() }) : memo;
    res.setHeader("Cache-Control", "public, s-maxage=21600, stale-while-revalidate=86400");
    res.status(200).json(current.data);
  } catch {
    if (memo) return res.status(200).json(memo.data);
    res.status(503).json({ error: "Exchange rates unavailable" });
  }
}
