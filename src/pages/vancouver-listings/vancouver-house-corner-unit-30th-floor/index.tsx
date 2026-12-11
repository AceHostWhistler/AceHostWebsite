import React, { useState, useRef, useEffect, useCallback } from "react";
import Head from "next/head";
import Image from "next/image";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Navigation from "@/components/Navigation";
import PropertyHeaderEditorial from "@/components/PropertyHeaderEditorial";
import ListingPhotoMosaic from "@/components/ListingPhotoMosaic";
import { ListingWriteup } from "@/components/listingWriteup";
import vancouverHouseWriteup from "@/data/worldwideWriteups/vancouver-house";
import {
  editorialGalleryGridClass,
  editorialGalleryImageSizes,
  editorialGalleryModalTileClass,
  editorialMainClass,
} from "@/lib/editorialPropertyLayout";
import { getWorldwideAmenities } from "@/data/worldwideAmenities";
import Footer from "@/components/Footer";
import { X } from "lucide-react";
import { blockGalleryTouchPropagation, usePhotoSwipeNavigation } from "@/hooks/usePhotoSwipeNavigation";
import { getPropertyCardCoverImage } from "@/lib/seo/propertyCardCovers";
import { GuestyMediaProvider } from "@/components/listingWriteup";
import {
  guestyPhotoAlt,
  guestyShareImageUrl,
  type GuestyListingMedia,
} from "@/lib/guesty/media";

const LISTING_PATH = "/vancouver-listings/vancouver-house-corner-unit-30th-floor";
import { airbnbButtonLg } from "@/lib/airbnbButtonStyles";

const AIRBNB_LINK =
  "https://www.airbnb.ca/rooms/1010373029610726119?guests=1&adults=1&s=67&unique_share_id=b8edd947-8412-4a7b-9875-2a04633c6616";

