import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "valhalla-unit-33-village",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1791777993/production/69c579abb700542380959599/p6vpsnsrvy6adnhh3olz.jpg"],
  seo: {
    title: "Whistler Village - Private Hot Tub - Walk to Hill | AceHost",
    description:
      "Stay in the centre of main Whistler Village at Valhalla, a rare 3-bedroom townhouse with your own private hot tub. Steps from Marketplace, Olympic Plaza and the Village Stroll, you can walk to coffee shops, the ski hill and lifts, restaurants, groceries and après without a car.",
  },
  header: {
    title: "Whistler Village - Private Hot Tub - Walk to Hill",
    guests: 8,
    bedrooms: 3,
    beds: 5,
    bathrooms: 2.5,
    priceRange: "$500-$2,000 per night",
    winterPrice: "$650-$1,700 Nightly | Winter",
    holidayPrice: "$2,000-$3,000 Nightly | Christmas & NY",
    airbnbLink:
      "https://www.airbnb.ca/rooms/1693450379764005787?guests=1&adults=1&s=67&unique_share_id=bd20bf84-b138-4958-9dc8-9128130a2028",
  },
  galleryTitle: "Valhalla Unit 33 Village",
  photoAltPrefix: "Valhalla Peaks Whistler Village",
  structuredData: {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Whistler Village - Private Hot Tub - Walk to Hill",
    image: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1791777993/production/69c579abb700542380959599/p6vpsnsrvy6adnhh3olz.jpg",
    description:
      "Stay in the centre of main Whistler Village at Valhalla, a rare 3-bedroom townhouse with your own private hot tub. Walk to the ski hill, Marketplace, Olympic Plaza and the Village Stroll.",
    sku: "valhalla-unit-33-village",
    brand: {
      "@type": "Brand",
      name: "AceHost",
    },
    offers: {
      "@type": "AggregateOffer",
      offerCount: 3,
      lowPrice: 500,
      highPrice: 3000,
      priceCurrency: "CAD",
      availability: "https://schema.org/LimitedAvailability",
      validFrom: "2024-01-01",
      offers: [
        {
          "@type": "Offer",
          name: "Standard Rate",
          price: 500,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
        {
          "@type": "Offer",
          name: "Winter Rate",
          price: 650,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
        {
          "@type": "Offer",
          name: "Christmas & NY Rate",
          price: 2000,
          priceCurrency: "CAD",
          availability: "https://schema.org/LimitedAvailability",
        },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.88",
      reviewCount: "17",
    },
  },
};

export default listing;
