import { sweepExpiredHolds } from "@/lib/guesty/holds";
import type { NextApiRequest, NextApiResponse } from "next";
import { createQuote, listingTermsDetails } from "@/lib/guesty/booking";
import { guestyListingForPath } from "@/data/guestyListingMap";
import { damageDepositForPath } from "@/data/listings/damageDeposits";
import { guestyHomeCardFeePercent } from "@/data/listings/websiteCardFees";
import { sendError, StayBody } from "@/lib/guesty/api";
import { cardQuote, foldCardFeeIntoQuote } from "@/lib/payments";
import { secretOfferCoupon, secretOfferForPath } from "@/data/listings/secretOffers";
import {
  createWebsiteDirectQuote,
  websiteDirectCardFeePercent,
  websiteDirectForPath,
} from "@/lib/websiteDirect/booking";


/** POST /api/guesty/quote { path, checkIn, checkOut, guests } -> price breakdown */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await sweepExpiredHolds();
  if (req.method !== "POST") return res.status(405).end();
  try {
    const { path, checkIn, checkOut, guests, offer: offerToken } = StayBody.parse(req.body);
    const offer = secretOfferForPath(offerToken, path);
    const direct = websiteDirectForPath(path);
    const listing = guestyListingForPath(path);
    if (!direct && !listing) return res.status(404).json({ error: "This property can't be booked online" });
    const quote = foldCardFeeIntoQuote(
      direct
        ? await createWebsiteDirectQuote(direct, checkIn, checkOut, guests)
        : await createQuote(listing!.guestyId, checkIn, checkOut, guests, secretOfferCoupon(offer)),
      direct ? websiteDirectCardFeePercent(direct) : guestyHomeCardFeePercent(listing!.guestyId)
    );
    // quoteId/ratePlanId stay server-side; booking re-quotes to get a fresh price.
    return res.status(200).json({
      currency: quote.currency,
      lines: quote.lines,
      total: quote.total,
      cancellationPolicy: quote.cancellationPolicy,
      // Display only: /checkout recomputes the split from a fresh quote.
      payment: cardQuote(quote.total, checkIn),
      damageDeposit: damageDepositForPath(path),
      // Filled into the guest's Booking Terms (rental details).
      home: direct
        ? { location: "Whistler, BC, Canada", checkInTime: "16:00", checkOutTime: "10:00", maxGuests: direct.guests }
        : await listingTermsDetails(listing!.guestyId).catch(() => null),
    });
  } catch (err) {
    return sendError(res, err);
  }
}
