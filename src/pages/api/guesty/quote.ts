import { sweepExpiredHolds } from "@/lib/guesty/holds";
import type { NextApiRequest, NextApiResponse } from "next";
import { createQuote } from "@/lib/guesty/booking";
import { guestyListingForPath } from "@/data/guestyListingMap";
import { sendError, StayBody } from "@/lib/guesty/api";
import { BOOKINGS_EMAIL, cardFee, cardFeePercent, cardPaymentsEnabled } from "@/lib/payments";


/** POST /api/guesty/quote { path, checkIn, checkOut, guests } -> price breakdown */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await sweepExpiredHolds();
  if (req.method !== "POST") return res.status(405).end();
  try {
    const { path, checkIn, checkOut, guests } = StayBody.parse(req.body);
    const listing = guestyListingForPath(path);
    if (!listing) return res.status(404).json({ error: "This property can't be booked online" });
    const quote = await createQuote(listing.guestyId, checkIn, checkOut, guests);
    // quoteId/ratePlanId stay server-side; booking re-quotes to get a fresh price.
    return res.status(200).json({
      currency: quote.currency,
      lines: quote.lines,
      total: quote.total,
      cancellationPolicy: quote.cancellationPolicy,
      // Display only: /checkout recomputes the fee from a fresh quote.
      payment: {
        card: cardPaymentsEnabled(),
        cardFeePercent: cardFeePercent(),
        cardFee: cardFee(quote.total),
        wireEmail: BOOKINGS_EMAIL,
      },
    });
  } catch (err) {
    return sendError(res, err);
  }
}
