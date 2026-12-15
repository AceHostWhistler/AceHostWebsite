import { sweepExpiredHolds } from "@/lib/guesty/holds";
import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import { getDisplayCalendar } from "@/lib/guesty/booking";
import { guestyListingForPath } from "@/data/guestyListingMap";
import { sendError } from "@/lib/guesty/api";
import { getWebsiteDirectCalendar, websiteDirectForPath } from "@/lib/websiteDirect/booking";

const Query = z.object({
  path: z.string().startsWith("/"),
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

/** GET /api/guesty/calendar?path=/listings/slug&from=YYYY-MM-DD&to=YYYY-MM-DD */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await sweepExpiredHolds();
  if (req.method !== "GET") return res.status(405).end();
  try {
    const { path, from, to } = Query.parse(req.query);
    const span = (Date.parse(to) - Date.parse(from)) / 86400000;
    if (span < 0 || span > 400) return res.status(400).json({ error: "Invalid date range" });
    const direct = websiteDirectForPath(path);
    if (direct) {
      const days = await getWebsiteDirectCalendar(direct, from, to);
      res.setHeader("Cache-Control", "private, no-store");
      return res.status(200).json({ days });
    }
    const listing = guestyListingForPath(path);
    if (!listing) return res.status(404).json({ error: "No live calendar for this property" });
    const { days, live } = await getDisplayCalendar(listing.guestyId, from, to);
    res.setHeader(
      "Cache-Control",
      live ? "public, s-maxage=60, stale-while-revalidate=300" : "public, s-maxage=30"
    );
    return res.status(200).json({ days, live });
  } catch (err) {
    return sendError(res, err);
  }
}
