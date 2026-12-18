import type { AreaGuideHome } from "@/components/blog/AreaGuide";

const IMG = "https://assets.guesty.com/image/upload/w_1600,q_auto";

export const KADENWOOD_HERO = `${IMG}/v1790728085/production/69c579abb700542380959599/egvokpumezccn3gehaok.jpg`;

/** AceHost's six Kadenwood homes. Stats and prices match each listing page. */
export const KADENWOOD_HOMES: readonly AreaGuideHome[] = [
  {
    name: "Chalet La Forja",
    building: "Kadenwood · Heritage Peaks Trail",
    href: "/listings/chalet-la-forja-kadenwood",
    image: `${IMG}/v1790535475/production/69c579abb700542380959599/la8vtczwgdtidb0ukavx.jpg`,
    imageAlt: "Chalet La Forja in Kadenwood at dusk with the outdoor pool lit",
    stats: "9 bedrooms · 16 beds · 8 baths · sleeps 17 · 10,000+ sq ft",
    summary:
      "The largest of our Kadenwood homes, built for one or two families travelling together. A heated outdoor pool and hot tub make it one of the neighbourhood's standout après-ski settings, and a daily butler is included in winter.",
    features: [
      "Heated outdoor pool and hot tub",
      "Steam room and private gym",
      "Daily butler in winter, housekeeping every other day",
    ],
    rate: "From $7,000 per night · Winter $8,500–$11,000+ · Christmas & New Year from $16,000",
  },
  {
    name: "Two Cedars",
    building: "Kadenwood · Ancient Cedars Lane",
    href: "/listings/two-cedars-kadenwood",
    image: `${IMG}/v1780584893/production/69c579abb700542380959599/evvycvrtnnm9vp9ulrnh.jpg`,
    imageAlt: "Front of Two Cedars in Kadenwood lit up on a winter evening",
    stats: "7 bedrooms · 12 beds · 8.5 baths · sleeps 17",
    summary:
      "A modern architectural chalet designed by OpenSpace, with soaring spaces, warm natural materials and floor-to-ceiling windows. A daily butler is included in winter.",
    features: [
      "Indoor and outdoor hot tubs",
      "Infrared sauna and private gym",
      "Central air conditioning",
    ],
    rate: "From $6,500 per night · Winter $8,500–$10,000+ · Christmas & New Year from $17,500",
  },
  {
    name: "The Mountaintop",
    building: "Kadenwood · Heritage Peaks Trail",
    href: "/listings/luxury-ski-in-ski-out-7-bedroom-kadenwood",
    image: KADENWOOD_HERO,
    imageAlt: "The Mountaintop in Kadenwood at dusk with its hot tub and barrel sauna",
    stats: "7 bedrooms · 6.5 baths · sleeps 16 · 7,500 sq ft",
    summary:
      "Set high above Creekside with panoramic views, The Mountaintop is built for entertaining: fire pits, a wet bar, ping pong and two 90-inch TVs, with a Wolf and Sub-Zero kitchen for big group dinners.",
    features: [
      "Private hot tub, extra-large outdoor sauna and steam room",
      "Air conditioning and private gym",
      "Panoramic mountain views",
    ],
    rate: "From $6,500 per night · Winter $8,000–$10,000+ · Christmas & New Year $14,900–$19,000",
  },
  {
    name: "Panoramic Estate",
    building: "Kadenwood · Ancient Cedars Lane",
    href: "/listings/panoramic-estate-kadenwood",
    image: `${IMG}/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee02b6251600131cc3cc/746b3563-35b5-48-cLVp2`,
    imageAlt: "Aerial view of Panoramic Estate surrounded by forest and mountains in winter",
    stats: "8 bedrooms · 11 beds · 7 baths · sleeps 18",
    summary:
      "A classic Whistler log chalet with soaring timber ceilings, stone fireplaces and big mountain views, plus a private elevator and plenty of room for larger groups.",
    features: [
      "Hot tub and indoor sauna",
      "Private elevator, gym and media room",
      "Driveway parking for 6 to 10 vehicles · pets allowed",
    ],
    rate: "From $5,800 per night · Winter $8,500–$10,000+ · Christmas & New Year from $16,000",
  },
  {
    name: "TimberVue",
    building: "Kadenwood · Kadenwood Drive",
    href: "/listings/timbervue-luxury-ski-in-ski-out-kadenwood",
    image: `${IMG}/v1790533902/production/69c579abb700542380959599/l6p5hmnhndqiltfl64jn.jpg`,
    imageAlt: "Aerial view of TimberVue in Kadenwood at dusk in winter",
    stats: "8 bedrooms · 11 beds · 6.5 baths · sleeps 16",
    summary:
      "Three levels of gathering space with sweeping mountain views, multiple lounges and a custom dining table that seats 14. A strong fit for families and friends who want room to spread out.",
    features: [
      "Private hot tub and sauna",
      "Central air conditioning",
      "Outdoor dining and ping pong",
    ],
    rate: "From $4,000 per night · Winter $6,500–$9,000+ · Christmas & New Year $12,000–$16,500",
  },
  {
    name: "Slope Side Chalet",
    building: "Kadenwood · Kadenwood Drive",
    href: "/listings/slopeside-villa-kadenwood",
    image: `${IMG}/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ede6cfcd4e0014958e94/e42c1f81-64f3-4c-hP3vy`,
    imageAlt: "Aerial view of Slope Side Chalet's south-facing backyard in Kadenwood",
    stats: "7 bedrooms · 12 beds · 7.5 baths · sleeps 18",
    summary:
      "A warm log chalet where the ski run sits right beside the patio and ski room. Heated stone floors, a grand fireplace and a media room make it an easy place to come home to.",
    features: [
      "Private hot tub and steam shower",
      "Central air conditioning and heated stone floors",
      "Home gym and media room · pets allowed with approval",
    ],
    rate: "From $2,600 per night · Winter $4,500–$6,500+ · Christmas & New Year from $10,000",
  },
];

