import { businessInfo, SITE_URL } from "@/data/seo/business";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/data/homepageTestimonials";
import { TRUST_STATS } from "@/data/listPropertyContent";
import {
  getAllCatalogProperties,
  isWhistlerAreaLocation,
  type PropertyFeature,
} from "@/data/properties/catalog";
import { getPropertyListingPath } from "@/data/properties/listingPath";
import { SITE_FAQ_GROUPS } from "@/data/siteFaqs";
import { allArticles } from "@/utils/blogArticles";

/** Catalog entries that are not homes. */
const NOT_HOMES = new Set(["hotel-booking-assistance", "super-yacht-thailand"]);

const AREAS: { title: string; note: string; match: RegExp }[] = [
  {
    title: "Kadenwood",
    note: "Private ski-in/ski-out estates above Creekside on Whistler Mountain, with a residents' and guests' gondola to Creekside Village. Best for groups of 12 to 18.",
    match: /kadenwood/i,
  },
  {
    title: "Upper Village and Blackcomb Benchlands",
    note: "On or beside Blackcomb Mountain, a short walk from Upper Village and about 10 to 15 minutes on foot from the main Village.",
    match: /upper village|benchlands|pinnacle ridge/i,
  },
  {
    title: "Whistler Village",
    note: "Walk to the gondolas, restaurants, shops and nightlife. Best for first visits and car-free stays.",
    match: /whistler village/i,
  },
  {
    title: "Blueberry Hill",
    note: "Quiet residential hillside, 3 to 4 minutes by car from the Village.",
    match: /blueberry/i,
  },
  {
    title: "Creekside, Taluswood and Nordic",
    note: "On the south side of Whistler Mountain, close to the Creekside Gondola.",
    match: /creekside|taluswood|nordic/i,
  },
  { title: "Elsewhere in the Whistler area", note: "", match: /./ },
];

const oneLine = (text: string) => text.replace(/\s*\n\s*/g, " ").trim();

function homeLine(home: PropertyFeature): string {
  const facts = [
    home.location,
    home.bedrooms ? `${home.bedrooms} bedrooms` : null,
    home.bathrooms ? `${home.bathrooms} bathrooms` : null,
    `sleeps ${home.guests}`,
    home.isSkiInSkiOut ? "ski-in/ski-out" : null,
    home.isPetFriendly ? "pets on request" : null,
    home.priceRange ? `rate guide: ${home.priceRange}` : null,
    home.winterPrice ? `winter: ${home.winterPrice}` : null,
    home.holidayPrice ? `Christmas and New Year: ${home.holidayPrice}` : null,
  ].filter(Boolean);
  return `- [${home.name}](${SITE_URL}${getPropertyListingPath(home)}): ${facts.join("; ")}. Features: ${home.features.slice(0, 8).join(", ")}.`;
}

function homeSections(): string[] {
  const homes = getAllCatalogProperties().filter((h) => !NOT_HOMES.has(h.id));
  const local = homes.filter((h) => isWhistlerAreaLocation(h.location));
  const away = homes.filter((h) => !isWhistlerAreaLocation(h.location));
  const used = new Set<string>();

  const sections = AREAS.map((area) => {
    const matches = local.filter((h) => !used.has(h.id) && area.match.test(h.location));
    matches.forEach((h) => used.add(h.id));
    if (!matches.length) return "";
    return [`### ${area.title}`, "", ...(area.note ? [area.note, ""] : []), ...matches.map(homeLine)].join("\n");
  }).filter(Boolean);

  return [
    ...sections,
    ["### Outside Whistler", "", ...away.map(homeLine)].join("\n"),
  ];
}

export function buildLlmsTxt(): string {
  const { address } = businessInfo;
  const airbnb = TRUST_STATS;
  const articles = [...allArticles].sort((a, b) =>
    (b.modifiedAt ?? b.publishedAt ?? "").localeCompare(a.modifiedAt ?? a.publishedAt ?? "")
  );

  return [
    "# AceHost Whistler",
    "",
    "> AceHost is a Whistler, British Columbia company that rents and manages vacation homes, from one-bedroom ski condos to nine-bedroom ski-in/ski-out estates in Kadenwood. Guests can book direct on acehost.ca. The local team also runs a concierge service and full-service property management for owners.",
    "",
    "## Key facts",
    "",
    `- Legal name: ${businessInfo.legalName}`,
    `- Website: ${SITE_URL}`,
    `- Address: ${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}, Canada`,
    `- Phone: ${businessInfo.telephone}`,
    `- Email: ${businessInfo.email}`,
    `- Google reviews: ${GOOGLE_RATING.toFixed(1)} from ${GOOGLE_REVIEW_COUNT} reviews`,
    `- Airbnb: ${airbnb[0].value} from ${airbnb[1].value} reviews, Superhost`,
    "- Vrbo: Premier Host",
    "- Currency: Canadian dollars unless a listing says otherwise",
    "- Live prices and availability are on each home's page. Rates below are a guide and change by date.",
    "",
    "## Main pages",
    "",
    `- [All homes](${SITE_URL}/properties): search and filter by dates, size, ski access and pets`,
    `- [Concierge](${SITE_URL}/concierge-service): private chefs, transfers, ski rental delivery, lessons and activities`,
    `- [Property management](${SITE_URL}/list-property): for Whistler homeowners`,
    `- [FAQ](${SITE_URL}/faq)`,
    `- [Booking terms](${SITE_URL}/booking-terms): payment, cancellation and damage deposit terms`,
    `- [About AceHost](${SITE_URL}/our-story)`,
    `- [Contact](${SITE_URL}/contact)`,
    "",
    "## Homes",
    "",
    homeSections().join("\n\n"),
    "",
    "## Common questions",
    "",
    SITE_FAQ_GROUPS.map((group) =>
      [`### ${group.title}`, "", ...group.items.map((q) => `- ${q.question} ${oneLine(q.answer)}`)].join("\n")
    ).join("\n\n"),
    "",
    "## Guides",
    "",
    ...articles.map((a) => {
      const date = (a.modifiedAt ?? a.publishedAt)?.slice(0, 10);
      return `- [${a.headline ?? a.title.replace(/ \| AceHost$/, "")}](${SITE_URL}${a.link}): ${oneLine(a.description ?? a.excerpt ?? "")}${date ? ` (${date})` : ""}`;
    }),
    "",
    "## Sitemap",
    "",
    `${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}
