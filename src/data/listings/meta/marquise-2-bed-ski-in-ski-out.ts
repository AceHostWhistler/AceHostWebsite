import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "marquise-2-bed-ski-in-ski-out",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee1b693df70013935fe3/1eee18b2-0f56-4e-sqW_i"],
  seo: {
    title: "Marquise 2 Bed | Ski-In/Ski-Out | Whistler Village - AceHost",
    description: "Main-floor ski-in/ski-out Marquise condo on Blackcomb Mountain with Puffy Royal King bed, Queen pullout, fireplace, in-unit washer and dryer, free parking, pool, hot tub and gym. Walk to Upper Village in about 5 minutes.",
  },
  header:   {
      "title": "Marquise 2 Bed | Ski-In/Ski-Out | Whistler Village",
      "guests": 4,
      "bedrooms": 1,
      "bathrooms": 1,
      "priceRange": "Nightly Price Range: $160-$450",
      "beds": 2,
      "airbnbLink": "https://www.airbnb.ca/rooms/1370367404602078616?guests=1&adults=1&s=67&unique_share_id=eb381b39-e67d-44ea-9d7c-2de2e1b5fa20"
  },
  galleryTitle: "Marquise 2 Bed | Ski-In/Ski-Out",
  photoAltPrefix: "Marquise 2 Bed | Ski-In/Ski-Out",
};

export default listing;
