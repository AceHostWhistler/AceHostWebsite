import type { ListingData } from "../types";

const listing: ListingData = {
  slug: "whistler-village-views-luxury-2-5-bedroom",
  // Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
  photos: ["https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7edc6b6251600131cbaa6/846b5e3f-a04b-4d-TbM-C"],
  seo: {
    title: "Tyndall - Luxury 2 bedroom, Main Whistler Village - AceHost",
    description: "Freshly renovated 2.5-bedroom Tyndall Stone Lodge retreat overlooking Olympic Plaza. King bed in the master, queen bottom bunk and single top bunk in bedroom 2, A/C, in-suite laundry, pool and hot tub, guaranteed underground parking, and walk to gondolas.",
  },
  header:   {
      "title": "Tyndall - Luxury 2 bedroom, Main Whistler Village",
      "guests": 6,
      "bedrooms": 2.5,
      "bathrooms": 2,
      "beds": 4,
      priceRange: "Nightly Price Range: $400-$1,150+",
      winterPrice: "$600-$900+ Nightly | Winter",
      holidayPrice: "$900-$1,150+ Nightly | Christmas & NY",
      airbnbLink:
        "https://www.airbnb.ca/rooms/50025973?guests=1&adults=1&s=67&unique_share_id=04ceb090-1b8e-4e32-972f-d616b380a0a8",
  },
  galleryTitle: "Tyndall Stone Lodge",
  photoAltPrefix: "Tyndall Stone Lodge",
};

export default listing;
