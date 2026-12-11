import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "luxe-cozy-3-bed-whistler-village",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["/photos/properties/Cozy Luxe 3-Bed in Whistler Village/01-1 4668 Blackcomb Way 01-Edit.jpg"],
  seo: {
    title: "Blackcomb Pines | Luxe 3-Bedroom | Blackcomb - AceHost",
    description: "Experience Whistler luxury in this stunning 3-bedroom, 2.5-bathroom townhome in Blackcomb. This end unit offers an ideal mountain retreat with easy access to trails and a ski-in location for the perfect getaway. Sleeps 6 guests.",
  },
  header:   {
      "title": "Blackcomb Pines | Luxe 3-Bedroom | Blackcomb",
      "guests": 6,
      "bedrooms": 3,
      "bathrooms": 2.5,
      "priceRange": "$750-$2,200+ per night",
      "beds": 4,
      "winterPrice": "$750-$1,500+ Nightly | Winter",
      "holidayPrice": "$1,800-$2,200+ Nightly | Christmas & NY",
      "airbnbLink": "https://www.airbnb.ca/rooms/1249285355870765792?guests=1&adults=1&s=67&unique_share_id=dcc074b1-0fe5-477a-bc67-701bc6736b13",
      "contactLink": "/contact"
  },
  galleryTitle: "Blackcomb Pines | Luxe 3-Bedroom | Blackcomb",
  photoAltPrefix: "Blackcomb Pines",
};

export default listing;
