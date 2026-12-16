import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "chalet-la-forja-kadenwood",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1790535475/production/69c579abb700542380959599/la8vtczwgdtidb0ukavx.jpg"],
  seo: {
    title: "Chalet La Forja - Ski in Ski out Kadenwood Estate | AceHost",
    description: "Welcome to Chalet La Forja in Kadenwood, one of Whistler’s most prestigious luxury rentals. This 10,000+ sq. ft. ski-in/ski-out estate is designed for unforgettable family stays, with 9 bedrooms, expansive living spaces, a heated outdoor pool, hot tub, steam room, gym and private gondola access to Creekside. Perfect for one or two families wanting exceptional space, privacy and service. Housekeeping included every other day Daily Butler Included in Winter",
  },
  header:   {
      "title": "Chalet La Forja - Ski in Ski out Kadenwood Estate",
      "guests": 17,
      "bedrooms": 9,
      "bathrooms": 8,
      "priceRange": "$7,000-11,000+",
      "beds": 16,
      "winterPrice": "$8500-$11,000+ Nightly | Winter",
      "holidayPrice": "$16,000-$21,000+ Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/52655503?guests=1&adults=1&s=67&unique_share_id=f1bb5c2c-51f9-4a82-9aa4-670fb8caa71d"
  },
  galleryTitle: "Chalet La Forja",
  photoAltPrefix: "Chalet La Forja",
  galleryPreview: "mosaic",
  vimeoVideoId: "922794848",
  vimeoTitle: "Chalet La Forja Property Walkthrough",
  vimeoHostedSrc: "/videos/forja-tour.mp4",
};

export default listing;
