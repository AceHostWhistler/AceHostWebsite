import { allArticles } from "@/utils/blogArticles";
import type { ListingData } from "@/data/listings/types";
import { businessInfo } from "@/data/seo/business";
import { getPropertyCardCoverImage } from "@/lib/seo/propertyCardCovers";
import {
  ACEHOST_LOGO_IMAGE,
  DEFAULT_SOCIAL_IMAGE,
  normalizePath,
  toShareImagePath,
  type SocialSharePayload,
} from "@/lib/seo/socialShare";

function shareCover(imagePath: string | undefined): string {
  return toShareImagePath(imagePath);
}

type StaticPageMeta = Omit<SocialSharePayload, "type">;

const MOUNTAINTOP_COVER_IMAGE =
  "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790728085/production/69c579abb700542380959599/egvokpumezccn3gehaok.jpg";

const STATIC_PAGES: Record<string, StaticPageMeta> = {
  "/": {
    title: "AceHost | Luxury Vacation Rental Properties in Whistler",
    description:
      "AceHost offers luxury rental properties in Whistler, VIP concierge services, and property management. Explore our exclusive collection of Whistler chalets and homes.",
    image: ACEHOST_LOGO_IMAGE,
  },
  "/properties": {
    title: "Luxury Vacation Rentals in Whistler | AceHost",
    description:
      "Luxury ski-in/ski-out chalets in Whistler, 7+ bedroom villas, and VIP concierge. Explore AceHost Whistler's collection of luxury vacation rentals.",
    image: "/photos/page-covers/properties.jpg",
  },
  "/blogs": {
    title: "The AceHost Blog | Luxury Whistler Vacation Rentals & Tips",
    description:
      "Explore the AceHost blog for insights on luxury accommodations in Whistler, property management tips, seasonal ski reports, and exclusive travel experiences.",
    image: MOUNTAINTOP_COVER_IMAGE,
  },
  "/contact": {
    title: "Contact Us | AceHost Whistler",
    description:
      "Get in touch with AceHost Whistler for luxury property management services, vacation rentals, and VIP concierge services in Whistler.",
    image: "/photos/homepage/pm/cedars full res.jpg",
  },
  "/concierge-service": {
    title: "Whistler VIP Concierge Services | AceHost",
    description:
      "Personalized luxury concierge services for your Whistler vacation. From private chefs to heli-skiing, we take care of every detail.",
    image: "/photos/homepage/WhistlerVipConcierge-hero.jpg",
  },
  "/faq": {
    title: "FAQ - AceHost | Luxury Vacation Rental Properties in Whistler",
    description:
      "Find answers to frequently asked questions about AceHost luxury vacation rentals in Whistler, our concierge services, and property management.",
    image: "/photos/page-covers/faq.jpg",
  },
  "/our-story": {
    title: "About us | AceHost Whistler Luxury Vacation Rentals",
    description:
      "Learn about the AceHost team and our mission to provide exceptional luxury vacation rental experiences in Whistler.",
    image: "/photos/page-covers/about.jpg",
  },
  "/list-property": {
    title:
      "Luxury Property Management in Whistler | AceHost Airbnb & Vacation Rental Management",
    description:
      "AceHost provides full-service Airbnb and vacation rental property management in Whistler. Maximize rental income with luxury marketing, guest services, property care, and VIP concierge.",
    image: "/photos/page-covers/list-property.jpg",
  },
  "/listings/hotel-booking-assistance": {
    title: "Hotel Booking Assistance & Concierge Services | AceHost",
    description:
      "AceHost hotel booking assistance and concierge services for Whistler and beyond.",
    image:
      "/thumbnails/Four Seasons Resort and Residences Whistler_885.webp",
  },
  "/privacy": {
    title: "Privacy Policy | AceHost Whistler",
    description: "AceHost Whistler privacy policy.",
    image: ACEHOST_LOGO_IMAGE,
  },
  "/terms": {
    title: "Terms of Service | AceHost Whistler",
    description: "AceHost Whistler terms of service.",
    image: ACEHOST_LOGO_IMAGE,
  },
  "/booking-terms": {
    title: "Booking Terms and Conditions | AceHost Whistler",
    description: "The rental terms you agree to when you book an AceHost home.",
    image: ACEHOST_LOGO_IMAGE,
  },
};

