import React, { useCallback, useState } from "react";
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
import santoriniVillaEclipseWriteup from "@/data/worldwideWriteups/santorini-villa-eclipse";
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

const SantoriniGreeceVillaEclipse = () => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  // Property photos
  const photos = [
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(7 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(1 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(2 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(3 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(4 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(5 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(6 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(8 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(9 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(10 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(11 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(12 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(13 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(14 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(15 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(16 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(17 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(18 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(19 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(20 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(21 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(22 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(23 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(24 of 25).jpg",
    "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(25 of 25).jpg",
  ];
  const coverImage = getPropertyCardCoverImage(
    "/worldwide-listings/santorini-greece-villa-eclipse"
  );
  const galleryPhotos = getGalleryPhotoOrder(
    pinCoverPhoto(photos, coverImage),
    "santorini-greece-villa-eclipse"
  );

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

  // Close full screen view when all photos modal is closed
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
        <title>Villa Eclipse | Santorini, Greece - AceHost</title>
        <meta
          name="description"
          content="Experience luxury at Villa Eclipse in Santorini, Greece. This exclusive 5-bedroom private villa offers breathtaking sea views, infinity pool, multiple terraces, and five-star services including private chef and concierge."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          {/* Header with Property Info */}
          <PropertyHeaderEditorial
            title="Villa Eclipse | Santorini, Greece"
            guests={10}
            bedrooms={5}
            bathrooms={5}
            priceRange="€1,300-€1,920 per night"
            contactLink="/contact"
            amenities={getWorldwideAmenities("santorini-greece-villa-eclipse")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : undefined}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix="Villa Eclipse Santorini"
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <ListingWriteup photos={galleryPhotos} content={santoriniVillaEclipseWriteup} />

          <div className="max-w-4xl mx-auto text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">Experience the magic of Santorini at Villa Eclipse</h2>
            <p className="text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed text-lg">
              With its breathtaking views, luxurious amenities, and attentive service, Villa Eclipse offers a Santorini experience like no other. Whether you&apos;re planning a romantic getaway, family vacation, or celebration with friends, this exclusive villa provides the perfect setting for unforgettable memories.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-black hover:bg-gray-900 text-white rounded-md font-medium text-lg transition-colors"
            >
              Contact Us to Book
            </Link>
          </div>

          {/* All Photos Modal */}
          {showAllPhotos && (
            <div className="fixed inset-0 bg-black z-50 overflow-y-auto">
              <div className="flex justify-between items-center p-4 sticky top-0 bg-black bg-opacity-75 z-10">
                <h3 className="text-white font-medium">
                  Villa Eclipse | All Photos ({galleryPhotos.length})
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
                    key={index}
                    className={editorialGalleryModalTileClass}
                    onClick={() => handlePhotoClick(index)}
                  >
                    <Image
                      src={getGalleryPhotoSrc(photo)}
                      alt={`Villa Eclipse photo ${index + 1}`}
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
                className="relative w-full h-[calc(100vh-120px)] max-w-6xl mx-auto touch-pinch-zoom"
                {...blockGalleryTouchPropagation}
              >
                <Image
                  src={getFullPhotoSrc(galleryPhotos[selectedPhotoIndex])}
                  alt={`Villa Eclipse photo ${selectedPhotoIndex + 1}`}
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
        </main>

        <Footer />
      </div>
    </>
  );
};

export default SantoriniGreeceVillaEclipse;

export const getStaticProps: GetStaticProps = async (context) => {
  return {
    props: {
      ...(await serverSideTranslations(context.locale || "en", ["common"])),
    },
  };
}; 