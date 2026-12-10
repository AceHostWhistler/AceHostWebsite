import type { ListingData } from "../types";

const base = "/photos/properties/Snowberry";

export const SNOWBERRY_COVER = `${base}/01.jpg`;

export const SNOWBERRY_PHOTOS = [
  SNOWBERRY_COVER,
  `${base}/02.jpg`,
  `${base}/03.jpg`,
  `${base}/04.jpg`,
  `${base}/05.jpg`,
  `${base}/06.jpg`,
  `${base}/07.jpg`,
  `${base}/08.jpg`,
  `${base}/09.jpg`,
  `${base}/10.jpg`,
  `${base}/11.jpg`,
  `${base}/12.jpg`,
  `${base}/13.jpg`,
  `${base}/14.jpg`,
  `${base}/15.jpg`,
  `${base}/16.jpg`,
  `${base}/17.jpg`,
  `${base}/18.jpg`,
  `${base}/19.jpg`,
  `${base}/20.jpg`,
  `${base}/21.jpg`,
];

const listing: ListingData = {
  slug: "snowberry-ski-in-blackcomb-benchlands",
  galleryPreserveOrder: true,
  photos: SNOWBERRY_PHOTOS,
  seo: {
    title: "Whistler Village Ski-In Ski-Out Luxury Getaway - AceHost",
    description:
      "Discover your home away from home in beautiful Whistler! Our cozy 2 bedroom, 2 bathroom home is perfect for your mountain adventure. Enjoy a fully equipped kitchen, comfortable bedrooms, and a warm living area with a wood-burning fireplace. Plus, you'll appreciate the convenience of secure underground parking and a private ground-floor patio.",
  },
  header: {
    title: "Whistler Village Ski-In Ski-Out Luxury Getaway",
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    beds: 2,
    priceRange:
      "Summer: $380-$950 | Winter: $500-$1,350 | Christmas/NYE: $1,500-$2,500+",
    winterPrice: "$500-$1,350 Nightly | Winter",
    holidayPrice: "$1,500-$2,500+ Nightly | Christmas & NY",
    airbnbLink:
      "https://www.airbnb.ca/rooms/887631006638330837?adults=1&s=67&unique_share_id=19f1adf9-1c64-44f6-9360-6b5a4ac08ef0",
    contactLink: "/contact",
  },
  galleryTitle: "Snowberry | Whistler Village Ski-In Ski-Out Luxury Getaway",
  photoAltPrefix: "Snowberry",
};

export default listing;
