import React, { useCallback, useState, useRef } from "react";
import { blockGalleryTouchPropagation, usePhotoSwipeNavigation } from "@/hooks/usePhotoSwipeNavigation";
import Head from "next/head";
import Image from "next/image";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Navigation from "@/components/Navigation";
import PropertyHeaderEditorial from "@/components/PropertyHeaderEditorial";
import ListingPhotoMosaic from "@/components/ListingPhotoMosaic";
import { ListingWriteup } from "@/components/listingWriteup";
import mykonosCrystalVillaWriteup from "@/data/worldwideWriteups/mykonos-crystal-villa";
import {
  editorialGalleryGridClass,
  editorialGalleryImageSizes,
  editorialGalleryModalTileClass,
  editorialMainClass,
} from "@/lib/editorialPropertyLayout";
import { getWorldwideAmenities } from "@/data/worldwideAmenities";
import {
  getGalleryPhotoOrder,
} from "@/lib/galleryPhotoOrder";
import { getFullPhotoSrc, getGalleryPhotoSrc } from "@/lib/optimizedPropertyPhotos";
import {
  getPropertyCardCoverImage,
  pinCoverPhoto,
} from "@/lib/seo/propertyCardCovers";
import Footer from "@/components/Footer";
import { X } from "lucide-react";

const MykonosCrystalVilla = () => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Property photos
  const photos = [
    "/photos/properties/Villa Aegean Mykonos Greece/Header2-TRG_5590.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/Header4-TRG_4163.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/Header5-TRG_5803.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/Header7-TRG_4164-2.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4106.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4124.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4130.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4246.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4268.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4274.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4292.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4293.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4306.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4312.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4330.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4339.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4356.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4374.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4381.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4397.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4435.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_4439.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5438.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5441.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5553.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5583.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5591.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5619.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5792.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5800.jpg",
    "/photos/properties/Villa Aegean Mykonos Greece/TRG_5825.jpg",
  ];
  const coverImage = getPropertyCardCoverImage(
    "/worldwide-listings/mykonos-crystal-villa"
  );
  const galleryPhotos = getGalleryPhotoOrder(
    pinCoverPhoto(photos, coverImage),
    "mykonos-crystal-villa"
  );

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
        <title>Villa Aegean | Mykonos, Greece - AceHost</title>
        <meta
          name="description"
          content="Experience luxury at Villa Aegean in Mykonos, Greece. This private luxury estate offers 10 bedrooms, 10 beds, and 10 bathrooms for up to 20 guests, stunning sea views, infinity pool, and is just a five-minute drive from Mykonos Town."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          <PropertyHeaderEditorial 
            title="Mykonos Crystal Villa"
            guests={12}
            bedrooms={6}
            bathrooms={7}
            priceRange="€2,000-€4,000 per night"
            amenities={getWorldwideAmenities("mykonos-crystal-villa")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : undefined}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix="Mykonos Crystal Villa"
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <ListingWriteup photos={galleryPhotos} content={mykonosCrystalVillaWriteup} />
        </main>

        {/* Photo Gallery Modal */}
        {showAllPhotos && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-90 overflow-y-auto">
            <div className="sticky top-0 z-10 bg-black p-4 flex justify-between items-center">
              <h2 className="text-lg sm:text-xl text-white font-medium">
                Villa Aegean Mykonos - All Photos
              </h2>
              <button
                onClick={closeAllPhotos}
                className="text-white hover:text-gray-300 bg-gray-900 px-4 py-2 rounded-full"
              >
                Close
              </button>
            </div>

            <div className="max-w-7xl mx-auto py-6 px-4">
              <div className={editorialGalleryGridClass}>
                {galleryPhotos.map((photo, index) => (
                  <div
                    key={index}
                    className={editorialGalleryModalTileClass}
                    onClick={() => handlePhotoClick(index)}
                  >
                      <Image
                        src={getGalleryPhotoSrc(photo)}
                        alt={`Villa Aegean Mykonos interior ${index + 1}`}
                        fill
                        sizes={editorialGalleryImageSizes}
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        priority={index < 6}
                      />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Full-screen Photo View */}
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
                  src={getFullPhotoSrc(galleryPhotos[selectedPhotoIndex])}
                  alt={`Property full view ${selectedPhotoIndex + 1}`}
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

export const getStaticProps: GetStaticProps = async (context) => {
  return {
    props: {
      ...(await serverSideTranslations(context.locale || "en", ["common"])),
    },
  };
};

export default MykonosCrystalVilla;
