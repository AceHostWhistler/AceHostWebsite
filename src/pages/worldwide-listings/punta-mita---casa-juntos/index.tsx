import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Navigation from "@/components/Navigation";
import PropertyHeaderEditorial from "@/components/PropertyHeaderEditorial";
import ListingPhotoMosaic from "@/components/ListingPhotoMosaic";
import { ListingWriteup } from "@/components/listingWriteup";
import puntaMitaWriteup from "@/data/worldwideWriteups/punta-mita-casa-juntos";
import {
  editorialGalleryGridClass,
  editorialGalleryImageSizes,
  editorialGalleryModalTileClass,
  editorialGalleryModalWrapperClass,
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
import VimeoEmbed from "@/components/VimeoEmbed";
import { X } from "lucide-react";

const PuntaMitaCasaJuntos = () => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);

  // Property photos - updated to match actual files in the directory
  const photos = [
    "/photos/properties/Punta Mita/242608_2093 copy 2.jpg",
    "/photos/properties/Punta Mita/242608_2089 copy 2.jpg",
    "/photos/properties/Punta Mita/242608_2083 copy.jpg",
    "/photos/properties/Punta Mita/242608_2031 copy.jpg",
    "/photos/properties/Punta Mita/242608_2005 copy.jpg",
    "/photos/properties/Punta Mita/242708_1946 copy.jpg",
    "/photos/properties/Punta Mita/242708_1943 copy.jpg",
    "/photos/properties/Punta Mita/242708_1941 copy.jpg",
    "/photos/properties/Punta Mita/242708_1915 copy.jpg",
    "/photos/properties/Punta Mita/242708_1913 copy.jpg",
    "/photos/properties/Punta Mita/242708_1910 copy.jpg",
    "/photos/properties/Punta Mita/242708_1997 copy.jpg",
    "/photos/properties/Punta Mita/242708_1992 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1061 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1079 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1098 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1103 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1106 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1125 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1145 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1164 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1197 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1234 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1254 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1287 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1377 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1400 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1423 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1443 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1445 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1466 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1473 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1487 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1500 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1535 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1615 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1679 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1695 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1723 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1761 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1846 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1848 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1855 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1921 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1942 copy.jpg",
    "/photos/properties/Punta Mita/DSC_1988 copy.jpg",
    "/photos/properties/Punta Mita/DSC_2042 copy.jpg",
    "/photos/properties/Punta Mita/DSC_2056 copy.jpg",
    "/photos/properties/Punta Mita/DSC_2122 copy.jpg",
    "/photos/properties/Punta Mita/DSC_2275 copy.jpg",
  ];
  const coverImage = getPropertyCardCoverImage(
    "/worldwide-listings/punta-mita---casa-juntos"
  );
  const galleryPhotos = getGalleryPhotoOrder(
    pinCoverPhoto(photos, coverImage),
    "punta-mita---casa-juntos"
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
        <title>Punta Mita - Casa Juntos | AceHost Luxury Rentals</title>
        <meta
          name="description"
          content="Experience luxury in Punta Mita at Casa Juntos, a beautiful Mexican beachfront property with full staff including private chef, ocean views, and premium amenities."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          <PropertyHeaderEditorial 
            title="Punta Mita - Casa Juntos"
            guests={16}
            bedrooms={8}
            bathrooms={8}
            priceRange="$3,500-$5,000 per night"
            contactLink="/contact"
            amenities={getWorldwideAmenities("punta-mita---casa-juntos")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : undefined}
          />

          {/* Video Section */}
          <div className="max-w-7xl mx-auto px-4 mb-10">
            <VimeoEmbed
              videoId="1072749932"
              hash="a4f9e2ffdd"
              title="Punta Mita - Casa Juntos"
              className="rounded-lg shadow-lg"
              clickToPlay
              playLabel="Play video"
              posterSrc={coverImage}
              hostedSrc="/videos/punta-mita-tour.mp4"
            />
          </div>

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix="Punta Mita - Casa Juntos"
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <ListingWriteup photos={galleryPhotos} content={puntaMitaWriteup} />
        </main>

        {/* Photo Gallery Modal */}
        {showAllPhotos && (
          <div className="fixed inset-0 z-50 bg-black overflow-y-auto">
            <div className="sticky top-0 z-10 bg-black p-4 flex justify-between items-center">
              <h2 className="text-lg sm:text-xl text-white font-medium">
                Punta Mita - Casa Juntos - All Photos ({galleryPhotos.length})
              </h2>
              <button
                onClick={closeAllPhotos}
                className="text-white hover:text-gray-300 bg-gray-900 px-4 py-2 rounded-full"
              >
                Close
              </button>
            </div>

            <div className={editorialGalleryModalWrapperClass}>
              <div className={editorialGalleryGridClass}>
                {galleryPhotos.map((photo, index) => (
                  <div
                    key={index}
                    className={editorialGalleryModalTileClass}
                    onClick={() => handlePhotoClick(index)}
                  >
                      <Image
                        src={getGalleryPhotoSrc(photo)}
                        alt={`Punta Mita - Casa Juntos ${index + 1}`}
                        fill
                        sizes={editorialGalleryImageSizes}
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        loading="lazy"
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
                  alt={`Punta Mita Casa Juntos photo ${selectedPhotoIndex + 1}`}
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

export default PuntaMitaCasaJuntos;
