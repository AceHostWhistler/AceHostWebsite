import type { ListingData } from "../types";

export const HEARTHSTONE_COVER =
  "https://assets.guesty.com/image/upload/w_1600,q_auto/v1795033212/production/69c579abb700542380959599/g4vnnaxra0sz3zgmgbkn.jpg";

const listing: ListingData = {
  slug: "whistler-village-penthouse",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1795033212/production/69c579abb700542380959599/g4vnnaxra0sz3zgmgbkn.jpg"],
  seo: {
    title: "Whistler Village Penthouse 4-Bed - Ski in Ski out | AceHost",
    description:
      "Hearthstone Lodge penthouse with private balcony hot tub, wood-burning fireplace, log beams, and steps-from-gondola access in the heart of Whistler Village.",
  },
  header: {
    title: "Whistler Village Penthouse 4-Bed - Ski in Ski out",
    guests: 7,
    bedrooms: 2,
    bathrooms: 2,
    priceRange: "Nightly Price Range: $450-$1,700",
    winterPrice: "$700-$1,100+ Nightly | Winter",
    holidayPrice: "$1,300-$1,700+ Nightly | Christmas & NY",
    airbnbLink:
      "https://www.airbnb.ca/rooms/1471251206220643818?guests=1&adults=1&s=67&unique_share_id=0ec28644-49fa-4b63-9276-7e5f5c6a1153",
  },
  galleryTitle: "Hearthstone Lodge Penthouse",
  photoAltPrefix: "Hearthstone Lodge Whistler Village",
};

export default listing;
