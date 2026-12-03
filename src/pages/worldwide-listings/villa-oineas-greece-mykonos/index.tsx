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
import villaOineasWriteup from "@/data/worldwideWriteups/villa-oineas";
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

const VillaOineasGreeceMykonos = () => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  // Property photos
  const photos = [
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06907.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06900.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06930.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06628.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-07492.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06649.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-07542.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06664.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06674.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06688-2.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06703.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06709.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06723-2.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06784.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06791.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06798.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06805.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06811.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06814.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06818.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06825.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06833.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06854.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06861.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06868.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06874.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06880.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06887.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06893.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06131.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06185.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06191.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06203.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06210.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06218.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06227-2.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06227.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06234.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06248.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06272-2.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06272.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06307.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06319.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06327.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06336.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06342.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06355.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06373.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06417.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06433.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06486.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06497.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06547.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06566.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06577.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06585.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06603.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06614.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06621.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06638.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06657.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06723.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06798-2.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-07501.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-07507.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-07514.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-07535-2.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-07549.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 2.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 3.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 4.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 5.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 6.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 12.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 13.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 14.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 15.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 16.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 17.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 18.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 19.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 20.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 24.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 25.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 26.jpg",
    "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 27.jpg",
  ];
  const coverImage = getPropertyCardCoverImage(
    "/worldwide-listings/villa-oineas-greece-mykonos"
  );
  const galleryPhotos = getGalleryPhotoOrder(
    pinCoverPhoto(photos, coverImage),
    "villa-oineas-greece-mykonos"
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
        <title>Villa Oineas | Mykonos, Greece - AceHost</title>
        <meta
          name="description"
          content="Experience luxury at Villa Oineas in Mykonos, Greece. This exclusive 5-bedroom private villa offers total privacy, panoramic views, heated infinity pool, tennis court, and five-star services within a vineyard estate."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          {/* Header with Property Info */}
          <PropertyHeaderEditorial
            title="Villa Oineas | Mykonos, Greece"
            guests={12}
            bedrooms={5}
            bathrooms={5}
            priceRange="€1,450-€2,550 per night"
            contactLink="/contact"
            amenities={getWorldwideAmenities("villa-oineas-greece-mykonos")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : undefined}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix="Villa Oineas Mykonos"
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <ListingWriteup photos={galleryPhotos} content={villaOineasWriteup} />

          <div className="max-w-4xl mx-auto px-6 md:px-10 lg:px-8 text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">Experience the ultimate luxury escape in Mykonos</h2>
            <p className="text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed text-lg">
              Whether you&apos;re planning a luxury vacation in Greece, a destination wedding, or a private island escape, Villa Oineas delivers unmatched privacy, impeccable design, and curated service. With its Cycladic charm, expansive grounds, and modern comforts, this is not just a stay - it&apos;s a once-in-a-lifetime experience.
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
                  Villa Oineas | All Photos ({galleryPhotos.length})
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
                      alt={`Villa Oineas photo ${index + 1}`}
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
                  alt={`Villa Oineas photo ${selectedPhotoIndex + 1}`}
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

export default VillaOineasGreeceMykonos;

export const getStaticProps: GetStaticProps = async (context) => {
  return {
    props: {
      ...(await serverSideTranslations(context.locale || "en", ["common"])),
    },
  };
}; 