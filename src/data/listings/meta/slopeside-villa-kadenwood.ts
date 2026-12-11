import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "slopeside-villa-kadenwood",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ede6cfcd4e0014958e94/e42c1f81-64f3-4c-hP3vy"],
  seo: {
    title: "Slope Side Chalet | Ski-In/Out | Hot Tub | Views - AceHost",
    description: "Welcome to Slope Side Chalet in Kadenwood, a true Whistler luxury log chalet with exceptional ski-in/ski-out access directly beside the patio and ski room. Inside, soaring timber ceilings, warm wood finishes, heated stone floors, a grand fireplace and expansive windows create the classic alpine atmosphere. After a day on the mountain, unwind in the private outdoor hot tub, steam shower or home gym, with everything designed for an effortless and memorable Whistler stay with family and friends.",
  },
  header:   {
      "title": "Slope Side Chalet | Ski-In/Out | Hot Tub | Views",
      "guests": 16,
      "bedrooms": 7,
      "bathrooms": 7.5,
      "priceRange": "$2,600-$6,000 per night",
      "beds": 12,
      "winterPrice": "$4,500-$6,500+ Nightly | Winter",
      "holidayPrice": "$10,000+ Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/826226399590812184?guests=1&adults=1&s=67&unique_share_id=aab7fbd3-669a-461d-b913-c15cf257b4c0"
  },
  galleryTitle: "Slope Side Chalet | Ski-In/Out | Hot Tub | Views",
  photoAltPrefix: "Slope Side Chalet",
};

export default listing;
