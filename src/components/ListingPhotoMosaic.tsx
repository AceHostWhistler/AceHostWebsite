import React from "react";
import Image from "next/image";
import { Grid3x3 } from "lucide-react";
import { listingColumnClass } from "@/lib/editorialPropertyLayout";

export const MOSAIC_PREVIEW_COUNT = 9;
export const MOSAIC_MOBILE_PREVIEW_COUNT = 6;

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZCIgeDI9IjAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2U3ZTVlMCIgLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmNWZjZjkiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmFkKSIgLz48L3N2Zz4=";

interface ListingPhotoMosaicProps {
  photos: string[];
  altPrefix: string;
  /** Per-photo alt text (e.g. Guesty captions); falls back to "altPrefix N". */
  alts?: string[];
  onPhotoClick: (index: number) => void;
  onViewAll: () => void;
  /** "View all N photos" / "+N more" in another language. */
  viewAllLabel?: (count: number) => string;
  moreLabel?: (count: number) => string;
}

export default function ListingPhotoMosaic({
  photos,
  altPrefix,
  alts,
  onPhotoClick,
  onViewAll,
  viewAllLabel = (n) => `View all ${n} photos`,
  moreLabel = (n) => `+${n} more`,
}: ListingPhotoMosaicProps) {
  const preview = photos.slice(0, MOSAIC_PREVIEW_COUNT);
  const extraCount = Math.max(photos.length - MOSAIC_PREVIEW_COUNT, 0);

  return (
    <div
      className={`${listingColumnClass} mb-10 w-full sm:mb-14`}
      id="photos"
    >
      <div className="relative overflow-hidden border border-black bg-stone-200">
        <div className="grid grid-cols-2 gap-[3px] sm:grid-cols-3">
          {preview.map((photo, index) => {
            const isOverflowTile =
              extraCount > 0 && index === MOSAIC_PREVIEW_COUNT - 1;
            return (
              <button
                key={`${photo}-${index}`}
                type="button"
                onClick={() =>
                  isOverflowTile ? onViewAll() : onPhotoClick(index)
                }
                className={`group relative aspect-[3/2] overflow-hidden bg-stone-100 ${
                  index >= MOSAIC_MOBILE_PREVIEW_COUNT ? "hidden sm:block" : ""
                }`}
                aria-label={
                  isOverflowTile
                    ? viewAllLabel(photos.length)
                    : `${altPrefix} photo ${index + 1}`
                }
              >
                <Image
                  src={photo}
                  alt={alts?.[index] || `${altPrefix} ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  priority={index < 3}
                  quality={index < 3 ? 85 : 75}
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                />
                {isOverflowTile ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-stone-950/45 text-[12px] font-semibold tracking-tight text-white sm:text-[13px]">
                    {moreLabel(extraCount)}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-2 border border-black bg-white px-3 py-1.5 text-[11px] font-semibold tracking-tight text-stone-950 shadow-sm transition-colors hover:bg-stone-50 sm:bottom-4 sm:right-4 sm:px-3.5 sm:py-2 sm:text-[12px]"
        >
          <Grid3x3 className="h-3.5 w-3.5" aria-hidden="true" />
          {viewAllLabel(photos.length)}
        </button>
      </div>
    </div>
  );
}
