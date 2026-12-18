/**
 * Private booking offers: an unlisted page (/offers/<token>) that shows one
 * home and books it with a Guesty coupon applied. Nothing links to these
 * pages and they are noindex, so only people given the URL get the price.
 *
 * The coupon must exist in Guesty (Marketing and sales -> Coupons) and be
 * assigned to the home. Guesty applies it to the quote, so the reservation in
 * Guesty records the discounted price and Stripe charges the same total.
 *
 * TimberVue: the website is about 3% under Airbnb already (Guesty's "Book
 * direct discount" promotion, see websiteCardFees.ts). WILL5 (a Guesty coupon, set to 2%
 * for TimberVue only) takes about 2% more off the fare, which lands about 5% under
 * the same stay on Airbnb.
 */
export type SecretOffer = {
  /** URL token: /offers/<token>. */
  token: string;
  /** Listing page path the offer books. */
  path: string;
  /** Guesty coupon code applied to every quote and booking. */
  couponCode: string;
  /** Short name for team emails and Stripe metadata. */
  name: string;
  /** Headline on the private page. */
  headline: string;
  /** Line shown under the headline. */
  blurb: string;
  /** What the guest sees as the discount line in the price breakdown. */
  discountLabel: string;
};

const OFFERS: SecretOffer[] = [
  {
    token: "timbervue-066c68",
    path: "/listings/timbervue-luxury-ski-in-ski-out-kadenwood",
    couponCode: "WILL5",
    name: "TimberVue private link",
    headline: "Private offer: TimberVue at 5% less than Airbnb",
    blurb:
      "You've been sent a private link. Book TimberVue directly with AceHost here and pay about 5% less than the same stay on Airbnb. The discount is already in the price below.",
    discountLabel: "Private offer discount",
  },
];

export const secretOfferTokens = OFFERS.map((o) => o.token);

export function secretOfferByToken(token: string | undefined | null): SecretOffer | undefined {
  if (!token) return undefined;
  return OFFERS.find((o) => o.token === token);
}

/** The offer, only when it belongs to the home being booked. */
export function secretOfferForPath(token: string | undefined | null, path: string): SecretOffer | undefined {
  const offer = secretOfferByToken(token);
  return offer && offer.path === path ? offer : undefined;
}

/** The Guesty coupon to send with quotes for this offer. */
export function secretOfferCoupon(offer: SecretOffer | undefined): { code: string; label: string } | undefined {
  return offer ? { code: offer.couponCode, label: offer.discountLabel } : undefined;
}

export function secretOfferPagePath(offer: SecretOffer): string {
  return `/offers/${offer.token}`;
}
