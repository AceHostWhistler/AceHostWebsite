/**
 * Website page path -> Guesty listing.
 * Generated from `node scripts/guesty-list-listings.mjs` by matching titles.
 * A page without an entry here has no live Guesty calendar or booking.
 */
export type GuestyListingRef = {
  /** Website page path */
  path: string;
  /** Guesty listing _id */
  guestyId: string;
  /** Guesty internal nickname (for humans) */
  nickname: string;
  /** Date-search only. No property card and no Guesty photo override. */
  calendarOnly?: boolean;
};

export const GUESTY_LISTINGS: GuestyListingRef[] = [
  { path: "/listings/alpine-escape-ski-in-out-whistler-village", guestyId: "6aea4654f9dffe005a3c2256", nickname: "C - Gables # 11" },
  { path: "/listings/bluffs-unit-4-taluswood", guestyId: "6a146b9bc3ef410013c2ed45", nickname: "C - Bluffs # 4" },
  { path: "/listings/bluffs-unit-8-taluswood", guestyId: "6a7769e0a039d20013c16855", nickname: "C - Bluffs # 8" },
  { path: "/listings/chalet-la-forja-kadenwood", guestyId: "69d7edccb6251600131cbcd4", nickname: "K - Chalet La Forja" },
  { path: "/listings/cozy-lakefront-whistler-condo-mountain-view", guestyId: "69d7ecea5213a20013c3a66e", nickname: "C - Nick North # 303" },
  { path: "/listings/eagle-lodge-main-village-condo", guestyId: "6aac1fc59e257500123f79f6", nickname: "C - Eagle Lodge # 238" },
  { path: "/listings/falcon-blueberry-drive", guestyId: "69d7edbfaafb260014c4a3d5", nickname: "M - Falcon Chalet" },
  { path: "/listings/golf-course-views-luxury-4-bed-whistler-village", guestyId: "69d7ee39c00b65001421d9cd", nickname: "M - 8129 MuirfieldCr" },
  { path: "/listings/greyhawk-2-bedroom-whistler-village", guestyId: "6b0b3afd5d111a0013650498", nickname: "C - Greyhawk # 302" },
  { path: "/listings/heron-views-whistler-village", guestyId: "69d7ee0ae517f80014e3b54b", nickname: "M - Heron Views" },
  { path: "/listings/hygge-chalet", guestyId: "6b1d96205681900015036d61", nickname: "M - Hygge Chalet", calendarOnly: true },
  { path: "/listings/luxe-5-bed-scandinave-retreat", guestyId: "69d7ee16e3e492001423db5d", nickname: "C - Sundance # 2" },
  { path: "/listings/luxe-cozy-3-bed-whistler-village", guestyId: "69d7ee105662030013a4a3e4", nickname: "C - Forest Creek # 1" },
  { path: "/listings/luxury-3-bed-stunning-views", guestyId: "69d7ee287f004800149f7b12", nickname: "C - Marquise # 507" },
  { path: "/listings/luxury-6-bedroom-whistler-village-blueberry", guestyId: "69d7ee497a29690013d5d43c", nickname: "BK - Ravencrest #306" },
  { path: "/listings/luxury-ski-in-ski-out-7-bedroom-kadenwood", guestyId: "69d7ee68085e450014cad5f8", nickname: "K - MountainTop" },
  { path: "/listings/marquise-2-bed-ski-in-ski-out", guestyId: "69d7ee1b693df70013935fe3", nickname: "C - Marquise # 216" },
  { path: "/listings/northlands-walk-to-village-slopes-luxury-4-bed", guestyId: "69d7ee574992b800159b89a7", nickname: "C - Symphony # 29" },
  { path: "/listings/panoramic-estate-kadenwood", guestyId: "69d7ee02b6251600131cc3cc", nickname: "K - Panoramic Estate" },
  { path: "/listings/pinnacle-ridge-23", guestyId: "6ac5161c4fabca00137ede5d", nickname: "M - Pinnacle Ridge # 23" },
  { path: "/listings/rare-3-bedroom-whistler-village-walk-to-hill", guestyId: "69d7ee4fcfcd4e0014959f5c", nickname: "C - GraniteCourt#102" },
  { path: "/listings/ravens-nest-ski-in-ski-out-views", guestyId: "6abfdec56dadb30011145d50", nickname: "C - Northern Lights # 25" },
  { path: "/listings/ski-in-ski-out-walk-to-lifts-2-bed", guestyId: "69d7edf41d961d0014d821ba", nickname: "C - Chamois # 306" },
  { path: "/listings/slopeside-villa-kadenwood", guestyId: "69d7ede6cfcd4e0014958e94", nickname: "K - Slopeside Villa" },
  { path: "/listings/snowberry-ski-in-blackcomb-benchlands", guestyId: "6b188316473cd70013f7ffff", nickname: "C - Snowberry # 15" },
  { path: "/listings/squamish-retreat-with-the-best-view", guestyId: "69d7ece2693df70013935013", nickname: "O - Squamish PilotDr" },
  { path: "/listings/the-nest-ski-in-ski-out", guestyId: "69d7eddb5662030013a49fd8", nickname: "M - The Nest" },
  { path: "/listings/timbervue-luxury-ski-in-ski-out-kadenwood", guestyId: "6a0c9c2b1650c200147d137b", nickname: "K - TimberVue" },
  { path: "/listings/two-cedars-kadenwood", guestyId: "69d7edd3cfcd4e00149588df", nickname: "K - Two Cedars" },
  { path: "/listings/valhalla-unit-33-village", guestyId: "6a131eeba6c1a800101babf2", nickname: "C - Valhalla # 33" },
  { path: "/listings/whispering-pines-ski-in-ski-out", guestyId: "69d7edfb7a29690013d5cee8", nickname: "C - Aspens # 164" },
  { path: "/listings/whistler-village-penthouse-3-bdr-walk-to-ski", guestyId: "69d7ee615213a20013c3f31d", nickname: "C - Tyndall # 303" },
  { path: "/listings/whistler-village-penthouse", guestyId: "69d7ee3282c0db00122f99ec", nickname: "C - Hearthstone # 19" },
  { path: "/listings/whistler-village-views-luxury-2-5-bedroom", guestyId: "69d7edc6b6251600131cbaa6", nickname: "C - Tyndall # 215" },
  { path: "/listings/woodrun-2-bed", guestyId: "6ac978f88b7cc6002a6626b6", nickname: "C - Woodrun" },
  { path: "/worldwide-listings/bedora-place", guestyId: "6a0366e52c464c0014e66d15", nickname: "O - Bedora Place" },
  { path: "/worldwide-listings/cotswolds-uk-soho-farm-house", guestyId: "69d7ee22b73d3b0012fc1a9f", nickname: "I - Cotswold UK" },
  { path: "/vancouver-listings/vancouver-house-corner-unit-30th-floor", guestyId: "69d7edec5662030013a4a17c", nickname: "O - YaletownRichards" },
];

const byPath = new Map(GUESTY_LISTINGS.map((l) => [l.path, l]));
const byId = new Map(GUESTY_LISTINGS.map((l) => [l.guestyId, l]));

export const guestyListingForPath = (path: string) => byPath.get(path);
export const guestyListingForSlug = (slug: string) =>
  byPath.get(`/listings/${slug}`);
export const guestyListingById = (id: string) => byId.get(id);

/**
 * Homes that appear in the date search (/book). This is a Whistler site, so
 * only the Whistler collection (/listings/...) is searchable; worldwide and
 * Vancouver homes can still be booked from their own page.
 */
export const inDateSearch = (l: GuestyListingRef) => l.path.startsWith("/listings/");
// Guesty listings with no website page: none
