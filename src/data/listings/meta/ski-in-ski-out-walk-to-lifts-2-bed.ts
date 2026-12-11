import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "ski-in-ski-out-walk-to-lifts-2-bed",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["/photos/properties/ski-in-ski-out-walk-to-lifts-2-bed/Le chamois-5.jpg"],
  seo: {
    title: "Le Chamois | Ski-In/Out | 2 Bed | Blackcomb - AceHost",
    description: "Le Chamois at the base of Blackcomb Mountain with a 2-minute walk to the gondola and ski-out. King suite, Murphy bedroom, free parking, pool, hot tub and gym.",
  },
  header:   {
      "title": "Le Chamois | Ski-In/Out | 2 Bed | Blackcomb",
      "guests": 4,
      "bedrooms": 1,
      "bathrooms": 2,
      "priceRange": "$350-$1,200 per night",
      "beds": 2,
      "airbnbLink": "https://www.airbnb.ca/rooms/1015303987589924725?guests=1&adults=1&s=67&unique_share_id=1d282b7d-e5fc-4539-b272-d5d4809bf789"
  },
  galleryTitle: "Le Chamois",
  photoAltPrefix: "Le Chamois",
};

export default listing;
