import type { ListingData } from "../types";

export const GREYHAWK_COVER =
  "https://assets.guesty.com/f/A1SU01M99DV4HVFHHR60MGBHHEDSET/v1";

// Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
export const GREYHAWK_PHOTOS = [GREYHAWK_COVER];

const listing: ListingData = {
  slug: "greyhawk-2-bedroom-whistler-village",
  photos: GREYHAWK_PHOTOS,
  seo: {
    title: "Mountain Views | Whistler Village | Hot Tub - AceHost",
    description:
      "Soak in Greyhawk's shared hot tub with views of Whistler and Blackcomb, or warm up in the shared sauna after skiing. This 2-bedroom, 2-bathroom Blueberry Hill condo sleeps 8 with a king bed, 4 single bunk beds and a queen pullout sofa. Whistler Village is a short drive or a scenic 25 to 30 minute walk, and the bus stops just outside. A well-stocked kitchen, toiletries, seasonal AC and 1 parking spot are included.",
  },
  header: {
    title: "Mountain Views | Whistler Village | Hot Tub",
    guests: 8,
    bedrooms: 2,
    bathrooms: 2,
    beds: 6,
    priceRange: "$320-$1,170 per night",
    airbnbLink:
      "https://www.airbnb.ca/rooms/1829220321861568525?adults=1&s=67&unique_share_id=b16895db-b9c7-4ba1-8d9f-d0e0c861ce0b",
    contactLink: "/contact",
  },
  galleryTitle: "Greyhawk | Mountain Views | Whistler Village | Hot Tub",
  photoAltPrefix: "Greyhawk",
};

export default listing;