const VancouverHouseCornerUnit = ({
  guesty,
}: {
  guesty: GuestyListingMedia | null;
}) => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Guesty is the source of photos (its order, first = cover). Without
  // Guesty data only the catalog cover is shown.
  const catalogCover = getPropertyCardCoverImage(LISTING_PATH);
  const galleryPhotos = guesty
    ? guesty.photos.map((photo) => photo.url)
    : catalogCover
      ? [catalogCover]
      : [];
  const coverImage = galleryPhotos[0];
  const photoAlt = (index: number) =>
    guesty
      ? guestyPhotoAlt(guesty, index, "Vancouver House photo")
      : `Vancouver House photo ${index + 1}`;

  const handlePhotoClick = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const handleImageLoad = () => {
    setIsImageLoading(false);
  };

  const closeFullScreenPhoto = () => {
    setSelectedPhotoIndex(null);
  };

  const goToNextPhoto = useCallback(() => {
    setSelectedPhotoIndex((current) => {
      if (current === null) return null;
      return current === galleryPhotos.length - 1 ? 0 : current + 1;
    });
  }, [galleryPhotos.length]);

  const goToPrevPhoto = useCallback(() => {
    setSelectedPhotoIndex((current) => {
      if (current === null) return null;
      return current === 0 ? galleryPhotos.length - 1 : current - 1;
    });
  }, [galleryPhotos.length]);

  const navigatePhoto = (direction: "prev" | "next") => {
    if (direction === "prev") goToPrevPhoto();
    else goToNextPhoto();
  };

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

  return (
    <>
      <Head>
        <title>Yaletown Tower Suite | Views, Pool + Free Parking - AceHost</title>
        <meta
          name="description"
          content="Stylish Yaletown tower suite with city and mountain views. Bright 800 sq ft, 2-bedroom, 2-bathroom home with a 200 sq ft patio, king and queen beds, free parking, and building pool, hot tub, sauna, and gym."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          <PropertyHeaderEditorial
            title="Yaletown Tower Suite | Views, Pool + Free Parking"
            guests={guesty?.accommodates ?? 4}
            bedrooms={guesty?.bedrooms ?? 2}
            beds={guesty?.beds ?? 2}
            bathrooms={guesty?.bathrooms ?? 2}
            priceRange="$12,000 per month | 3 month minimum"
            airbnbLink={AIRBNB_LINK}
            amenities={getWorldwideAmenities("vancouver-house-corner-unit-30th-floor")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : undefined}
            shareImageUrl={guesty && coverImage ? guestyShareImageUrl(coverImage) : undefined}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos}
            altPrefix="Vancouver House"
            alts={galleryPhotos.map((_, index) => photoAlt(index))}
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <GuestyMediaProvider value={guesty}>
            <ListingWriteup photos={galleryPhotos} content={vancouverHouseWriteup} />
          </GuestyMediaProvider>

          <div className="max-w-4xl mx-auto text-center mb-8">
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

        {/* Photo Modal */}
        {showAllPhotos && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto">
            <div className="relative min-h-screen flex flex-col justify-center">
              <button
                onClick={closeAllPhotos}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-20 text-3xl"
              >
                <X size={32} />
              </button>
              <div className="p-4 sm:p-8">
                <h2 className="text-white text-2xl font-bold mb-6">
                  All Photos ({galleryPhotos.length})
                </h2>
                <div className={editorialGalleryGridClass}>
                  {galleryPhotos.map((photo, index) => (
                    <div
                      key={index}
                      className="aspect-[4/3] relative cursor-pointer"
                      onClick={() => handlePhotoClick(index)}
                    >
                      <Image
                        src={photo}
                        alt={photoAlt(index)}
                        fill
                        className="object-cover hover:opacity-90 transition-opacity rounded-lg"
                        sizes={editorialGalleryImageSizes}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full Screen Photo */}
        {selectedPhotoIndex !== null && (
          <div 
            className="fixed inset-0 z-[60] bg-black flex items-center justify-center"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
          >
            <div className="absolute top-4 right-4 flex space-x-4">
              <button
                onClick={closeFullScreenPhoto}
                className="text-white bg-gray-900 p-2 rounded-full hover:bg-gray-800 transition-colors z-20"
                aria-label="Close"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <button
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white bg-gray-900 p-2 rounded-full hover:bg-gray-800 transition-colors z-20"
              onClick={() => navigatePhoto("prev")}
              aria-label="Previous photo"
            >
              &larr;
            </button>

            <div className="relative w-full h-full max-w-6xl max-h-[80vh] mx-auto px-4">
              {isImageLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
              <div className="relative w-full h-full touch-pinch-zoom" {...blockGalleryTouchPropagation}>
                <Image
                  src={galleryPhotos[selectedPhotoIndex]}
                  alt={photoAlt(selectedPhotoIndex)}
                  fill
                  priority
                  className={`object-contain transition-opacity duration-300 ${isImageLoading ? "opacity-0" : "opacity-100"}`}
                  sizes="100vw"
                  onLoadingComplete={handleImageLoad}
                  quality={85}
                />
              </div>
            </div>

            <button
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white bg-gray-900 p-2 rounded-full hover:bg-gray-800 transition-colors z-20"
              onClick={() => navigatePhoto("next")}
              aria-label="Next photo"
            >
              &rarr;
            </button>

            <div className="absolute bottom-4 left-0 right-0 text-center z-20">
              <p className="text-white text-sm bg-black bg-opacity-50 inline-block px-4 py-2 rounded-full">
                {selectedPhotoIndex + 1} / {galleryPhotos.length}
              </p>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </>
  );
};

export default VancouverHouseCornerUnit;

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const { getGuestyMediaForPath, GUESTY_MEDIA_REVALIDATE_SEC } = await import(
    "@/lib/guesty/listingMedia"
  );
  return {
    props: {
      guesty: await getGuestyMediaForPath(LISTING_PATH),
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: GUESTY_MEDIA_REVALIDATE_SEC,
  };
};