const WORLDWIDE_LISTING_TITLES: Record<string, Pick<StaticPageMeta, "title" | "description">> = {
  "helios-estate-mykonos": {
    title: "Helios Estate | Mykonos, Greece - AceHost",
    description: businessInfo.description,
  },
  "mykonos-crystal-villa": {
    title: "Villa Aegean | Mykonos, Greece - AceHost",
    description: businessInfo.description,
  },
  "villa-oineas-greece-mykonos": {
    title: "Villa Oineas | Mykonos, Greece - AceHost",
    description: businessInfo.description,
  },
  "villa-rosabella-mykonos": {
    title: "Villa Rosabella | Mykonos, Greece - AceHost",
    description: businessInfo.description,
  },
  "santorini-greece-villa-eclipse": {
    title: "Villa Eclipse | Santorini, Greece - AceHost",
    description: businessInfo.description,
  },
  "punta-mita---casa-juntos": {
    title: "Punta Mita - Casa Juntos | AceHost Luxury Rentals",
    description: businessInfo.description,
  },
  "hood-river-luxury-home": {
    title: "Hood River, US | Water Views - AceHost",
    description: businessInfo.description,
  },
  "super-yacht-thailand": {
    title: "Super Yacht | Thailand / SE Asia - AceHost",
    description: businessInfo.description,
  },
  "luxe-5-bed-scandinave-retreat": {
    title: "Luxe 5-BED Scandinave Retreat - Walk to Slopes - AceHost",
    description:
      "An ideal family ski home just 400m (8 min walk) to Whistler Creekside Gondola. Stunning, unobstructed views of the Tantalus Range, Alpha & Nita Lakes. Perfect for 1 large family, 3 couples, or 2 families. This 1,450 sqft, 3-bedroom, 5-bed, architecturally designed home features; vaulted ceilings, a steam shower, kids’ triple bunk room, heated floors, a cozy living area with fireplace, and a kitchen for family dinners. Enjoy 2 free parking spots, A/C, & ski storage!",
  },
  "bedora-place": {
    title: "Bedora Place | Ocean View Luxury Retreat | West Vancouver - AceHost",
    description:
      "Ocean-view luxury home in West Vancouver. 5 bedrooms, 6 beds, 3.5 baths, and space for 10 guests, with a games room, indoor and outdoor fireplaces, and a quiet upscale setting close to downtown Vancouver.",
  },
  "cotswolds-uk-soho-farm-house": {
    title:
      "Luxury Retreat Near Soho Farmhouse | Pool & Tennis · Brandy's Farmhouse",
    description:
      "Brandy's Farmhouse is a private stone estate in the Cotswolds, just 4 minutes by car from Soho Farmhouse. Heated pool, tennis court, outdoor spa, and a step-free separate suite. Sleeps 15 across 8 bedrooms.",
  },
  "vancouver-house-corner-unit-30th-floor": {
    title: "Yaletown Tower Suite | Views, Pool + Free Parking - AceHost",
    description:
      "Stylish Yaletown tower suite with city and mountain views. Bright 800 sq ft, 2-bedroom, 2-bathroom home with a 200 sq ft patio, king and queen beds, free parking, and building pool, hot tub, sauna, and gym.",
  },
};

const articleByLink = new Map(
  allArticles.map((article) => [article.link, article])
);

/** What the share tags need from a listing page's own props. */
export type ListingShareSource = Pick<ListingData, "slug" | "seo" | "photos">;

function resolveListingSocialShare(
  slug: string,
  prefix: "listings" | "worldwide-listings" | "vancouver-listings",
  pageListing?: ListingShareSource | null
): SocialSharePayload | null {
  const listingPath = `/${prefix}/${slug}`;
  const cardCover = getPropertyCardCoverImage(listingPath);

  if (prefix === "listings") {
    // The listing page passes its own listing in props, so the browser does
    // not need every home's data to build these tags.
    const listing = pageListing?.slug === slug ? pageListing : undefined;
    if (listing) {
      return {
        title: listing.seo.title,
        description: listing.seo.description,
        image: shareCover(cardCover ?? listing.photos[0]),
        type: "website",
      };
    }

    const worldwide = resolveListingSocialShare(slug, "worldwide-listings");
    if (worldwide) return worldwide;
    const vancouver = resolveListingSocialShare(slug, "vancouver-listings");
    if (vancouver) return vancouver;
    return null;
  }

  const listingMeta = WORLDWIDE_LISTING_TITLES[slug];
  if (!listingMeta) {
    if (!cardCover) return null;
    return {
      title: businessInfo.legalName,
      description: businessInfo.description,
      image: shareCover(cardCover),
      type: "website",
    };
  }

  return {
    ...listingMeta,
    image: shareCover(cardCover),
    type: "website",
  };
}

export function resolveSocialShare(
  path: string,
  locales: readonly string[] = ["en"],
  pageListing?: ListingShareSource | null
): SocialSharePayload {
  const normalizedPath = normalizePath(path, locales);

  const staticPage = STATIC_PAGES[normalizedPath];
  if (staticPage) {
    return {
      ...staticPage,
      image: shareCover(staticPage.image),
      type: "website",
    };
  }

  const postMatch = normalizedPath.match(/^\/post\/([^/]+)$/);
  if (postMatch) {
    const slug = postMatch[1];
    const article = articleByLink.get(`/post/${slug}`);
    if (article) {
      return {
        title: article.title,
        description: article.description ?? article.title,
        socialTitle: article.socialTitle,
        socialDescription: article.socialDescription,
        image: shareCover(article.coverImage),
        imageAlt: article.imageAlt,
        type: "article",
        publishedAt: article.publishedAt,
        modifiedAt: article.modifiedAt ?? article.publishedAt,
      };
    }

    return {
      title: slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" "),
      description: businessInfo.description,
      image: ACEHOST_LOGO_IMAGE,
      type: "article",
    };
  }

  for (const prefix of [
    "listings",
    "worldwide-listings",
    "vancouver-listings",
  ] as const) {
    const match = normalizedPath.match(new RegExp(`^/${prefix}/([^/]+)$`));
    if (match) {
      const resolved = resolveListingSocialShare(match[1], prefix, pageListing);
      if (resolved) return resolved;
    }
  }

  return {
    title: businessInfo.legalName,
    description: businessInfo.description,
    image: DEFAULT_SOCIAL_IMAGE,
    type: "website",
  };
}
