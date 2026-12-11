/** Gallery photos for Bedora Place, West Vancouver. Cover is first. */

const PHOTO_DIR = "/photos/properties/worldwide/Bedora Place";

export const BEDORA_PLACE_COVER =
  `${PHOTO_DIR}/18 - 20260502 A7M4 01 A1_07454.jpg`;

// Fallback cover only: the gallery comes from Guesty (src/lib/guesty/listingMedia.ts).
export const BEDORA_PLACE_PHOTOS: string[] = [BEDORA_PLACE_COVER];

