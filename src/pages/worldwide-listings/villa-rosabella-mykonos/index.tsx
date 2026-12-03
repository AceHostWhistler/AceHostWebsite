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
import villaRosabellaWriteup from "@/data/worldwideWriteups/villa-rosabella-mykonos";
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

const VillaRosabellaMykonos = () => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  // Property photos
  const photos = [
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (22).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (1).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (2).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (3).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (4).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (5).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (6).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (7).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (8).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (9).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (10).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (11).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (12).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (13).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (14).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (15).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (16).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (17).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (18).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (19).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (20).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (21).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (23).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (24).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (25).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (26).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (27).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (28).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (29).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (30).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (31).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (32).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (33).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (34).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (35).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (36).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (37).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (38).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (39).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (39A).jpeg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (40).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (41).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (42).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (43).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (44).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (45).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (46).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (47).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (48).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (49).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (50).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (51).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (52).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (53).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (54).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (55).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (56).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (57).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (58).jpg",
    "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (59).jpg"
  ];
  const coverImage = getPropertyCardCoverImage(
    "/worldwide-listings/villa-rosabella-mykonos"
  );
  const galleryPhotos = getGalleryPhotoOrder(
    pinCoverPhoto(photos, coverImage),
    "villa-rosabella-mykonos"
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

  return (
    <>
      <Head>
        <title>Villa Rosabella | Mykonos, Greece - AceHost</title>
        <meta
          name="description"
          content="Experience unparalleled luxury at Villa Rosabella in Mykonos, Greece. This exclusive 8-bedroom private estate offers breathtaking sea views, a private infinity pool, direct sea access, and world-class amenities for the ultimate Greek island getaway."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          {/* Header with Property Info */}
          <PropertyHeaderEditorial
            title="Villa Rosabella | Mykonos, Greece"
            guests={16}
            bedrooms={8}
            bathrooms={8}
            priceRange="€3,500-€5,800 per night"
            contactLink="/contact"
            amenities={getWorldwideAmenities("villa-rosabella-mykonos")}
            onMorePhotosClick={openGallery}
            schemaImages={coverImage ? [coverImage] : undefined}
          />

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix="Villa Rosabella Mykonos"
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
          />


          <ListingWriteup photos={galleryPhotos} content={villaRosabellaWriteup} />

          <div className="bg-black text-white py-16 mt-8">
            <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Experience Villa Rosabella</h2>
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
                alt={`Villa Rosabella Mykonos photo ${selectedPhotoIndex + 1}`}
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
                Villa Rosabella | Mykonos, Greece - All Photos
              </h3>
              <button
                onClick={closeAllPhotos}
                className="p-2 rounded-full hover:bg-gray-100"
                aria-label="Close all photos"
              >
                <X size={24} />
              </button>
            </div>
            <div className="container mx-auto py-8 px-4">
              <div className={`${editorialGalleryModalWrapperClass} ${editorialGalleryGridClass}`}>
                {galleryPhotos.map((photo, index) => (
                  <div
                    key={index}
                    className="relative aspect-[4/3] cursor-pointer rounded-lg overflow-hidden"
                    onClick={() => handlePhotoClick(index)}
                  >
                    <Image
                      src={getGalleryPhotoSrc(photo)}
                      alt={`Villa Rosabella Mykonos photo ${index + 1}`}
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

export default VillaRosabellaMykonos;

export const getStaticProps: GetStaticProps = async (context) => {
  const locale = context.locale || "en";

  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}; 