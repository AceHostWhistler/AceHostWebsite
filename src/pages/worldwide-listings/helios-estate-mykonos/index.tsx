import React, { useState } from "react";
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
import heliosEstateWriteup from "@/data/worldwideWriteups/helios-estate-mykonos";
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

const HeliosEstateMykonos = () => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  // Property photos
  const photos = [
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (1).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (10).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (11).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (12).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (13).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (14).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (15).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (16).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (17).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (18).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (19).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (20).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (21).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (22).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (23).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (24).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (25).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (26).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (27).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (28).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (29).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (30).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (31).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (32).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (39).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (40).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (41).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (42).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (43).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (44).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (45).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (46).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (47).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (48).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (49).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (50).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (51).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (52).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (53).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (54).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (55).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (56).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (57).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (58).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (59).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (60).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (61).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (62).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (63).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (64).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (65).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (66).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (67).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (68).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (69).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (7).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (70).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (71).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (73).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (74).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (75).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (76).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (77).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (78).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (8).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (80).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (81).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (82).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (83).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (84).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (85).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (86).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (87).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (9).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (90).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (91).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (92).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (93).jpg",
    "/photos/properties/Helios Estate - Mykonos/HELIOS ESTATE MYKONOS (94).jpg",
    "/photos/properties/Helios Estate - Mykonos/01.jpg",
    "/photos/properties/Helios Estate - Mykonos/02.jpg",
    "/photos/properties/Helios Estate - Mykonos/03.jpg",
  ];
  const coverImage = getPropertyCardCoverImage(
    "/worldwide-listings/helios-estate-mykonos"
  );
  const galleryPhotos = getGalleryPhotoOrder(
    pinCoverPhoto(photos, coverImage),
    "helios-estate-mykonos"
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
        <title>Helios Estate | Mykonos, Greece - AceHost</title>
        <meta
          name="description"
          content="Experience unparalleled luxury at Helios Estate in Mykonos, Greece. This exclusive 8-bedroom private estate offers breathtaking sea views, two swimming pools, and world-class amenities for the ultimate Greek island getaway."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          {/* Header with Property Info */}
          <PropertyHeaderEditorial
            title="Helios Estate | Mykonos, Greece"
            guests={16}
            bedrooms={8}
            bathrooms={9}
            priceRange="€15,000-€26,000 per night"
            contactLink="/contact"
            amenities={getWorldwideAmenities("helios-estate-mykonos")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : undefined}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix="Helios Estate Mykonos"
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <ListingWriteup photos={galleryPhotos} content={heliosEstateWriteup} />

          <div className="bg-black text-white py-16 mt-8">
            <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Experience Helios Estate</h2>
              <p className="text-xl mb-8 max-w-3xl mx-auto">
                For inquiries, availability, and to book your stay at this exclusive Mykonos property
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-3 bg-white text-black rounded-full text-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </main>

        <Footer />

        {/* Full screen photo viewer */}
        {selectedPhotoIndex !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
            <button
              onClick={closeFullScreenPhoto}
              className="absolute top-4 right-4 text-white z-10"
              aria-label="Close full screen view"
            >
              <X size={32} />
            </button>
            <button
              onClick={() => navigatePhoto("prev")}
              className="absolute left-4 text-white z-10 bg-black bg-opacity-50 p-2 rounded-full"
              aria-label="Previous photo"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15.41 7.41L14 6L8 12L14 18L15.41 16.59L10.83 12L15.41 7.41Z"
                  fill="white"
                />
              </svg>
            </button>
            <button
              onClick={() => navigatePhoto("next")}
              className="absolute right-4 text-white z-10 bg-black bg-opacity-50 p-2 rounded-full"
              aria-label="Next photo"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 6L8.59 7.41L13.17 12L8.59 16.59L10 18L16 12L10 6Z"
                  fill="white"
                />
              </svg>
            </button>
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={getFullPhotoSrc(galleryPhotos[selectedPhotoIndex])}
                alt={`Helios Estate Mykonos photo ${selectedPhotoIndex + 1}`}
                className="object-contain max-h-screen max-w-full"
                width={1200}
                height={800}
                priority={true}
                onLoadingComplete={() => setIsImageLoading(false)}
              />
              {isImageLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* All photos modal */}
        {showAllPhotos && (
          <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white shadow-md z-10 px-4 py-3 flex justify-between items-center">
              <h3 className="text-xl font-semibold">
                Helios Estate | Mykonos, Greece - All Photos
              </h3>
              <button
                onClick={closeAllPhotos}
                className="p-2 rounded-full hover:bg-gray-100"
                aria-label="Close all photos"
              >
                <X size={24} />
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
                        alt={`Helios Estate Mykonos photo ${index + 1}`}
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
      </div>
    </>
  );
};

export default HeliosEstateMykonos;

export const getStaticProps: GetStaticProps = async (context) => {
  const locale = context.locale || "en";

  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}; 