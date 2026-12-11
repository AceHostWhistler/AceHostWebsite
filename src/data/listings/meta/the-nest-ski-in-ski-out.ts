import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "the-nest-ski-in-ski-out",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7eddb5662030013a49fd8/46d7502c-ffed-46-RghO-"],
  seo: {
    title: "The Nest | Ski-In-Out | 5BR | Prime Spot | Hot Tub",
    description: "Welcome to The Nest, a newly renovated 5-bedroom mountain home in Whistler’s peaceful Nordic neighbourhood, ideally positioned between Creekside and Whistler Village. Enjoy mountain views, beautiful sunsets, spacious living areas, high-end furnishings and a private hot tub after a day on the slopes. Ski access is only a short walk away, with the option to ski back toward the home, while Creekside Village, restaurants, cafés, groceries and the gondola are just a few minutes away by car.",
  },
  header:   {
      "title": "The Nest | Ski-In-Out | 5BR | Prime Spot | Hot Tub",
      "guests": 11,
      "bedrooms": 5,
      "bathrooms": 4.5,
      "beds": 7,
      "priceRange": "Monthly Price Range: $18,000-$29,000",
      "airbnbLink": "https://www.airbnb.ca/rooms/763259660349118016?guests=1&adults=1&s=67&unique_share_id=b5240c14-ecb8-4f5a-9c3c-f3861874c7e0"
  },
  galleryTitle: "The Nest | Ski-In-Out | 5BR | Prime Spot | Hot Tub",
  photoAltPrefix: "The Nest | Ski-In-Out | 5BR | Prime Spot | Hot Tub",
};

export default listing;
