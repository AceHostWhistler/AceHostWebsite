import type { ListingData } from "../types";

export const BLUEBERRY_306_COVER = "https://assets.guesty.com/f/A1SU01M8FTG7KNX6YX7J8DQB0NQJDN/v1";
export const BLUEBERRY_306_TITLE = "Luxury 4 Bedroom - Whistler Village - Blueberry";

// Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
export const BLUEBERRY_306_PHOTOS = [BLUEBERRY_306_COVER];

const listing: ListingData = {
  slug: "luxury-6-bedroom-whistler-village-blueberry",
  preferWebsiteCopy: true,
  photos: BLUEBERRY_306_PHOTOS,
  seo: {
    title: `${BLUEBERRY_306_TITLE} | AceHost`,
    description:
      "Welcome to this beautifully renovated 4-bedroom retreat in Whistler's peaceful Blueberry Hill neighbourhood. Designed with Restoration Hardware and Rove Concepts furnishings, the home sleeps 10 across 5 beds and offers forest views, premium Puffy mattresses, ski and bike storage, summer A/C, and free EV charging. Whistler Village, the ski lifts and nearby lakes are only a 3 to 4 minute drive away, combining a quiet residential setting with exceptionally convenient access for families and groups.",
  },
  header: {
    title: BLUEBERRY_306_TITLE,
    guests: 10,
    bedrooms: 4,
    bathrooms: 3,
    priceRange: "$750-1800 per night Summer",
    beds: 5,
    winterPrice: "$1200-2600 Nightly | Winter",
    holidayPrice: "$3500-6000 Nightly | Christmas & NY",
    airbnbLink:
      "https://www.airbnb.ca/rooms/1551638001847968788?guests=1&adults=1&s=67&unique_share_id=ff68258e-d89f-4493-8e79-fd85820e6872",
  },
  galleryTitle: BLUEBERRY_306_TITLE,
  photoAltPrefix: "Luxury 4 Bedroom Blueberry Hill Whistler",
};

export default listing;
