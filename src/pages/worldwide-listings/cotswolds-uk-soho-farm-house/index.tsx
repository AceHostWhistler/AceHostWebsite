import React, { useCallback, useState, useEffect } from "react";
import { blockGalleryTouchPropagation, usePhotoSwipeNavigation } from "@/hooks/usePhotoSwipeNavigation";
import Head from "next/head";
import Image from "next/image";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { X } from "lucide-react";
import PropertyHeaderEditorial from "@/components/PropertyHeaderEditorial";
import ListingPhotoMosaic from "@/components/ListingPhotoMosaic";
import { ListingWriteup } from "@/components/listingWriteup";
import cotswoldsWriteup from "@/data/worldwideWriteups/cotswolds-uk-soho-farm-house";
import {
  editorialGalleryGridClass,
  editorialGalleryImageSizes,
  editorialGalleryModalTileClass,
  editorialGalleryModalWrapperClass,
  editorialMainClass,
} from "@/lib/editorialPropertyLayout";
import { getWorldwideAmenities } from "@/data/worldwideAmenities";
import { airbnbButtonLg } from "@/lib/airbnbButtonStyles";
import {
  COTSWOLDS_COVER,
  COTSWOLDS_COVER_GALLERY,
  COTSWOLDS_FULL_PHOTOS,
  COTSWOLDS_GALLERY_PHOTOS,
  COTSWOLDS_PHOTOS,
} from "@/data/cotswoldsPhotos";
import { GuestyMediaProvider } from "@/components/listingWriteup";
import {
  guestyOptimizedPath,
  guestyPhotoAlt,
  guestyShareImageUrl,
  type GuestyListingMedia,
} from "@/lib/guesty/media";

const LISTING_PATH = "/worldwide-listings/cotswolds-uk-soho-farm-house";

const COVER = COTSWOLDS_COVER_GALLERY;
const BLUR_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZCIgeDI9IjAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2U1ZTdlYiIgLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmM2Y0ZjYiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmFkKSIgLz48L3N2Zz4=";
const AIRBNB_LINK =
  "https://www.airbnb.ca/rooms/1414129878809697902?guests=1&adults=1&s=67&unique_share_id=ba3bff7b-bc57-416c-bcd6-96b0943cfe51";

interface CotswoldsPageProps {
  photos: string[];
  galleryPhotos: string[];
  fullPhotos: string[];
  /** Photos and bed layout from Guesty (source of truth when present). */
  guesty: GuestyListingMedia | null;
}

