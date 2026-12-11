import type { ListingData } from "../types";

export const FALCON_COVER = "https://assets.guesty.com/image/upload/w_1600,q_auto/v1794973249/production/69c579abb700542380959599/vm0jmnf0lmtr6fmokg2t.jpg";

// Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
export const FALCON_PHOTOS = [FALCON_COVER];

const listing: ListingData = {
  slug: "falcon-blueberry-drive",
  photos: FALCON_PHOTOS,
  seo: {
    title: "Falcon | Whistler Village Chalet | Hot tub + Sauna - AceHost",
    description: "Welcome to Falcon, a spacious 7-bedroom Whistler chalet in prestigious Blueberry Hill, minutes from Whistler Village and the slopes. Designed for families and groups of up to 15, the home features a large indoor dining table seating 14, mountain views, a wood-burning fireplace, central A/C, outdoor sauna, private hot tub and large deck. Walk the Valley Trail to the Village in about 25 minutes, drive in 3 to 4 minutes, or take the Route 6 bus from a stop, steps away.",
  },
  header:   {
      "title": "Falcon | Whistler Village Chalet | Hot tub + Sauna",
      "guests": 15,
      "bedrooms": 7,
      "bathrooms": 3.5,
      "priceRange": "Nightly Price Range: $1,300-$3,500+",
      "beds": 9,
      "winterPrice": "$2,000-$3,500+ Nightly | Winter",
      "holidayPrice": "$4,000-$7,200+ Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/18060329?preview_for_ml=true&source_impression_id=p3_1684112119_tL0LL7QnYLFGOCBI",
      "contactLink": "/contact"
  },
  galleryTitle: "Falcon | Whistler Village Chalet | Hot tub + Sauna",
  photoAltPrefix: "Falcon",
};

export default listing;
