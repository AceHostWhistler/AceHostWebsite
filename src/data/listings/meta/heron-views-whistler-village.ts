import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "heron-views-whistler-village",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1790556274/production/69c579abb700542380959599/m1bziawjt1pow4dpvnjw.jpg"],
  seo: {
    title: "Heron Views | Whistler Village | Stunning Views - AceHost",
    description: "Welcome to Heron Views, a 7,800 sq. ft. traditional log chalet in prestigious Blueberry Hill, with sweeping views across Whistler Golf Course toward Whistler and Blackcomb mountains. Just a 3 to 4 minute drive from the Village and ski lifts, or a scenic walk along the Valley Trail, the home combines privacy with convenience. Enjoy two expansive decks, summer air conditioning, a 14-person hot tub, fire pit, theatre room, wet bar and generous living spaces for families and groups.",
  },
  header: {
    title: "Heron Views | Whistler Village | Stunning Views",
    guests: 11,
    bedrooms: 5,
    beds: 6,
    bathrooms: 5.5,
    priceRange: "$1,200-$3,500 per night",
    holidayPrice: "$4,000-$6,800+ Nightly | Christmas & NY",
    airbnbLink:
      "https://www.airbnb.ca/rooms/1168163637007998550?guests=1&adults=1&s=67&unique_share_id=8227e964-920d-4bc0-8073-13043963151f",
  },
  galleryTitle: "Heron Views",
  photoAltPrefix: "Heron Views",
};

export default listing;
