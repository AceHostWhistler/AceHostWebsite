import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "timbervue-luxury-ski-in-ski-out-kadenwood",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["/photos/properties/Timber Haven John Harris/Drone Timber cover snow 2.png"],
  seo: {
    title: "TimberVue - Luxury Ski in Ski out - Kadenwood - AceHost",
    description: "Wake up to sweeping mountain views at TimberVue, your private 8-bedroom Kadenwood estate. Enjoy ski-in/ski-out access, a private hot tub, access to Kadenwood's private gondola, and beautifully furnished spaces for gathering or unwinding. A beautiful, brand-new custom wood dining table is the centerpiece of the room and comfortably seats up to 14 guests, with extra seating at the bar top.",
  },
  header:   {
      "title": "TimberVue - Luxury Ski in Ski out - Kadenwood",
      "guests": 16,
      "bedrooms": 8,
      "bathrooms": 6.5,
      "priceRange": "$4000-$9,000+ per night",
      "beds": 11,
      "winterPrice": "$6500-$9000+ Nightly | Winter",
      "holidayPrice": "$12,000-$16,500 Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1684937418405220715?guests=1&adults=1&s=67&unique_share_id=07a60c93-180c-4b37-be0a-dd512adb2808"
  },
  galleryTitle: "TimberVue - Luxury Ski in Ski out - Kadenwood",
  photoAltPrefix: "TimberVue - Luxury Ski in Ski out - Kadenwood - AceHost",
};

export default listing;
