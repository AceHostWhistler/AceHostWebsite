import type { AreaGuideHome } from "@/components/blog/AreaGuide";

const IMG = "https://assets.guesty.com/image/upload/w_1600,q_auto";

export const SKI_CONDOS_HERO = `${IMG}/v1791925752/production/69c579abb700542380959599/s3ofmmwodtb6oyilhlx5.jpg`;

/** Condos right on, or across the street from, Blackcomb ski runs. */
export const BLACKCOMB_SLOPESIDE_CONDOS: readonly AreaGuideHome[] = [
  {
    name: "Woodrun Lodge Penthouse",
    building: "Woodrun Lodge · Blackcomb Mountain",
    href: "/listings/woodrun-2-bed",
    image: `${IMG}/v1791749749/production/69c579abb700542380959599/m4eragljthh6yj66otmm.jpg`,
    imageAlt: "Woodrun Lodge penthouse living room with gas fireplace and mountain views",
    stats: "2 bedrooms · 4 beds · 2 baths · sleeps 7",
    summary:
      "A top-floor penthouse directly on Blackcomb, with genuine ski-in/ski-out access along Merlin's run. Vaulted ceilings and exposed timber beams give it the feel of a log chalet, and the Fairmont is about a one to two-minute walk downhill.",
    features: [
      "Year-round heated outdoor pool, hot tub, gym and sauna in the building",
      "2 guaranteed free underground parking spots and 2 ski lockers",
      "Air conditioning, elevator and boot dryer",
    ],
    rate: "$500–$3,000 per night · Christmas & New Year $2,500–$3,750",
  },
  {
    name: "The Aspens 164",
    building: "The Aspens · Blackcomb Mountain",
    href: "/listings/whispering-pines-ski-in-ski-out",
    image: SKI_CONDOS_HERO,
    imageAlt: "Aerial winter view of The Aspens beside the ski run on Blackcomb",
    stats: "2 bedrooms · 4 beds · 2 baths · sleeps 6",
    summary:
      "A ground-floor condo just steps from the slopes, and the closest unit in the building to the pool and three hot tubs. Ski rentals are right in the building.",
    features: [
      "Shared heated pool and three hot tubs",
      "King primary suite, twin bedroom and pullout sofa",
      "Parking is paid through The Aspens (about $26 per vehicle per day)",
    ],
    rate: "$350–$1,300 per night",
  },
  {
    name: "Marquise Penthouse 507",
    building: "The Marquise · Blackcomb Mountain",
    href: "/listings/luxury-3-bed-stunning-views",
    image: `${IMG}/v1791832133/production/69c579abb700542380959599/lp4vivkqaoo4tdchhoxk.jpg`,
    imageAlt: "Aerial winter view of The Marquise with its ski access marked",
    stats: "2 bedrooms · 3 beds · 2 baths · sleeps 6 · 1,600 sq ft",
    summary:
      "A penthouse-style condo with ski access just across the street: reach the trail within moments, then ski down to the Blackcomb Gondola in minutes. Both bedrooms have their own bathroom.",
    features: [
      "Heated outdoor pool, glass-domed hot tub, sauna and gym",
      "Air conditioning and free underground parking",
      "Mountain and Fairmont views",
    ],
    rate: "$400–$1,150+ per night · Winter $650–$1,000+ · Christmas & New Year $1,000–$1,280+",
  },
  {
    name: "Marquise 216",
    building: "The Marquise · Blackcomb Mountain",
    href: "/listings/marquise-2-bed-ski-in-ski-out",
    image: `${IMG}/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee1b693df70013935fe3/1eee18b2-0f56-4e-sqW_i`,
    imageAlt: "Marquise 216 living room with fireplace and TV",
    stats: "1 bedroom · 2 beds · 1 bath · sleeps 4",
    summary:
      "Our most affordable ski-in/ski-out condo: a main-floor unit at The Marquise for couples or a small family. Upper Village, the Fairmont and the Four Seasons are about a 5-minute walk.",
    features: [
      "King bed plus queen pullout sofa",
      "Private ski storage and one free parking space",
      "Shared heated pool, hot tub and gym",
    ],
    rate: "$160–$450 per night",
  },
];

