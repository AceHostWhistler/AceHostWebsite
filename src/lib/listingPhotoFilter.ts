const LISTING_IMAGE_EXT = /\.(avif|gif|jpe?g|png|webp)$/i;

/**
 * Drop placeholder or folder paths that are not actual image files.
 * Kept apart from optimizedPropertyPhotos so callers do not pull in its
 * photo manifest just to filter a list.
 */
export function filterListingPhotos(photos: readonly string[]): string[] {
  return photos.filter((src) =>
    LISTING_IMAGE_EXT.test((src.split("?")[0] ?? "").trim())
  );
}
