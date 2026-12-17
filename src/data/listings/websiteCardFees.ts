/**
 * Card processing % folded into website prices for homes priced by Guesty.
 * Set so the website total lands about 3% under the same stay on Airbnb, card
 * fee included (checked against airbnb.ca on 2026-12-17, with the Airbnb
 * markup at 15% and the Direct markup at 0%). Guesty does not link the two
 * markups: if the Airbnb markup changes, change Direct by the same amount or
 * review these numbers.
 *
 * Never go below 0: Guesty would then record more than the guest paid. To go
 * lower, reduce the home's Direct markup in Guesty (as Marquise 216 does).
 *
 * The Nest and Hygge Chalet have fixed website rates and do not use this.
 */
const DEFAULT_PERCENT = 1.5;

const PERCENT_BY_GUESTY_ID: Record<string, number> = {
  "69d7edccb6251600131cbcd4": 0.5, // Chalet La Forja
  "69d7ee68085e450014cad5f8": 0.5, // MountainTop
  "69d7ee02b6251600131cc3cc": 0.5, // Panoramic Estate
  "69d7ede6cfcd4e0014958e94": 0.5, // Slopeside Villa
  "6a0c9c2b1650c200147d137b": 0.5, // TimberVue
  "69d7ee22b73d3b0012fc1a9f": 1, // Cotswold UK
  "69d7edd3cfcd4e00149588df": 0, // Two Cedars
  "6a0366e52c464c0014e66d15": 0, // Bedora Place
  "69d7ee1b693df70013935fe3": 0, // Marquise 216 (lower Direct markup in Guesty)
};

export function guestyHomeCardFeePercent(guestyId: string): number {
  return PERCENT_BY_GUESTY_ID[guestyId] ?? DEFAULT_PERCENT;
}