const CotswoldsUKSohoFarmHouse = ({
  photos = COTSWOLDS_PHOTOS,
  galleryPhotos = COTSWOLDS_GALLERY_PHOTOS,
  fullPhotos = COTSWOLDS_FULL_PHOTOS,
  guesty = null,
}: CotswoldsPageProps) => {
  const photoAlt = (index: number) =>
    guesty
      ? guestyPhotoAlt(guesty, index, "Cotswolds UK - Soho Farm House photo")
      : `Cotswolds UK - Soho Farm House photo ${index + 1}`;
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);

  const handlePhotoClick = (index: number) => {
    setIsImageLoading(true);
    setSelectedPhotoIndex(index);
  };

  const closeFullScreenPhoto = () => {
    setSelectedPhotoIndex(null);
  };

  const handleImageLoad = () => {
    setIsImageLoading(false);
  };

  const navigatePhoto = (direction: "prev" | "next") => {
    if (selectedPhotoIndex === null) return;

    setIsImageLoading(true);
    
    let newIndex;
    if (direction === "prev") {
      newIndex = selectedPhotoIndex === 0 ? photos.length - 1 : selectedPhotoIndex - 1;
    } else {
      newIndex = selectedPhotoIndex === photos.length - 1 ? 0 : selectedPhotoIndex + 1;
    }
    
    setSelectedPhotoIndex(newIndex);
  };

  const goToNextPhoto = useCallback(() => {
    setIsImageLoading(true);
    setSelectedPhotoIndex((current) => {
      if (current === null) return null;
      return current === photos.length - 1 ? 0 : current + 1;
    });
  }, [photos.length]);

  const goToPrevPhoto = useCallback(() => {
    setIsImageLoading(true);
    setSelectedPhotoIndex((current) => {
      if (current === null) return null;
      return current === 0 ? photos.length - 1 : current - 1;
    });
  }, [photos.length]);
  const { handleTouchStart, handleTouchMove, handleTouchEnd, handleTouchCancel } =
    usePhotoSwipeNavigation(goToNextPhoto, goToPrevPhoto);

  // Close full screen view when all photos modal is closed
  const closeAllPhotos = () => {
    setShowAllPhotos(false);
    setSelectedPhotoIndex(null);
  };

  const openGallery = () => {
    setShowAllPhotos(true);
    setSelectedPhotoIndex(null);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!showAllPhotos && selectedPhotoIndex === null) return;
    
    if (e.key === "ArrowRight") {
      navigatePhoto("next");
    } else if (e.key === "ArrowLeft") {
      navigatePhoto("prev");
    } else if (e.key === "Escape") {
      if (selectedPhotoIndex !== null) {
        closeFullScreenPhoto();
      } else if (showAllPhotos) {
        closeAllPhotos();
      }
    }
  };

  // Event listeners for keyboard navigation
  React.useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [showAllPhotos, selectedPhotoIndex]);

  return (
    <>
      <Head>
        <title>Luxury Retreat Near Soho Farmhouse | Pool &amp; Tennis · Brandy&apos;s Farmhouse</title>
        <meta
          name="description"
          content="Brandy's Farmhouse is a private stone estate in the Cotswolds, just 4 minutes by car from Soho Farmhouse. Heated pool, tennis court, outdoor spa, and a step-free separate suite. Sleeps 15 across 8 bedrooms."
        />
        {/* Preload hero gallery image for faster first paint */}
        {guesty ? null : (
          <link rel="preload" href={COVER} as="image" type="image/webp" />
        )}
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          {/* Header with Property Info */}
          <PropertyHeaderEditorial
            title="Brandy's Farmhouse | Luxury Retreat Near Soho Farmhouse | Pool & Tennis"
            guests={guesty?.accommodates ?? 15}
            bedrooms={guesty?.bedrooms ?? 8}
            beds={guesty?.beds ?? 8}
            bathrooms={guesty?.bathrooms ?? 4.5}
            priceRange="2-3 night minimum. £1,200-£3,100 per night | Dependent on season, day of week, holidays, etc."
            contactLink="/contact"
            airbnbLink={AIRBNB_LINK}
            amenities={getWorldwideAmenities("cotswolds-uk-soho-farm-house")}
            schemaImages={[guesty ? photos[0] : COTSWOLDS_COVER]}
            shareImageUrl={guesty ? guestyShareImageUrl(photos[0]) : undefined}
            onMorePhotosClick={openGallery}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos}
            altPrefix="Cotswolds UK - Soho Farm House"
            alts={galleryPhotos.map((_, index) => photoAlt(index))}
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <GuestyMediaProvider value={guesty}>
            <ListingWriteup photos={galleryPhotos} content={cotswoldsWriteup} />
          </GuestyMediaProvider>

          <div className="max-w-4xl mx-auto px-6 md:px-10 lg:px-8 text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">Experience countryside luxury at its finest</h2>
            <p className="text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed text-lg">
              Brandy&apos;s Farmhouse is a private stone estate in the Cotswolds, just 4 minutes by car from Soho Farmhouse. The main house and step-free separate suite sleep up to 15 across 8 bedrooms, with a heated pool, private tennis court, and outdoor spa.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-black hover:bg-gray-900 text-white rounded-md font-medium text-lg transition-colors"
              >
                Contact Us to Book
              </Link>
              <a
                href={AIRBNB_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={airbnbButtonLg}
              >
                Book on Airbnb
              </a>
            </div>
          </div>

          {/* All Photos Modal - Optimized and Simplified */}
          {showAllPhotos && (
            <div className="fixed inset-0 bg-black z-50 overflow-y-auto">
              <div className="flex justify-between items-center p-4 sticky top-0 bg-black bg-opacity-75 z-10">
                <h3 className="text-white font-medium">
                  Cotswolds UK - Soho Farm House | All Photos ({photos.length})
                </h3>
                <button
                  onClick={closeAllPhotos}
                  className="text-white hover:text-gray-300"
                >
                  <X size={24} />
                </button>
              </div>
              <div className={`${editorialGalleryModalWrapperClass} ${editorialGalleryGridClass}`}>
                {galleryPhotos.map((photo, index) => (
                  <div
                    key={photo}
                    className={`${editorialGalleryModalTileClass} bg-gray-800`}
                    onClick={() => handlePhotoClick(index)}
                  >
                    <Image
                      src={photo}
                      alt={photoAlt(index)}
                      fill
                      sizes={editorialGalleryImageSizes}
                      className="object-cover hover:scale-105 transition-transform duration-300"
                      quality={75}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Screen Photo Modal */}
          {selectedPhotoIndex !== null && (
            <div
              className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
              onClick={closeFullScreenPhoto}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
            >
              <button
                className="absolute top-4 right-4 text-white z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  closeFullScreenPhoto();
                }}
              >
                <X size={32} />
              </button>
              <button
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white z-10 bg-black bg-opacity-50 p-2 rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  navigatePhoto("prev");
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white z-10 bg-black bg-opacity-50 p-2 rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  navigatePhoto("next");
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
              <div
                className="relative w-full h-[calc(100vh-120px)] max-w-6xl mx-auto px-4 touch-pinch-zoom"
                {...blockGalleryTouchPropagation}
              >
                {isImageLoading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
                <div className="flex items-center justify-center h-full">
                  <img
                    src={
                      selectedPhotoIndex !== null
                        ? fullPhotos[selectedPhotoIndex]
                        : ""
                    }
                    alt={selectedPhotoIndex !== null ? photoAlt(selectedPhotoIndex) : ""}
                    className={`transition-opacity duration-300 ${isImageLoading ? "opacity-0" : "opacity-100"}`}
                    onLoad={handleImageLoad}
                    loading="eager"
                    fetchPriority="high"
                    style={{
                      maxHeight: "100%",
                      maxWidth: "100%",
                      width: "auto",
                      height: "auto",
                      objectFit: "contain",
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = guesty ? galleryPhotos[0] : COVER;
                      handleImageLoad();
                    }}
                  />
                </div>
              </div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
                {selectedPhotoIndex !== null ? `${selectedPhotoIndex + 1} / ${photos.length}` : ''}
              </div>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps<CotswoldsPageProps> = async ({
  locale,
}) => {
  const { getGuestyMediaForPath, GUESTY_MEDIA_REVALIDATE_SEC } = await import(
    "@/lib/guesty/listingMedia"
  );
  const guesty = await getGuestyMediaForPath(LISTING_PATH);
  // Guesty is the source of photos (its order, first = cover).
  const guestyPhotos = guesty?.photos.map((photo) => photo.url);
  return {
    props: {
      photos: guestyPhotos ?? COTSWOLDS_PHOTOS,
      galleryPhotos: guestyPhotos ?? COTSWOLDS_GALLERY_PHOTOS,
      fullPhotos: guestyPhotos?.map((url) => guestyOptimizedPath(url)) ?? COTSWOLDS_FULL_PHOTOS,
      guesty,
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: GUESTY_MEDIA_REVALIDATE_SEC,
  };
};

export default CotswoldsUKSohoFarmHouse; 