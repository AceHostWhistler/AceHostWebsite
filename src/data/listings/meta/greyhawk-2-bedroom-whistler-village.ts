import type { ListingData } from "../types";

const base = "/photos/properties/Greyhawk 2 bedroom";

export const GREYHAWK_COVER = `${base}/Gemini_Generated_Image_czm77rczm77rczm7_cleaned.jpg`;

export const GREYHAWK_PHOTOS = [
  GREYHAWK_COVER,
  `${base}/Gemini_Generated_Image_rc6jsarc6jsarc6j_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_l7su6jl7su6jl7su_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_1megr61megr61meg_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_1qemmg1qemmg1qem_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_1y0ovs1y0ovs1y0o_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_4327134327134327_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_4d31ja4d31ja4d31_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_5ouhwl5ouhwl5ouh_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_7i6gnp7i6gnp7i6g_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_iyy80ciyy80ciyy8_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_k70gozk70gozk70g_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_l0f2bql0f2bql0f2_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_m71tvnm71tvnm71t_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_mbrln5mbrln5mbrl_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_r7no8nr7no8nr7no_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_t14tqvt14tqvt14t_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_t8uagot8uagot8ua_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_v4vk1ov4vk1ov4vk_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_xeejiexeejiexeej_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_xqh972xqh972xqh9_cleaned.jpg`,
  `${base}/Gemini_Generated_Image_xv1xo7xv1xo7xv1x_cleaned.jpg`,
];

const listing: ListingData = {
  slug: "greyhawk-2-bedroom-whistler-village",
  galleryPreserveOrder: true,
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
