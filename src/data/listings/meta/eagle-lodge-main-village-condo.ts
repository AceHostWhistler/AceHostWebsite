import type { ListingData } from "../types";

export const EAGLE_LODGE_COVER = "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792473996/production/69c579abb700542380959599/ueuurmmintesdpwm1rdz.jpg";

const AIRBNB_LINK =
  "https://www.airbnb.ca/rooms/1776955453586628651?guests=1&adults=1&s=67&unique_share_id=d783b88f-c389-425b-9d1e-371e0ddde809";

const listing: ListingData = {
  slug: "eagle-lodge-main-village-condo",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1792473996/production/69c579abb700542380959599/ueuurmmintesdpwm1rdz.jpg"],
  seo: {
    title: "Eagle Lodge | Main Village Condo | Walk to Lifts | Free Parking - AceHost",
    description:
      "Stay in the centre of Whistler Village at this renovated 1-bedroom Eagle Lodge condo. Walk about 7 minutes to the gondolas. Brand-new shared hot tub and gym, king bed, sofa bed, full kitchen, gas fireplace, private balcony and free underground parking.",
  },
  header: {
    title: "Eagle Lodge | Main Village Condo | Walk to Lifts | Free Parking",
    guests: 4,
    bedrooms: 1,
    beds: 2,
    bathrooms: 1,
    priceRange: "$200-$900 per night",
    airbnbLink: AIRBNB_LINK,
  },
  galleryTitle: "Eagle Lodge 238",
  photoAltPrefix: "Eagle Lodge Whistler Village condo",
};

export default listing;
