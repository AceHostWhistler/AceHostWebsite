/**
 * Rows for /post/whistler-vacation-rentals-compared. Sizes, pets and prices
 * come from the property catalog; only the facts the catalog doesn't hold in a
 * comparable form (lift access, hot tub, parking) are written here, taken from
 * each listing's own write-up. Server-only: loaded in getStaticProps.
 */
import { getAllCatalogProperties } from "@/data/properties/catalog";
import { getPropertyListingPath } from "@/data/properties/listingPath";

export type ComparedHome = {
  name: string;
  href: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  lifts: string;
  hotTub: string;
  parking: string;
  pets: string;
  /** Lowest to highest non-holiday rate printed on the listing. */
  rate: string;
  /** Lowest Christmas and New Year rate printed on the listing. */
  christmas: string;
};

export type ComparedArea = {
  id: string;
  title: string;
  intro: string;
  homes: ComparedHome[];
};

type Row = [id: string, name: string, lifts: string, hotTub: string, parking: string];

const AREAS: { id: string; title: string; intro: string; rows: Row[] }[] = [
  {
    id: "kadenwood",
    title: "Kadenwood chalets",
    intro:
      "Six private estates above Creekside on Whistler Mountain. All are ski-in/ski-out and include the private Kadenwood gondola. The main Village is about 10 minutes away by car.",
    rows: [
      ["chalet-la-forja", "Chalet La Forja", "Ski-in/ski-out", "Private, plus heated pool", "Garage"],
      ["two-cedars", "Two Cedars", "Ski-in/ski-out", "Private, indoor and outdoor", "Ask us (garage not included)"],
      ["panoramic-estate", "Panoramic Estate", "Ski-in/ski-out", "Private", "6 to 10 vehicles"],
      ["timbervue-luxury-ski-in-ski-out-kadenwood", "TimberVue", "Ski-in/ski-out", "Private", "2 in garage, plus driveway"],
      ["luxury-ski-in-ski-out-7-bedroom-kadenwood", "The Mountaintop", "Ski-in/ski-out", "Private", "Garage and driveway"],
      ["slopeside-villa", "Slope Side Chalet", "Ski-in/ski-out", "Private", "Garage and driveway"],
    ],
  },
  {
    id: "blackcomb",
    title: "Upper Village and Blackcomb Benchlands",
    intro:
      "On or beside Blackcomb Mountain, close to the Blackcomb Gondola and the Fairmont. The main Village is roughly a 10 to 15 minute walk from most of these homes.",
    rows: [
      ["pinnacle-ridge-23", "Pinnacle Ridge 23", "Ski trail about 2 min walk", "Private", "Free in complex"],
      ["woodrun-2-bed", "Woodrun Lodge Penthouse", "Ski-in/ski-out", "Shared, plus pool", "2 underground"],
      ["whispering-pines", "The Aspens", "Ski-in/ski-out", "Shared, plus pool", "About $26 per day"],
      ["luxury-3-bed-stunning-views", "Marquise Penthouse", "Ski trail 1 to 2 min walk", "Shared, plus pool", "Free underground"],
      ["snowberry-ski-in-blackcomb-benchlands", "Snowberry", "Free shuttle at the door; ski-in when snow allows", "No", "Underground"],
      ["marquise-2-bed", "Marquise 216", "Ski-in/ski-out", "Shared, plus pool", "Included"],
      ["ski-in-ski-out-walk-to-lifts-2-bed", "Le Chamois", "2 min walk to Blackcomb Gondola", "Shared, plus pool", "1 underground"],
    ],
  },
  {
    id: "village",
    title: "Whistler Village",
    intro:
      "The easiest base for a first visit. Walk to restaurants, shops, groceries and the gondolas without a car.",
    rows: [
      ["ravens-nest", "Raven's Nest", "Ski run about 100 m away, with stairs", "Private", "Garage"],
      ["alpine-escape-ski-in-out-whistler-village", "The Gables", "Slopes 150 to 200 m; gondolas under 5 min walk", "No", "Underground"],
      ["rare-3-bedroom-whistler-village", "Granite Court", "7 to 10 min walk to gondolas", "Private", "2 stalls"],
      ["valhalla-unit-33-village", "Valhalla", "About 12 min walk, or free shuttle", "Private", "Free underground"],
      ["whistler-village-penthouse-3-bdr", "Tyndall 303 Penthouse", "8 to 10 min walk to slopes", "Shared, plus pool", "1 underground"],
      ["whistler-village-views-luxury-2-5-bedroom", "Tyndall 215", "Easy walk, or free shuttle", "Shared, plus pool", "1 underground"],
      ["whistler-village-penthouse", "Hearthstone Penthouse", "Walk to gondolas", "Private", "Included"],
      ["northlands-walk-to-village-slopes-luxury-4-bed", "Symphony", "12 to 15 min walk to gondolas", "Shared", "Underground"],
      ["eagle-lodge-main-village-condo", "Eagle Lodge", "About 7 min walk to gondolas", "Shared", "1 underground"],
    ],
  },
  {
    id: "blueberry",
    title: "Blueberry Hill and Nicklaus North",
    intro:
      "Quiet residential areas, away from the Village crowds. You'll drive, bus or taxi to the lifts, so a car helps.",
    rows: [
      ["falcon-blueberry-drive", "Falcon", "3 to 4 min drive", "Private", "4 to 5 vehicles"],
      ["heron-views-whistler", "Heron Views", "3 to 4 min drive", "Private, 14-person", "3 vehicles"],
      ["luxury-6-bedroom-blueberry", "Blueberry 4-Bedroom", "3 to 4 min drive", "No", "2 in garage"],
      ["greyhawk-2-bedroom-whistler-village", "Greyhawk", "Short drive; bus stop outside", "Shared", "1 stall"],
      ["cozy-lakefront-whistler-condo", "Nicklaus North Lakefront Condo", "5 to 7 min drive", "No", "Free underground"],
    ],
  },
  {
    id: "creekside",
    title: "Creekside and Taluswood",
    intro:
      "Whistler Mountain's original base. It's calmer than the Village, with its own gondola, groceries and restaurants.",
    rows: [
      ["bluffs-unit-8", "Bluffs 8 Penthouse", "Ski access 2 to 3 min walk", "Shared", "2 underground"],
      ["bluffs-unit-4", "Bluffs 4", "Ski-in/ski-out", "Shared", "2 underground"],
      ["luxe-5-bed-scandinave-retreat", "Scandinave Retreat", "8 min walk to Creekside Gondola", "No", "2 stalls"],
    ],
  },
];

