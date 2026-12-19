import React, { useCallback, useState } from "react";
import {
  blockGalleryTouchPropagation,
  usePhotoSwipeNavigation,
} from "@/hooks/usePhotoSwipeNavigation";
import Head from "next/head";
import Image from "next/image";
import { X } from "lucide-react";
import Navigation from "@/components/Navigation";
import PropertyHeaderEditorial from "@/components/PropertyHeaderEditorial";
import ListingPhotoMosaic from "@/components/ListingPhotoMosaic";
import Footer from "@/components/Footer";
import VimeoEmbed from "@/components/VimeoEmbed";
import DirectBookingPanel from "@/components/booking/DirectBookingPanel";
import {
  acehostPageTitle,
  guestyListingTitle,
  guestyListsVipConcierge,
} from "@/lib/guesty/listingCopy";
import { guestyListingForPath } from "@/data/guestyListingMap";
import { websiteDirectForPath } from "@/data/listings/websiteDirectBookings";
import type { ListingData } from "@/data/listings/types";
import type { SecretOffer } from "@/data/listings/secretOffers";
import {
  editorialGalleryGridClass,
  editorialGalleryImageSizes,
  editorialGalleryModalTileClass,
  editorialGalleryModalWrapperClass,
  editorialMainClass,
} from "@/lib/editorialPropertyLayout";
import { getListingAmenities } from "@/data/listings/amenities";
import { amenitiesForListing } from "@/data/listings/vipConcierge";
import {
  filterListingPhotos,
  getFullPhotoSrc,
  getGalleryPhotoSrc,
} from "@/lib/optimizedPropertyPhotos";
import { getPropertyGeoBySlug } from "@/data/seo/propertyGeo";
import { buildVacationRentalSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/data/seo/business";
import {
  getPropertyCardCoverImage,
  pinCoverPhoto,
} from "@/lib/seo/propertyCardCovers";
import { toAbsoluteImageUrl } from "@/lib/seo/socialShare";
import { LANGUAGE_OPTIONS, ownTranslation, setSiteLanguage, useSiteLanguage } from "@/lib/siteLanguage";
import { bookingT, photoLabels } from "@/components/booking/bookingText";
import { getGalleryPhotoOrder } from "@/lib/galleryPhotoOrder";
import {
  guestyHeaderCounts,
  guestyShareImageUrl,
  type GuestyListingMedia,
} from "@/lib/guesty/media";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZCIgeDI9IjAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzIyMiIgLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMzMzMiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmFkKSIgLz48L3N2Zz4=";

interface PropertyListingLayoutProps {
  listing: ListingData;
  /** Guesty photos (in Guesty order, first = cover) and counts, when mapped. */
  guesty?: GuestyListingMedia | null;
  /** Private offer page (/offers/<token>): banner, noindex, coupon pricing. */
  offer?: SecretOffer;
  children: React.ReactNode;
}

const PropertyListingLayout: React.FC<PropertyListingLayoutProps> = ({
  listing,
  guesty,
  offer,
  children,
}) => {
  // Private offer pages switch to the visitor's language (?lang= or browser);
  // ordinary listing pages keep English headers.
  const siteLang = useSiteLanguage();
  const offerLang = offer ? siteLang : "en";
  const offerT = bookingT(offerLang);
  const headerT = (en: string) => {
    const key = `header:${en}`;
    const out = offerT(key);
    return out === key ? offerT(en) : out;
  };
  const {
    photos,
    seo,
    header: writtenHeader,
    structuredData,
    galleryTitle,
    photoAltPrefix,
    vimeoVideoId,
    vimeoTitle,
    vimeoHostedSrc,
    videoUrl,
  } = listing;
  const listingPath = `/listings/${listing.slug}`;
  const hasLiveBooking = !!guestyListingForPath(listingPath) || !!websiteDirectForPath(listingPath);
  const guestyTitle = guestyListingTitle(guesty?.title);
  const header = {
    ...guestyHeaderCounts(writtenHeader, guesty),
    ...(guestyTitle ? { title: guestyTitle } : {}),
  };
  const pageTitle = guestyTitle ? acehostPageTitle(guestyTitle) : seo.title;
  const pageDescription =
    guesty?.description?.summary?.replace(/\s+/g, " ").trim() || seo.description;
  const displayGalleryTitle = guestyTitle ?? galleryTitle;
  const maxGuests =
    Number(String(header.guests).match(/\d+/)?.[0]) || undefined;
  // Guesty homes: exactly Guesty's photos, in Guesty's order, first = cover.
  const coverImage = guesty
    ? guesty.photos[0]?.url
    : getPropertyCardCoverImage(listingPath) ?? photos[0];
  const galleryPhotos = guesty
    ? guesty.photos.map((photo) => photo.url)
    : getGalleryPhotoOrder(
        pinCoverPhoto(filterListingPhotos(photos), coverImage),
        listing.slug,
        {
          preserveOrder: listing.galleryPreserveOrder,
          deferPhotos: listing.galleryDeferPhotos,
        }
      );
  const captionByUrl = new Map(
    (guesty?.photos ?? []).map((photo) => [photo.url, photo.caption])
  );
  const photoAlt = (index: number) =>
    captionByUrl.get(galleryPhotos[index]) || `${photoAltPrefix} ${index + 1}`;
  const coverShareUrl = coverImage
    ? guesty
      ? guestyShareImageUrl(coverImage)
      : toAbsoluteImageUrl(coverImage)
    : undefined;

  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
    null
  );
  const [isImageLoading, setIsImageLoading] = useState(false);

  const handlePhotoClick = (index: number) => {
    setIsImageLoading(true);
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

  const {
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleTouchCancel,
  } = usePhotoSwipeNavigation(goToNextPhoto, goToPrevPhoto);

  const closeAllPhotos = () => {
    setShowAllPhotos(false);
    setSelectedPhotoIndex(null);
  };

  const openGallery = () => {
    setShowAllPhotos(true);
    setSelectedPhotoIndex(null);
  };

  const amenities = amenitiesForListing(
    listing.slug,
    listing.amenities?.length
      ? listing.amenities
      : getListingAmenities(listing.slug)
  );

  const listingGeo = getPropertyGeoBySlug(listing.slug);
  const guestCount =
    typeof header.guests === "number"
      ? header.guests
      : Number(String(header.guests).match(/\d+/)?.[0]);
  const bedroomCount =
    typeof header.bedrooms === "number"
      ? header.bedrooms
      : Number(String(header.bedrooms).match(/\d+/)?.[0]);

  const fallbackVacationRentalSchema =
    !structuredData
      ? buildVacationRentalSchema({
          title: header.title,
          url: `${SITE_URL}/listings/${listing.slug}`,
          geo: listingGeo,
          bedroomCount: Number.isFinite(bedroomCount) ? bedroomCount : undefined,
          guestCount: Number.isFinite(guestCount) ? guestCount : undefined,
          images: coverShareUrl ? [coverShareUrl] : undefined,
        })
      : null;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        {offer ? (
          <meta key="robots" name="robots" content="noindex, nofollow" />
        ) : seo.noindex ? (
          <meta key="robots" name="robots" content="noindex, follow" />
        ) : null}
        {seo.keywords && <meta name="keywords" content={seo.keywords} />}
        {coverShareUrl ? (
          <meta key="og:image" property="og:image" content={coverShareUrl} />
        ) : null}
        {coverShareUrl ? (
          <meta
            key="og:image:secure_url"
            property="og:image:secure_url"
            content={coverShareUrl}
          />
        ) : null}
        {coverShareUrl ? (
          <meta
            key="twitter:image"
            name="twitter:image"
            content={coverShareUrl}
          />
        ) : null}
        {coverShareUrl ? (
          <link key="image_src" rel="image_src" href={coverShareUrl} />
        ) : null}
        {structuredData && !offer && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                ...structuredData,
                image: coverShareUrl ?? structuredData.image,
                ...(guestyTitle ? { name: guestyTitle } : {}),
              }),
            }}
          />
        )}
        {fallbackVacationRentalSchema && !offer && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(fallbackVacationRentalSchema),
            }}
          />
        )}
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />

        <main className={editorialMainClass}>
          {offer && <OfferBanner offer={offer} />}
          <div {...ownTranslation(offerLang)}>
          <PropertyHeaderEditorial
            t={headerT}
            title={header.title}
            guests={header.guests}
            bedrooms={header.bedrooms}
            bathrooms={header.bathrooms}
            beds={header.beds}
            priceRange={header.priceRange}
            winterPrice={header.winterPrice}
            holidayPrice={header.holidayPrice}
            airbnbLink={header.airbnbLink}
            directBookingHref={hasLiveBooking ? "#book" : undefined}
            contactLink={header.contactLink}
            contactText={header.contactText}
            amenities={amenities}
            onMorePhotosClick={openGallery}
            geo={listingGeo}
            schemaImages={coverImage ? [coverImage] : undefined}
            shareImageUrl={guesty ? coverShareUrl : undefined}
          />
          </div>

          {vimeoVideoId && (
            <div className="mx-auto mb-10 max-w-6xl px-4 sm:mb-14 sm:px-6">
              <div className="relative overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-black/10">
                <VimeoEmbed
                  videoId={vimeoVideoId}
                  title={vimeoTitle ?? `${header.title} video tour`}
                  className="w-full"
                  clickToPlay
                  posterSrc={coverImage}
                  hostedSrc={vimeoHostedSrc}
                />
              </div>
            </div>
          )}

          <ListingPhotoMosaic
            photos={galleryPhotos.map((photo) => getGalleryPhotoSrc(photo))}
            altPrefix={photoAltPrefix}
            alts={galleryPhotos.map((_, index) => photoAlt(index))}
            onPhotoClick={handlePhotoClick}
            onViewAll={openGallery}
            viewAllLabel={(n) => photoLabels.viewAll(offerLang, n)}
            moreLabel={(n) => photoLabels.more(offerLang, n)}
          />

          {videoUrl && !vimeoVideoId && (
            <div className="mx-auto mb-16 max-w-6xl px-4 sm:px-6">
              <video
                className="w-full rounded-lg"
                controls
                playsInline
                preload="metadata"
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
            </div>
          )}

          {hasLiveBooking && (
            <DirectBookingPanel
              path={listingPath}
              propertyName={header.title}
              maxGuests={maxGuests}
              includeVipConcierge={guestyListsVipConcierge(guesty)}
              airbnbLink={header.airbnbLink}
              offer={offer?.token}
            />
          )}

          {children}
        </main>

        {showAllPhotos && (
          <div className="fixed inset-0 z-50 bg-black overflow-y-auto">
            <div className="sticky top-0 z-10 bg-black p-4 flex justify-between items-center">
              <h2 className="text-lg sm:text-xl text-white font-medium">
                {displayGalleryTitle} - All Photos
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
                    key={`${photo}-${index}`}
                    className={editorialGalleryModalTileClass}
                    onClick={() => handlePhotoClick(index)}
                  >
                    <Image
                      src={getGalleryPhotoSrc(photo)}
                      alt={photoAlt(index)}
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
                  <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
                </div>
              )}
              <div
                className="relative h-full w-full touch-pinch-zoom"
                onClick={(e) => e.stopPropagation()}
                {...blockGalleryTouchPropagation}
              >
                <Image
                  src={getFullPhotoSrc(galleryPhotos[selectedPhotoIndex])}
                  alt={photoAlt(selectedPhotoIndex)}
                  fill
                  priority
                  draggable={false}
                  className={`object-contain transition-opacity duration-300 select-none ${
                    isImageLoading ? "opacity-0" : "opacity-100"
                  }`}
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

