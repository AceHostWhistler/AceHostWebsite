import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "luxury-3-bed-stunning-views",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1792106168/production/69c579abb700542380959599/yeg8qzdhz0g3wgtjbi17.jpg"],
  seo: {
    title: "Marquise Penthouse | Ski-In Ski-Out | Views - AceHost",
    description: "Welcome to Marquise 507, a spacious 2-bedroom, 3-bed penthouse-style retreat on Blackcomb Mountain with excellent ski-in/ski-out access just across the street. Step outside, reach the ski trail within moments, and ski down to the Blackcomb Gondola in minutes. After skiing, enjoy mountain views, a fireplace, full kitchen, A/C, free underground parking, plus access to the heated outdoor pool, glass-domed hot tub, sauna and gym.",
  },
  header:   {
      "title": "Marquise Penthouse | Ski-In Ski-Out | Views",
      "guests": 6,
      "bedrooms": 2,
      "bathrooms": 2,
      "priceRange": "Nightly Price Range: $400-$1,150+",
      "beds": 3,
      "winterPrice": "$650-$1000+ Nightly | Winter",
      "holidayPrice": "$1000-$1280+ Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1461637483646115205?guests=1&adults=1&s=67&unique_share_id=9b6640b9-138d-4627-bea4-cb2155e32c72"
  },
  galleryTitle: "Marquise Penthouse | Ski-In Ski-Out | Views",
  photoAltPrefix: "Marquise Penthouse",
};

export default listing;
