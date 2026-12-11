/**
 * Cotswolds photos now come from Guesty. These lists keep only the cover as a
 * fallback.
 */
export const COTSWOLDS_COVER = "/photos/properties/Cotswolds UK - Soho Farm House/224A8292.jpg";
export const COTSWOLDS_COVER_GALLERY = "/high-quality/cotswolds-gallery/224A8292.webp";
export const COTSWOLDS_COVER_FULL = "/high-quality/cotswolds-full/224A8292.webp";

export const COTSWOLDS_PHOTOS: string[] = [COTSWOLDS_COVER];

export const COTSWOLDS_GALLERY_PHOTOS: string[] = [COTSWOLDS_COVER_GALLERY];

export const COTSWOLDS_FULL_PHOTOS: string[] = [COTSWOLDS_COVER_FULL];

export function getCotswoldsGallerySrc(originalPath: string): string {
  const filename = originalPath.split("/").pop() ?? "";
  const baseName = filename.replace(/\.[^.]+$/, "");
  return `/high-quality/cotswolds-gallery/${baseName}.webp`;
}

export function getCotswoldsFullSrc(originalPath: string): string {
  const filename = originalPath.split("/").pop() ?? "";
  const baseName = filename.replace(/\.[^.]+$/, "");
  return `/high-quality/cotswolds-full/${baseName}.webp`;
}
