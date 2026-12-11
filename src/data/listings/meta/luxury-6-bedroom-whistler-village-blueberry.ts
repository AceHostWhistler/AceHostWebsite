import type { ListingData } from "../types";

const base = "/photos/properties/Luxury 6-Bedroom | Whistler Village | Blueberry";

export const BLUEBERRY_306_COVER = `${base}/New cover blueberry snow best.jpg`;

// Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
export const BLUEBERRY_306_PHOTOS = [BLUEBERRY_306_COVER];

const listing: ListingData = {
  slug: "luxury-6-bedroom-whistler-village-blueberry",
  photos: BLUEBERRY_306_PHOTOS,
  seo: {
    title: "Luxury 6-Bedroom - Whistler Village - Blueberry",
    description:
      "Welcome to this beautifully renovated 6-bedroom retreat in Whistler's peaceful Blueberry Hill neighbourhood. Designed with Restoration Hardware and Rove Concepts furnishings, the home sleeps 12 across 10 beds and offers forest views, premium Puffy mattresses, ski and bike storage, summer A/C, and free EV charging. Whistler Village, the ski lifts and nearby lakes are only a 3 to 4 minute drive away, combining a quiet residential setting with exceptionally convenient access for families and groups.",
  },
  header:   {
      "title": "Luxury 6-Bedroom - Whistler Village - Blueberry",
      "guests": 12,
      "bedrooms": 6,
      "bathrooms": 3,
      "priceRange": "$750-1800 per night Summer",
      "beds": 10,
      "winterPrice": "$1200-2600 Nightly | Winter",
      "holidayPrice": "$3500-6000 Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1551638001847968788?guests=1&adults=1&s=67&unique_share_id=ff68258e-d89f-4493-8e79-fd85820e6872"
  },
  galleryTitle: "Luxury 6-Bedroom - Whistler Village - Blueberry",
  photoAltPrefix: "Luxury 6-Bedroom - Whistler Village - Blueberry",
};

export default listing;
