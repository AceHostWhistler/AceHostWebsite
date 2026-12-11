import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "squamish-retreat-with-the-best-view",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["/photos/properties/Squamish/16 - 20251104 A7M4 01 A1_06655.jpg"],
  seo: {
    title: "Squamish Retreat With The Best View! - AceHost",
    description: "Stylish Squamish house with breathtaking views! 3000 sqft 3BR/3BA located in the heart of Squamish, BC. Features sauna, games room, ski/mountain bike mud room, and multiple patios with mountain views.",
  },
  header:   {
      "title": "Squamish Retreat With The Best View!",
      "guests": 8,
      "bedrooms": 3,
      "bathrooms": 3,
      "priceRange": "$500-1500 per night Summer",
      "beds": 4,
      "winterPrice": "$500-1500 Nightly | Winter",
      "holidayPrice": "$2200-2500+ Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1047983607752975484?guests=1&adults=1&s=67&unique_share_id=1e623ba5-133a-4c05-b1c9-4ac721a40a6d"
  },
  galleryTitle: "Squamish Retreat With The Best View! - AceHost",
  photoAltPrefix: "Squamish Retreat With The Best View! - AceHost",
};

export default listing;
