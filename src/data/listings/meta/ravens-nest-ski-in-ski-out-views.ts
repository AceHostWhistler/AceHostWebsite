import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "ravens-nest-ski-in-ski-out-views",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["/photos/properties/Raven_s Nest 3-Bedroom/20241125 A7M3 01 A1_05349.jpg"],
  seo: {
    title: "Raven Nest | Ski-In Ski-Out | Hot Tub | Views - AceHost",
    description: "Welcome to Raven's Nest, a beautifully renovated Whistler chalet with breathtaking mountain views, 3 King bedrooms and an additional King-bed den. Enjoy ski-in/ski-out access via a short walk to the run, then return to your private hot tub on the upper deck off the living room. A sauna, gas fireplace, premium kitchen and Sonos sound complete the mountain retreat, with Whistler Village close by for dining, shopping and après.",
  },
  header:   {
      "title": "Raven Nest | Ski-In Ski-Out | Hot Tub | Views",
      "guests": 8,
      "bedrooms": 4,
      "beds": 4,
      "bathrooms": 3.5,
      "priceRange": "$2,000-$3,500 per night",
      "holidayPrice": "$3,000-$4,500 Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1300258964918876012?guests=1&adults=1&s=67&unique_share_id=d7c3a27e-f05e-498b-a7dd-da59b54af9bf"
  },
  galleryTitle: "Raven Nest | Ski-In Ski-Out | Hot Tub | Views",
  photoAltPrefix: "Raven's Nest",
};

export default listing;
