import type { ListingData } from "../types";

const base = "/photos/properties/Northlands Symphony 29";

export const NORTHLANDS_SYMPHONY_COVER = `${base}/Symphony snow 3.jpg`;

const listing: ListingData = {
  slug: "northlands-walk-to-village-slopes-luxury-4-bed",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["/photos/properties/Northlands Symphony 29/Symphony snow 3.jpg"],
  seo: {
    title: "Symphony - Walk to village & slopes - Luxury 4-bed | AceHost",
    description:
      "Unique 3-level townhome-style retreat in Whistler Village with 2 bedrooms, 4 beds, 3 full bathrooms, shared hot tub, private exterior entrance, and free underground parking.",
  },
  header: {
    title: "Symphony - Walk to village & slopes - Luxury 4-bed",
    guests: 6,
    bedrooms: 2,
    bathrooms: 3,
    priceRange: "$500-1200 in summer",
    beds: 4,
    winterPrice: "$750-1500 in winter",
    holidayPrice: "$2500-3500+ for Christmas/NYE",
    airbnbLink:
      "https://www.airbnb.ca/rooms/1566952897757488737?guests=1&adults=1&s=67&unique_share_id=70d8a9c5-be29-49cb-a1de-03c1e0ec667b",
  },
  galleryTitle: "Symphony - Walk to village & slopes",
  photoAltPrefix: "Symphony Whistler Village",
};

export default listing;