/** Private offer banner, in the visitor's language (we translate it ourselves). */
function OfferBanner({ offer }: { offer: SecretOffer }) {
  const lang = useSiteLanguage();
  const t = bookingT(lang);
  return (
    <div
      translate={lang === "en" ? undefined : "no"}
      className={`mx-auto mb-8 max-w-6xl px-4 sm:px-6 ${lang === "en" ? "" : "notranslate"}`}
    >
      <div className="rounded-lg border border-stone-300 bg-stone-50 px-5 py-4">
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500">{t("Private link")}</p>
          <LanguageSwitcher current={lang} />
        </div>
        <h2 className="mt-1 text-lg font-medium text-stone-900 sm:text-xl">{t(offer.headline)}</h2>
        <p className="mt-1 text-sm text-stone-600">{t(offer.blurb)}</p>
        <a
          href="#book"
          className="mt-3 inline-block rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
        >
          {t("Check dates and book")}
        </a>
      </div>
    </div>
  );
}

/** Language picker for private offer pages: every option is written in its own language. */
function LanguageSwitcher({ current }: { current: ReturnType<typeof useSiteLanguage> }) {
  return (
    <div
      role="group"
      aria-label="Language / 语言 / 語言 / Idioma"
      translate="no"
      className="notranslate self-end rounded-lg border-2 border-stone-900 bg-white p-1 shadow-sm sm:self-auto"
    >
      <p className="px-2 pb-1 pt-0.5 text-[11px] font-medium uppercase tracking-wider text-stone-500">
        🌐 Language · 语言 · 語言 · Idioma
      </p>
      <div className="flex flex-wrap gap-1">
        {LANGUAGE_OPTIONS.map((o) => {
          const active = o.lang === current;
          return (
            <button
              key={o.lang}
              type="button"
              lang={o.param}
              aria-pressed={active}
              onClick={() => setSiteLanguage(o.lang)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                active ? "bg-stone-900 text-white" : "text-stone-800 hover:bg-stone-100"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default PropertyListingLayout;
