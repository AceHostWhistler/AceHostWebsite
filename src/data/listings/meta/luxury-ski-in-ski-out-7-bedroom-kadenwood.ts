import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "luxury-ski-in-ski-out-7-bedroom-kadenwood",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1790728085/production/69c579abb700542380959599/egvokpumezccn3gehaok.jpg"],
  seo: {
    title: "The Mountaintop | Kadenwood Ski In Ski Out | Views - AceHost",
    description: "Set high above Creekside in exclusive Kadenwood, The Mountaintop is a 7,500 sq. ft. ski-in/ski-out estate designed for groups of 16 or more. The home offers panoramic mountain views, seven bedrooms, a chef's kitchen and exceptional entertaining spaces. After skiing, relax in the private hot tub, extra-large outdoor sauna or steam room, then gather around the fire pits, wet bar, ping-pong table or two 90-inch TVs. Private Kadenwood Gondola access makes reaching Creekside effortless.",
  },
  header:   {
      "title": "The Mountaintop | Kadenwood Ski In Ski Out | Views",
      "guests": 16,
      "bedrooms": 7,
      "bathrooms": 6.5,
      "priceRange": "$6,500-$9,000+ per night. $8,000-$10,000+ in winter. $14,900-$19,000 for Christmas/NYE.",
      "beds": 8,
      "airbnbLink": "https://www.airbnb.ca/rooms/1599369454342102375?guests=1&adults=1&s=67&unique_share_id=07a4f082-1dec-4a06-bf97-05638b3b71ef"
  },
  galleryTitle: "The Mountaintop | Kadenwood Ski In Ski Out | Views",
  photoAltPrefix: "The Mountaintop in Kadenwood",
  vimeoVideoId: "1174594797",
  vimeoTitle: "2919 Heritage Peaks Trail - Mountaintop Kadenwood - AceHost",
  vimeoHostedSrc: "/videos/mountaintop-tour.mp4",
};

export default listing;