/** Condos a short walk from a ski-in/ski-out point, between the two villages. */
export const SHORT_WALK_CONDOS: readonly AreaGuideHome[] = [
  {
    name: "Gables 11 · Alpine Escape",
    building: "The Gables · Between Whistler Village and Upper Village",
    href: "/listings/alpine-escape-ski-in-out-whistler-village",
    image: `${IMG}/v1793742831/production/69c579abb700542380959599/vdaeq50nondpovjhjtdv.jpg`,
    imageAlt: "Gables 11 living room with vaulted ceiling and stone fireplace",
    stats: "3 bedrooms · 5 beds · 2 baths · sleeps 8",
    summary:
      "The best of both: ski-in/ski-out access is about 150 to 200 metres from the complex, both gondolas are under a 5-minute walk, and you can walk to the Village Stroll for dinner.",
    features: [
      "Vaulted ceilings and a wood-burning fireplace",
      "Dining table for 10",
      "Secure underground parking",
    ],
    rate: "$575–$3,450 per night · Christmas & New Year $2,875–$4,313",
  },
  {
    name: "Snowberry 15",
    building: "Snowberry · Blackcomb Benchlands",
    href: "/listings/snowberry-ski-in-blackcomb-benchlands",
    image: "https://assets.guesty.com/f/A1SU01M9BWE90W2ER9T1HJG2DNEMAZ/v1",
    imageAlt: "Snowberry living room with sectional sofa and wood-burning fireplace",
    stats: "2 bedrooms · 2 baths · sleeps 4",
    summary:
      "A quiet two-level townhome in the Blackcomb Benchlands, between the base of Blackcomb and Lost Lake. You can ski in at the end of the day, snow permitting, and a complimentary shuttle runs to the Village.",
    features: [
      "Ski-in access, snow permitting",
      "Wood-burning fireplace and in-suite laundry",
      "Secure underground parking and private patio",
    ],
    rate: "Winter $500–$1,350 per night · Christmas & New Year $1,500–$2,500+",
  },
];

/** Ski-in/ski-out condos on the Whistler Mountain side, above Creekside. */
export const CREEKSIDE_SKI_CONDOS: readonly AreaGuideHome[] = [
  {
    name: "Bluffs 4",
    building: "The Bluffs · Taluswood, above Creekside",
    href: "/listings/bluffs-unit-4-taluswood",
    image: `${IMG}/v1792856612/production/69c579abb700542380959599/mxusoa2funwxv7hhujrd.jpg`,
    imageAlt: "Aerial view of Bluffs 4 and the nearby ski-in/ski-out trail access",
    stats: "2 bedrooms · 3 beds · 2 baths · sleeps 6",
    summary:
      "Ski the Dave Murray Downhill, the 2010 Olympic run: a short walk takes you to the ski access bridge, then you ski straight down to the Creekside Gondola. Best for confident intermediate and advanced skiers.",
    features: [
      "Shared complex hot tub",
      "Ski-boot dryer and heated bathroom floors",
      "Two underground stalls plus outdoor parking",
    ],
    rate: "Winter $500–$1,350 per night · Christmas & New Year $1,500–$2,500+",
  },
  {
    name: "Bluffs 8",
    building: "The Bluffs · Taluswood, above Creekside",
    href: "/listings/bluffs-unit-8-taluswood",
    image: `${IMG}/v1788565388/production/69c579abb700542380959599/lxyxtvbida92wonpyguq.jpg`,
    imageAlt: "Bluffs 8 dining area with mountain views",
    stats: "3 bedrooms · 7 beds · 2 baths · sleeps 10",
    summary:
      "The larger Bluffs unit, with four twin bunks that make it a favourite for families. Walk 2 to 3 minutes to the ski access bridge, then it's a 3 to 4-minute ski to the Creekside Gondola.",
    features: [
      "King suite, queen bedroom, bunk room and queen sofa bed",
      "Shared complex hot tub",
      "Two underground stalls plus outdoor parking for larger vehicles",
    ],
    rate: "Winter $750–$1,600+ per night · Christmas & New Year $2,300–$3,100+",
  },
];

export const ALL_SKI_CONDOS: readonly AreaGuideHome[] = [
  ...BLACKCOMB_SLOPESIDE_CONDOS,
  ...SHORT_WALK_CONDOS,
  ...CREEKSIDE_SKI_CONDOS,
];

export const SKI_CONDOS_FAQ = [
  {
    question: "Which Whistler condos are truly ski-in/ski-out?",
    answer:
      "Woodrun Lodge and The Aspens sit right beside Blackcomb ski runs, and The Marquise has ski access just across the street. Gables 11 and Snowberry are a short walk from a ski point, and The Bluffs in Taluswood is a short walk to the ski bridge onto Whistler Mountain. Each listing explains exactly how you get on and off the mountain.",
  },
  {
    question: "Is a ski-in/ski-out condo good for beginners?",
    answer:
      "Not always. The run you ski home on can be steeper than the beginner terrain you came for. Blackcomb condos near the Upper Village are usually the easiest choice for newer skiers. The Bluffs is best for confident intermediate and advanced skiers.",
  },
  {
    question: "Do ski-in/ski-out condos have hot tubs?",
    answer:
      "Most of these condos share a building pool or hot tub rather than having a private one. Woodrun, The Aspens and The Marquise have shared pools and hot tubs, and The Bluffs has a shared complex hot tub.",
  },
  {
    question: "Can I walk to Whistler Village from a ski-in/ski-out condo?",
    answer:
      "From the Blackcomb condos and Gables 11, yes. Upper Village is a few minutes on foot and the main Village is a longer walk or a short shuttle. From The Bluffs above Creekside, plan to drive or take a taxi into the Village.",
  },
];
