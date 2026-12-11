import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "two-cedars-kadenwood",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/v1780584893/production/69c579abb700542380959599/evvycvrtnnm9vp9ulrnh.jpg"],
  seo: {
    title: "Two Cedars - Ski in-Ski out, Kadenwood Estate | AceHost",
    description:
      "Welcome to Two Cedars, a one-of-a-kind architectural masterpiece in Whistler’s prestigious Kadenwood neighbourhood. Designed by OpenSpace, this striking modern chalet blends dramatic mountain architecture, warm natural materials, soaring spaces, and refined luxury in a way rarely found in vacation rentals. Sleeps 17 with ski-in/ski-out access and private Kadenwood Gondola service to Creekside. Daily Butler Included in Winter",
  },
  header: {
    title: "Two Cedars - Ski in-Ski out, Kadenwood Estate",
    guests: 17,
    bedrooms: 7,
    bathrooms: 8.5,
    priceRange: "$6,500-$9,500+ per night ",
    beds: 12,
    winterPrice: "$8,500-$10,000+ Nightly | Winter",
    holidayPrice:
      "$17,500-$21,000+ Nightly | Christmas & NY",
    airbnbLink:
      "https://www.airbnb.ca/rooms/666613336620375768?guests=1&adults=1&s=67&unique_share_id=0d8a1725-cb02-487a-a033-7cc2940692e4",
  },
  galleryTitle: "Two Cedars",
  photoAltPrefix: "Two Cedars",
  vimeoVideoId: "1224014246",
  vimeoTitle: "Two Cedars Summer Video",
  vimeoHostedSrc: "/videos/two-cedars-tour.mp4",
};

export default listing;
