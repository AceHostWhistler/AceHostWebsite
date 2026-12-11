import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "panoramic-estate-kadenwood",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee02b6251600131cc3cc/fd5cb387-6d76-47-m1S6P"],
  seo: {
    title: "Panoramic Estate | Kadenwood | Ski In Ski Out - AceHost",
    description: "Welcome to Panoramic Estate in Kadenwood, a true Whistler-style luxury log chalet with soaring timber ceilings, warm wood finishes, stone fireplaces and incredible mountain views. This expansive 8-bedroom ski-in/ski-out home is perfect for families and groups, with multiple living spaces, large outdoor decks, a private elevator, hot tub, sauna and media room, all surrounded by the peaceful mountain setting of exclusive Kadenwood.",
  },
  header:   {
      "title": "Panoramic Estate | Kadenwood | Ski In Ski Out",
      "guests": 17,
      "bedrooms": 8,
      "bathrooms": 7,
      "beds": 11,
      "priceRange": "$5,800-$9,000+ per night",
      "winterPrice": "$8,500-$10,000+ | Winter",
      "holidayPrice": "$16,000+ Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1104637821836596397?guests=1&adults=1&s=67&unique_share_id=67164555-993c-40dc-b188-23ffe0755654"
  },
  galleryTitle: "Panoramic Estate",
  photoAltPrefix: "Panoramic Estate",
};

export default listing;
