import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "whistler-village-penthouse-3-bdr-walk-to-ski",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["/optimized/303-Tyndall-Lodge/new-cover.jpg"],
  seo: {
    title: "Whistler Village Penthouse - 3 BDR - Walk to Ski - AceHost",
    description: "Penthouse in Tyndall Lodge in the heart of Whistler Village. 3 sleeping areas, 5 beds, 2 baths, loft bunk room, pool and hot tub access, and complimentary underground parking steps from Olympic Plaza.",
  },
  header:   {
      "title": "Whistler Village Penthouse - 3 BDR - Walk to Ski",
      "guests": 8,
      "bedrooms": 3,
      "bathrooms": 2,
      "priceRange": "$500-1200 per night in summer. $750-1500 in winter. $2500-3500+ for Christmas/NYE.",
      "beds": 5,
      "airbnbLink": "https://www.airbnb.ca/rooms/1595039212030139605?guests=1&adults=1&s=67&unique_share_id=dc75c08b-e1ae-46ae-8b17-0587b742fa45"
  },
  galleryTitle: "Whistler Village Penthouse",
  photoAltPrefix: "Whistler Village Penthouse",
};

export default listing;
