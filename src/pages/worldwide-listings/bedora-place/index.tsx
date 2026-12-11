import React, { useCallback, useState } from "react";
import { blockGalleryTouchPropagation, usePhotoSwipeNavigation } from "@/hooks/usePhotoSwipeNavigation";
import Head from "next/head";
import Image from "next/image";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { X } from "lucide-react";
import PropertyHeaderEditorial from "@/components/PropertyHeaderEditorial";
import ListingPhotoMosaic from "@/components/ListingPhotoMosaic";
import { ListingWriteup } from "@/components/listingWriteup";
import bedoraPlaceWriteup from "@/data/worldwideWriteups/bedora-place";
import {
  editorialGalleryGridClass,
  editorialGalleryImageSizes,
  editorialGalleryModalTileClass,
  editorialGalleryModalWrapperClass,
  editorialMainClass,
} from "@/lib/editorialPropertyLayout";
import { getWorldwideAmenities } from "@/data/worldwideAmenities";
import { getFullPhotoSrc, getGalleryPhotoSrc } from "@/lib/optimizedPropertyPhotos";
import {
  getGalleryPhotoOrder,
} from "@/lib/galleryPhotoOrder";
import {
  getPropertyCardCoverImage,
  pinCoverPhoto,
} from "@/lib/seo/propertyCardCovers";
import { airbnbButtonLg } from "@/lib/airbnbButtonStyles";
import { BEDORA_PLACE_PHOTOS } from "@/data/bedoraPlacePhotos";
import { GuestyMediaProvider } from "@/components/listingWriteup";
import {
  guestyPhotoAlt,
  guestyShareImageUrl,
  type GuestyListingMedia,
} from "@/lib/guesty/media";

const LISTING_PATH = "/worldwide-listings/bedora-place";

const AIRBNB_LINK =
  "https://www.airbnb.ca/rooms/1682274339649339817?guests=1&adults=1&s=67&unique_share_id=65cb0895-1c19-4e3d-9a6b-57836a5fbac4";

const BLUR_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZCIgeDI9IjAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzIyMiIgLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMzMzMiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmFkKSIgLz48L3N2Zz4=";

