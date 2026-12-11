import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "cozy-lakefront-whistler-condo-mountain-view",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1792105585/production/69c579abb700542380959599/gfatswvyrzrruwyotbcd.jpg"],
  seo: {
    title: "Cozy Lakefront Whistler Condo | Mountain View - AceHost",
    description:
      "Wake up to Green Lake and mountain views from this stylish top-floor 2BR/2BA retreat at prestigious Nicklaus North. Sleeping 7, the home features high ceilings, a fireplace, full kitchen and 200 sq. ft. patio overlooking the golf course.",
  },
  header:   {
      "title": "Cozy Lakefront Whistler Condo | Mountain View",
      "guests": 7,
      "bedrooms": 2,
      "bathrooms": 2,
      "priceRange": "$250-800 per night Summer",
      "beds": 5,
      "winterPrice": "$500-1300 Nightly | Winter",
      "holidayPrice": "$1400-1800 Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1305524887656641858?guests=1&adults=1&s=67&unique_share_id=23663c37-e33a-445b-a53c-6f927f30d084"
  },
  galleryTitle: "Cozy Lakefront Whistler Condo",
  photoAltPrefix: "Cozy Lakefront Whistler Condo",
};

export default listing;
