import type { AreaGuideHome } from "@/components/blog/AreaGuide";

const IMG = "https://assets.guesty.com/image/upload/w_1600,q_auto";
const S3 = `${IMG}/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd`;

export const VILLAGE_HERO = `${S3}/69d7ee615213a20013c3f31d/14f643e5-1680-4d-OtSfG`;

/** Condos and townhomes in the heart of Whistler Village. */
export const VILLAGE_CORE_CONDOS: readonly AreaGuideHome[] = [
  {
    name: "Granite Court 102",
    building: "Granite Court · Whistler Village",
    href: "/listings/rare-3-bedroom-whistler-village-walk-to-hill",
    image: `${IMG}/v1794611625/production/69c579abb700542380959599/wfiihetrysberwwde6t9.jpg`,
    imageAlt: "Granite Court 102 living room with fireplace, opening to the dining area and kitchen",
    stats: "3 bedrooms · 4 beds · 3 baths · sleeps 8",
    summary:
      "A two-level Village home with the space of a chalet, oversized wraparound balconies and the only private hot tub in the complex. The lifts are a 7 to 10-minute walk.",
    features: [
      "Private hot tub with Village and mountain views",
      "2 guaranteed underground parking stalls, rare in the Village",
      "2 king beds and a queen, plus a queen sofa bed",
    ],
    rate: "Summer $450–$1,450 per night · Winter $750–$1,600 · Christmas & New Year $2,000–$3,400",
  },
  {
    name: "Hearthstone Lodge Penthouse",
    building: "Hearthstone Lodge · Whistler Village",
    href: "/listings/whistler-village-penthouse",
    image: `${IMG}/v1795033212/production/69c579abb700542380959599/muix3etoplrbrchtbys1.jpg`,
    imageAlt: "Hearthstone penthouse dining table beside the balcony with a private hot tub",
    stats: "2 bedrooms · 2 baths · sleeps 7",
    summary:
      "A two-level alpine penthouse steps from the Whistler and Blackcomb gondolas, with exposed log beams and a wood-burning fireplace. The grocery store and BC Liquor are directly downstairs.",
    features: [
      "Private balcony hot tub",
      "Complimentary parking",
      "Walk to both gondolas, restaurants and après",
    ],
    rate: "$450–$1,700 per night · Winter $700–$1,100+ · Christmas & New Year $1,300–$1,700+",
  },
  {
    name: "Tyndall Lodge Penthouse 303",
    building: "Tyndall Stone Lodge · Whistler Village",
    href: "/listings/whistler-village-penthouse-3-bdr-walk-to-ski",
    image: `${S3}/69d7ee615213a20013c3f31d/c6fd319c-158c-47-bc3Tj`,
    imageAlt: "Tyndall Lodge penthouse living room with high ceilings and balcony access",
    stats: "3 bedrooms · 5 beds · 2 baths · sleeps 8",
    summary:
      "A bright penthouse in the centre of the Village, steps from the Olympic Rings. The loft bunk room with tall ceilings is a favourite with kids, and both gondolas are a short walk.",
    features: [
      "Shared pool and hot tub",
      "Complimentary underground parking",
      "Loft bedroom with bunk beds",
    ],
    rate: "Summer $500–$1,200 per night · Winter $750–$1,500 · Christmas & New Year $2,500–$3,500+",
  },
  {
    name: "Tyndall Lodge 215",
    building: "Tyndall Stone Lodge · Whistler Village",
    href: "/listings/whistler-village-views-luxury-2-5-bedroom",
    image: `${S3}/69d7edc6b6251600131cbaa6/846b5e3f-a04b-4d-TbM-C`,
    imageAlt: "View over Olympic Plaza from the Tyndall Lodge 215 patio",
    stats: "2.5 bedrooms · 4 beds · 2 baths · sleeps 7",
    summary:
      "A freshly renovated condo overlooking Olympic Plaza. Two enclosed bedrooms plus a queen pullout in the living room, with restaurants and cafes outside the door and the gondolas an easy walk or free shuttle away.",
    features: [
      "Air conditioning and in-suite laundry",
      "Shared pool and hot tub",
      "One guaranteed underground parking space",
    ],
    rate: "$400–$1,150+ per night · Winter $600–$900+ · Christmas & New Year $900–$1,150+",
  },
  {
    name: "Eagle Lodge 238",
    building: "Eagle Lodge · Town Plaza, Whistler Village",
    href: "/listings/eagle-lodge-main-village-condo",
    image: `${IMG}/v1792473996/production/69c579abb700542380959599/ueuurmmintesdpwm1rdz.jpg`,
    imageAlt: "Eagle Lodge living room with stone gas fireplace and sectional sofa",
    stats: "1 bedroom · 2 beds · 1 bath · sleeps 4",
    summary:
      "A renovated one-bedroom on the Village Stroll in Town Plaza for couples or a small family. The gondolas are about a 7-minute walk, and once you park, most days don't need a car.",
    features: [
      "Brand-new shared hot tub and gym",
      "One free underground parking stall and elevator",
      "In-suite laundry and private balcony",
    ],
    rate: "$200–$900 per night",
  },
];

