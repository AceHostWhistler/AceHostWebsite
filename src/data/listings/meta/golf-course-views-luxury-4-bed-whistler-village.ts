import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "golf-course-views-luxury-4-bed-whistler-village",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee39c00b65001421d9cd/d36c96bd-0e32-46-BFrgX"],
  seo: {
    title: "Nicklaus North | 4-Bedroom Chalet | Golf Course Views - AceHost",
    description: "Nicklaus North 4-bedroom chalet with golf course views of Hole 14. Sleeps 8 guests with 6 beds and 3.5 bathrooms. Private hot tub, media room, wood-burning fireplace, and chef's kitchen.",
  },
  header:   {
      "title": "Nicklaus North | 4-Bedroom Chalet | Golf Course Views",
      "guests": 8,
      "bedrooms": 4,
      "bathrooms": 3.5,
      "priceRange": "$750-1500 per night Summer",
      "beds": 6,
      "winterPrice": "$1200-2000 Nightly | Winter",
      "holidayPrice": "$3500-5000 Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1493522257280258231?guests=1&adults=1&s=67&unique_share_id=d98beea7-9f12-4195-8af6-52e4aa1a94cd"
  },
  galleryTitle: "Nicklaus North | 4-Bedroom Chalet | Golf Course Views",
  photoAltPrefix: "Nicklaus North 4-Bedroom Chalet",
};

export default listing;
