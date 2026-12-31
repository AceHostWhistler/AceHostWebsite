import type { ListingData } from "../types";
import { BLUFFS_AIRBNB_LINK } from "../bluffsAirbnbLink";

const listing: ListingData = {
  slug: "bluffs-unit-4-taluswood",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1792856185/production/69c579abb700542380959599/sjxevojk3uaiikfdskos.jpg"],
  seo: {
    title:
      "Bluffs - Luxury 2 Bed Ski in Ski out - Views! | AceHost",
    description:
      "Ski Whistler's legendary Dave Murray Downhill, home of the 2010 Winter Olympics, from this 2-bedroom Taluswood retreat. A short walk brings you to the ski access bridge, then ski directly down to the Creekside Gondola. Sleeps 6 with a King suite, Queen bedroom and Queen sofa bed, plus a chef-ready kitchen, Smart TVs, ski-boot dryer, portable AC (May to Nov), 2 underground parking spots and secure ski/bike storage.",
  },
  header: {
    title: "Bluffs - Luxury 2 Bed Ski in Ski out - Views!",
    guests: 6,
    bedrooms: 2,
    beds: 3,
    bathrooms: 2,
    priceRange: "Summer: $380-$950 | Winter: $500-$1,350 | Christmas/NYE: $1,500-$2,500+",
    winterPrice: "$500-$1,350 Nightly | Winter",
    holidayPrice: "$1,500-$2,500+ Nightly | Christmas & NY",
    airbnbLink: BLUFFS_AIRBNB_LINK,
  },
  galleryTitle: "Bluffs - Luxury 2 Bed Ski in Ski out - Views!",
  photoAltPrefix: "Bluffs Creekside",
  structuredData: {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Bluffs - Luxury 2 Bed Ski in Ski out - Views!",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792856185/production/69c579abb700542380959599/sjxevojk3uaiikfdskos.jpg",
    description:
      "Ski Whistler's legendary Dave Murray Downhill, home of the 2010 Winter Olympics, from this 2-bedroom Taluswood retreat. A short walk brings you to the ski access bridge, then ski directly down to the Creekside Gondola. Sleeps 6 with a King suite, Queen bedroom and Queen sofa bed, plus a chef-ready kitchen, Smart TVs, ski-boot dryer, portable AC (May to Nov), 2 underground parking spots and secure ski/bike storage.",
    sku: "bluffs-unit-4-taluswood",
    brand: {
      "@type": "Brand",
      name: "AceHost",
    },
    offers: {
      "@type": "AggregateOffer",
      offerCount: 3,
      lowPrice: 380,
      highPrice: 2500,
      priceCurrency: "CAD",
      availability: "https://schema.org/LimitedAvailability",
      validFrom: "2024-01-01",
      offers: [
        {
          "@type": "Offer",
          name: "Summer Rate",
          price: 380,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
        {
          "@type": "Offer",
          name: "Winter Rate",
          price: 500,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
        {
          "@type": "Offer",
          name: "Christmas & NY Rate",
          price: 1500,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.97",
      reviewCount: "36",
    },
  },
};

export default listing;