export const KADENWOOD_FAQ = [
  {
    question: "Where is Kadenwood in Whistler?",
    answer:
      "Kadenwood is a private mountainside community on Whistler Mountain, high above Whistler Creekside. The homes sit on the ski slopes, surrounded by forest and mountain views.",
  },
  {
    question: "Are the AceHost Kadenwood homes ski-in/ski-out?",
    answer:
      "Yes. All six AceHost homes in Kadenwood have ski-in/ski-out access to Whistler Mountain. As with any slopeside home, access depends on snow conditions, especially early and late in the season.",
  },
  {
    question: "What is the Kadenwood gondola?",
    answer:
      "Kadenwood has its own private gondola for residents and their guests. It connects the neighbourhood with Creekside Village in approximately five minutes, so you can reach Creekside restaurants and shops without driving.",
  },
  {
    question: "What are the Kadenwood gondola hours?",
    answer:
      "For winter 2026–27 the private Kadenwood gondola runs daily from 8:30 AM to 5:00 PM from November 25 to December 24, 8:30 AM to 8:00 PM from December 25 to February 12, and 8:00 AM to 8:00 PM from February 13 to April 18. Groups show one pass per group.",
  },
  {
    question: "What if the snow is poor at the base of Whistler Mountain?",
    answer:
      "Kadenwood sits well above the Creekside base, so you can ski the better snow higher up, ski home, and ride the private gondola down to Creekside instead of skiing the thin lower runs.",
  },
  {
    question: "Is Kadenwood the most exclusive area in Whistler?",
    answer:
      "Kadenwood is widely considered Whistler's most prestigious neighbourhood: a small enclave of custom estates on a private road, with ski-in/ski-out access, its own private gondola and wide valley views.",
  },
  {
    question: "Do I need a car in Kadenwood?",
    answer:
      "Not to ski, since the homes are on the mountain. To reach the main Whistler Village, guests use a car, private driver, taxi or ride app. AceHost's concierge can arrange transfers and drivers for your stay.",
  },
  {
    question: "How many guests do the Kadenwood homes sleep?",
    answer:
      "AceHost's Kadenwood homes have 7 to 9 bedrooms and sleep 16 to 18 guests, which makes them well suited to multi-family trips, milestone celebrations and corporate groups.",
  },
];
