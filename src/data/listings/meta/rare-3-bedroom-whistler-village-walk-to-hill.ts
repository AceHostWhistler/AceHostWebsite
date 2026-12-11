import type { ListingData } from "../types";

export const GRANITE_COURT_COVER = "https://assets.guesty.com/image/upload/w_1600,q_auto/v1794611625/production/69c579abb700542380959599/wfiihetrysberwwde6t9.jpg";

// Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
export const GRANITE_COURT_PHOTOS = [GRANITE_COURT_COVER];

const listing: ListingData = {
  slug: "rare-3-bedroom-whistler-village-walk-to-hill",
  photos: GRANITE_COURT_PHOTOS,
  seo: {
    title: "3-BDRM | Whistler Village | Walk to Hill | Hot Tub",
    description: "A rare Whistler Village chalet with the space and privacy of a home, just steps from restaurants, shops and the mountain. Sleeps 8 with 2 king beds, a queen in bedroom 2, a queen sofa bed, a private hot tub, and two guaranteed underground parking stalls.",
  },
  header:   {
      "title": "3-BDRM | Whistler Village | Walk to Hill | Hot Tub",
      "guests": 8,
      "bedrooms": 3,
      "bathrooms": 3,
      "priceRange": "$450-1450 per night Summer",
      "beds": 4,
      "winterPrice": "$750-1600 Nightly | Winter",
      "holidayPrice": "$2000-3400 Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1565322561889624431?guests=1&adults=1&s=67&unique_share_id=bcb85131-d1b0-4d39-9975-7580fd94a5d9"
  },
  galleryTitle: "3-BDRM | Whistler Village | Walk to Hill | Hot Tub",
  photoAltPrefix: "3-BDRM | Whistler Village | Walk to Hill | Hot Tub",
};

export default listing;