/** Every dollar amount in a price label, e.g. "$1200-2600" -> [1200, 2600]. */
function amounts(...labels: (string | undefined)[]): number[] {
  return labels.flatMap((label) => {
    if (!label?.includes("$")) return [];
    return [...label.matchAll(/(\d{1,3}(?:,\d{3})+|\d{3,6})/g)].map((m) =>
      Number(m[1]!.replace(/,/g, ""))
    );
  });
}

const dollars = (n: number) => `$${n.toLocaleString("en-CA")}`;

export function comparedAreas(): ComparedArea[] {
  const catalog = new Map(getAllCatalogProperties().map((p) => [p.id, p]));

  return AREAS.map(({ rows, ...area }) => ({
    ...area,
    homes: rows.map(([id, name, lifts, hotTub, parking]) => {
      const home = catalog.get(id);
      if (!home) throw new Error(`Comparison post: no catalog home "${id}"`);
      const regular = amounts(home.priceRange, home.winterPrice);
      const holiday = amounts(home.holidayPrice);
      const openEnded = /\+/.test(`${home.priceRange ?? ""}${home.winterPrice ?? ""}`);
      return {
        name,
        href: getPropertyListingPath(home),
        bedrooms: home.bedrooms ?? 0,
        bathrooms: home.bathrooms ?? 0,
        guests: Number(home.guests),
        lifts,
        hotTub,
        parking,
        pets: home.isPetFriendly ? "On request" : "No",
        rate: `${dollars(Math.min(...regular))}–${dollars(Math.max(...regular))}${openEnded ? "+" : ""}`,
        christmas: holiday.length ? dollars(Math.min(...holiday)) : "See calendar",
      };
    }),
  }));
}
