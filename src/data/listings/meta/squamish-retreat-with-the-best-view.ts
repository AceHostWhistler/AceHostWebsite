import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "squamish-retreat-with-the-best-view",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ece2693df70013935013/b0b165dd-1d87-4d-KI1Uk"],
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