const BedoraPlace = ({ guesty }: { guesty: GuestyListingMedia | null }) => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  // Guesty is the source of photos (its order, first = cover); local files
  // only if Guesty has none.
  const coverImage = guesty
    ? guesty.photos[0]?.url
    : getPropertyCardCoverImage(LISTING_PATH);
  const photos = guesty
    ? guesty.photos.map((photo) => photo.url)
    : pinCoverPhoto(BEDORA_PLACE_PHOTOS, coverImage);
  const galleryPhotos = guesty
    ? photos
    : getGalleryPhotoOrder(photos, "bedora-place", { preserveOrder: true });
  const photoAlt = (index: number) =>
    guesty ? guestyPhotoAlt(guesty, index, "Bedora Place photo") : `Bedora Place photo ${index + 1}`;

  const handlePhotoClick = (index: number) => {
    setIsImageLoading(false);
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

    if (direction === "prev") {
      setSelectedPhotoIndex(
        selectedPhotoIndex === 0
          ? galleryPhotos.length - 1
          : selectedPhotoIndex - 1
      );
    } else {
      setSelectedPhotoIndex(
        selectedPhotoIndex === galleryPhotos.length - 1
          ? 0
          : selectedPhotoIndex + 1
      );
    }
  };

  const closeAllPhotos = () => {
    setShowAllPhotos(false);
    setSelectedPhotoIndex(null);
  };

  const openGallery = () => {
    setShowAllPhotos(true);
    setSelectedPhotoIndex(null);
  };

  const goToNextPhoto = useCallback(() => {
    setIsImageLoading(true);
    setSelectedPhotoIndex((current) => {
      if (current === null) return null;
      return current === galleryPhotos.length - 1 ? 0 : current + 1;
    });
  }, [galleryPhotos.length]);

  const goToPrevPhoto = useCallback(() => {
    setIsImageLoading(true);
    setSelectedPhotoIndex((current) => {
      if (current === null) return null;
      return current === 0 ? galleryPhotos.length - 1 : current - 1;
    });
  }, [galleryPhotos.length]);

  const { handleTouchStart, handleTouchMove, handleTouchEnd, handleTouchCancel } =
    usePhotoSwipeNavigation(goToNextPhoto, goToPrevPhoto);

  return (
    <>
      <Head>
        <title>Bedora Place | Ocean View Luxury Retreat | West Vancouver - AceHost</title>
        <meta
          name="description"
          content="Ocean-view luxury home in West Vancouver. 5 bedrooms, 6 beds, 3.5 baths, and space for 10 guests, with a games room, indoor and outdoor fireplaces, and a quiet upscale setting close to downtown Vancouver."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          <PropertyHeaderEditorial
            title="Bedora Place | Ocean View Luxury Retreat | West Vancouver"
            guests={guesty?.accommodates ?? 10}
            bedrooms={guesty?.bedrooms ?? 5}
            beds={guesty?.beds ?? 6}
            bathrooms={guesty?.bathrooms ?? 3.5}
            priceRange="$1,000-$2,500 per night | Weekday vs weekend in summer"
            airbnbLink={AIRBNB_LINK}
            amenities={getWorldwideAmenities("bedora-place")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : photos[0] ? [photos[0]] : undefined}
            shareImageUrl={guesty && coverImage ? guestyShareImageUrl(coverImage) : undefined}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix="Bedora Place"
            alts={galleryPhotos.map((_, index) => photoAlt(index))}
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <GuestyMediaProvider value={guesty}>
            <ListingWriteup photos={galleryPhotos} content={bedoraPlaceWriteup} />
          </GuestyMediaProvider>

          <div className="max-w-4xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">Book Bedora Place</h2>
            <p className="text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed text-lg">
              An ocean-view West Vancouver retreat for families and groups, with room to gather inside and out.
            </p>
            <a
              href={AIRBNB_LINK}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer-when-downgrade"
              className={airbnbButtonLg}
            >
              Book on Airbnb
            </a>
          </div>
        </main>

        {showAllPhotos && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto">
            <div className="flex justify-between items-center p-4 sticky top-0 bg-black bg-opacity-75 z-10">
              <h3 className="text-white font-medium">
                Bedora Place | All Photos ({galleryPhotos.length})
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
                  className={editorialGalleryModalTileClass}
                  onClick={() => handlePhotoClick(index)}
                >
                  <Image
                    src={getGalleryPhotoSrc(photo)}
                    alt={photoAlt(index)}
                    fill
                    sizes={editorialGalleryImageSizes}
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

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
              className="relative w-full h-[calc(100vh-120px)] max-w-6xl mx-auto touch-pinch-zoom"
              {...blockGalleryTouchPropagation}
            >
              <Image
                src={getFullPhotoSrc(galleryPhotos[selectedPhotoIndex])}
                alt={photoAlt(selectedPhotoIndex)}
                fill
                priority
                className={`object-contain transition-opacity duration-300 ${isImageLoading ? "opacity-0" : "opacity-100"}`}
                sizes="100vw"
                onLoadingComplete={handleImageLoad}
                quality={85}
              />
              {isImageLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                </div>
              )}
            </div>
            <div className="absolute bottom-4 left-0 right-0 text-center text-white">
              {selectedPhotoIndex + 1} / {galleryPhotos.length}
            </div>
          </div>
        )}

        <Footer />
      </div>
    </>
  );
};

export default BedoraPlace;

export const getStaticProps: GetStaticProps = async (context) => {
  const { getGuestyMediaForPath, GUESTY_MEDIA_REVALIDATE_SEC } = await import(
    "@/lib/guesty/listingMedia"
  );
  return {
    props: {
      guesty: await getGuestyMediaForPath(LISTING_PATH),
      ...(await serverSideTranslations(context.locale || "en", ["common"])),
    },
    revalidate: GUESTY_MEDIA_REVALIDATE_SEC,
  };
};
