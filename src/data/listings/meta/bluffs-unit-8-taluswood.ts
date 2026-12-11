import type { ListingData } from "../types";
import {
  BLUFFS_UNIT_8_AIRBNB_LINK,
} from "../bluffsUnit8AirbnbLink";

export const BLUFFS_UNIT_8_COVER =
  "https://assets.guesty.com/image/upload/w_1600,q_auto/v1788565388/production/69c579abb700542380959599/lxyxtvbida92wonpyguq.jpg";

const listing: ListingData = {
  slug: "bluffs-unit-8-taluswood",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1788565388/production/69c579abb700542380959599/lxyxtvbida92wonpyguq.jpg"],
  seo: {
    title:
      "Bluffs Penthouse - Luxe 3 Bedrooms - Ski in Ski out | AceHost",
    description:
      "Ski Whistler's legendary Dave Murray Downhill, home of the 2010 Winter Olympics, from this 3-bedroom Taluswood retreat. Just a 2 to 3-minute walk to the ski access bridge, then a quick 3 to 4-minute ski to the Creekside Gondola. Sleeps 10 with a King suite, Queen bedroom, four Twin bunk beds and Queen sofa bed, plus a chef-ready kitchen, Smart TVs, 2 underground parking spots and secure ski/bike storage.",
  },
  header: {
    title: "Bluffs Penthouse - Luxe 3 Bedrooms - Ski in Ski out",
    guests: 10,
    bedrooms: 3,
    beds: 7,
    bathrooms: 2,
    priceRange: "Summer: $450-$1,200+ | Winter: $750-$1,600+ | Christmas/NY: $2,300-$3,100+",
    winterPrice: "$750-$1,600+ Nightly | Winter",
    holidayPrice: "$2,300-$3,100+ Nightly | Christmas & NY",
    airbnbLink: BLUFFS_UNIT_8_AIRBNB_LINK,
  },
  galleryTitle: "Bluffs Penthouse - Luxe 3 Bedrooms - Ski in Ski out",
  photoAltPrefix: "Bluffs Unit 8 Taluswood",
  structuredData: {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Bluffs Penthouse - Luxe 3 Bedrooms - Ski in Ski out",
    image: BLUFFS_UNIT_8_COVER,
    description:
      "Ski Whistler's legendary Dave Murray Downhill, home of the 2010 Winter Olympics, from this 3-bedroom Taluswood retreat. Just a 2 to 3-minute walk to the ski access bridge, then a quick 3 to 4-minute ski to the Creekside Gondola. Sleeps 10 with a King suite, Queen bedroom, four Twin bunk beds and Queen sofa bed, plus a chef-ready kitchen, Smart TVs, 2 underground parking spots and secure ski/bike storage.",
    sku: "bluffs-unit-8-taluswood",
    brand: {
      "@type": "Brand",
      name: "AceHost",
    },
    offers: {
      "@type": "AggregateOffer",
      offerCount: 3,
      lowPrice: 450,
      highPrice: 3100,
      priceCurrency: "CAD",
      availability: "https://schema.org/LimitedAvailability",
      validFrom: "2024-01-01",
      offers: [
        {
          "@type": "Offer",
          name: "Summer Rate",
          price: 450,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
        {
          "@type": "Offer",
          name: "Winter Rate",
          price: 750,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
        {
          "@type": "Offer",
          name: "Christmas & NY Rate",
          price: 2300,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
      ],
    },
  },
};

export default listing;
