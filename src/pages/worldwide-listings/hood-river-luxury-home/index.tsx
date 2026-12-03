import React, { useState, useRef } from "react";
import Head from "next/head";
import Image from "next/image";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Navigation from "@/components/Navigation";
import PropertyHeaderEditorial from "@/components/PropertyHeaderEditorial";
import ListingPhotoMosaic from "@/components/ListingPhotoMosaic";
import { ListingWriteup } from "@/components/listingWriteup";
import hoodRiverWriteup from "@/data/worldwideWriteups/hood-river-luxury-home";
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

const HoodRiverLuxuryHome = () => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Property photos
  const photos = [
    "/photos/properties/hood-river-luxury-home/View 1.jpg",
    "/photos/properties/hood-river-luxury-home/View 2.jpg",
    "/photos/properties/hood-river-luxury-home/View 3.jpg",
    "/photos/properties/hood-river-luxury-home/View 4.jpg",
    "/photos/properties/hood-river-luxury-home/View 5.jpg",
    "/photos/properties/hood-river-luxury-home/View 6.jpg",
    "/photos/properties/hood-river-luxury-home/View 7.jpg",
    "/photos/properties/hood-river-luxury-home/View 9.jpg",
    "/photos/properties/hood-river-luxury-home/View 10.jpg",
    "/photos/properties/hood-river-luxury-home/Exterior 1.jpg",
    "/photos/properties/hood-river-luxury-home/Exterior 3sv.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 1.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 2.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 3.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 4.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 5.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 6.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 7.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 8.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 9.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 10.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 11.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 12.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 13b.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 14.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 15.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 16.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 17.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 18.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 19.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 20.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 21.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 22.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 23.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 24.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 25.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 26.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 27.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 28.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 29.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 30 - Garage.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 31 - Garage.jpg",
    "/photos/properties/hood-river-luxury-home/Interior 32 - Garage.jpg",
  ];
  const coverImage = getPropertyCardCoverImage(
    "/worldwide-listings/hood-river-luxury-home"
  );
  const galleryPhotos = getGalleryPhotoOrder(
    pinCoverPhoto(photos, coverImage),
    "hood-river-luxury-home"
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
        selectedPhotoIndex === 0 ? galleryPhotos.length - 1 : selectedPhotoIndex - 1
      );
    } else {
      setSelectedPhotoIndex(
        selectedPhotoIndex === galleryPhotos.length - 1 ? 0 : selectedPhotoIndex + 1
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

  return (
    <>
      <Head>
        <title>Hood River, US | Water Views - AceHost</title>
        <meta
          name="description"
          content="Beautiful views of Hood River in a Luxurious 4-floor apartment. Perfect location located 1 block away from downtown. Recently renovated with 5 bedrooms for up to 10 guests. Enjoy fresh air with sliding doors and bug screens."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          <PropertyHeaderEditorial 
            title="Hood River Luxury Home"
            guests={10}
            bedrooms={4}
            bathrooms={3.5}
            priceRange="$800-$1,200 per night"
            amenities={getWorldwideAmenities("hood-river-luxury-home")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : undefined}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix="Hood River Luxury Home"
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <ListingWriteup photos={galleryPhotos} content={hoodRiverWriteup} />
        </main>

        {/* Photo Gallery Modal */}
        {showAllPhotos && (
          <div className="fixed inset-0 z-50 bg-black overflow-y-auto">
            <div className="sticky top-0 z-10 bg-black p-4 flex justify-between items-center">
              <h2 className="text-lg sm:text-xl text-white font-medium">
                Hood River Luxury Home - All Photos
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
                        alt={`Hood River Luxury Home ${index + 1}`}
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
              <div className="relative w-full h-full touch-pinch-zoom">
                <Image
                  src={getFullPhotoSrc(galleryPhotos[selectedPhotoIndex])}
                  alt={`Hood River Home photo ${selectedPhotoIndex + 1}`}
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

export default HoodRiverLuxuryHome;
