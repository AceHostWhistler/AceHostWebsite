import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import { sendError } from "@/lib/guesty/api";
import { searchWebsiteDirect, websiteDirectForPath } from "@/lib/websiteDirect/booking";
import { searchCatalogFallback } from "@/lib/guesty/searchFallback";

const Query = z.object({
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a check-in date"),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a check-out date"),
  guests: z.coerce.number().int().min(1).max(30).default(2),
});

/** GET /api/guesty/search?checkIn=YYYY-MM-DD&checkOut=YYYY-MM-DD&guests=4 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).end();
  try {
    const { checkIn, checkOut, guests } = Query.parse(req.query);
    const { searchAvailable, validateStay } = await import("@/lib/guesty/booking");
    validateStay(checkIn, checkOut);
    const direct = await searchWebsiteDirect(checkIn, checkOut, guests).catch((err) => {
      console.error("[website-direct search]", err);
      return [];
    });
    let guesty: Awaited<ReturnType<typeof searchAvailable>> = [];
    let live = true;
    try {
      guesty = await searchAvailable(checkIn, checkOut, guests);
    } catch (err) {
      console.error("[guesty search]", err);
      live = false;
      guesty = searchCatalogFallback(checkIn, checkOut, guests);
    }
    const results = [...direct, ...guesty.filter((r) => !websiteDirectForPath(r.path))];
    res.setHeader("Cache-Control", "private, no-store");
    return res.status(200).json({ results, live });
  } catch (err) {
    return sendError(res, err);
  }
}