/** Quieter Village North stays, next to the Marketplace and groceries. */
export const VILLAGE_NORTH_CONDOS: readonly AreaGuideHome[] = [
  {
    name: "Valhalla Peaks 33",
    building: "Valhalla Peaks · Village North",
    href: "/listings/valhalla-unit-33-village",
    image: `${IMG}/v1791777993/production/69c579abb700542380959599/p6vpsnsrvy6adnhh3olz.jpg`,
    imageAlt: "Valhalla Peaks living room with gas fireplace and balcony access",
    stats: "3 bedrooms · 5 beds · 2.5 baths · sleeps 8",
    summary:
      "A spacious townhome directly across from Marketplace and Fresh St. Market. The Village Stroll starts steps away and the Whistler Village Gondola is about a 12-minute walk.",
    features: [
      "Private balcony hot tub with peak views",
      "Underground parking and ski and bike storage",
      "Valley Trail access",
    ],
    rate: "$500–$2,000 per night · Winter $650–$1,700 · Christmas & New Year $2,000–$3,000",
  },
  {
    name: "Symphony 29",
    building: "Symphony · Village North",
    href: "/listings/northlands-walk-to-village-slopes-luxury-4-bed",
    image: `${S3}/69d7ee574992b800159b89a7/1ea84bea-50f1-4a-eVggU`,
    imageAlt: "Symphony townhome exterior with covered front entrances in winter",
    stats: "2 bedrooms · 4 beds · 3 baths · sleeps 6",
    summary:
      "A three-level townhome with its own exterior entrance, giving more privacy than a typical condo. Fresh St. Market is across the street and the gondolas are a 12 to 15-minute walk.",
    features: [
      "Shared hot tub steps from the door",
      "Three full bathrooms",
      "Complimentary underground parking",
    ],
    rate: "Summer $500–$1,200 per night · Winter $750–$1,500 · Christmas & New Year $2,500–$3,500+",
  },
];

export const ALL_VILLAGE_CONDOS: readonly AreaGuideHome[] = [
  ...VILLAGE_CORE_CONDOS,
  ...VILLAGE_NORTH_CONDOS,
];

export const VILLAGE_CONDOS_FAQ = [
  {
    question: "Can I ski from a Whistler Village condo?",
    answer:
      "You walk to the lifts rather than skiing from the door. From AceHost's Village condos the gondolas are anywhere from a few steps to about a 15-minute walk, and free shuttles run in parts of the Village. For ski-from-the-door stays, see our ski-in/ski-out condo guide.",
  },
  {
    question: "Do I need a car if I stay in Whistler Village?",
    answer:
      "Usually not once you arrive. Groceries, restaurants, shops and the lifts are all within walking distance. Most AceHost Village condos include parking for arrival day and any trips out of town.",
  },
  {
    question: "Which Village condos have a private hot tub?",
    answer:
      "Granite Court 102, the Hearthstone Lodge penthouse and Valhalla Peaks 33 each have a private hot tub. Tyndall Lodge, Eagle Lodge and Symphony use a shared building hot tub.",
  },
  {
    question: "What is the difference between Whistler Village and Village North?",
    answer:
      "Village North is the quieter northern extension of the main Village, beside the Marketplace and Fresh St. Market. It is still walkable to restaurants and lifts, just a few minutes farther from the gondolas and the busiest part of the Stroll.",
  },
];
