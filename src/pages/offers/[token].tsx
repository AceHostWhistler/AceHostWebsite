import React from "react";
import type { GetStaticPaths, GetStaticProps } from "next";
import PropertyListingLayout from "@/components/PropertyListingLayout";
import {
  GuestyMediaProvider,
  ListingWriteup,
  type ListingWriteupContent,
} from "@/components/listingWriteup";
import type { ListingData } from "@/data/listings/types";
import type { GuestyListingMedia } from "@/lib/guesty/media";
import { secretOfferByToken, secretOfferTokens, type SecretOffer } from "@/data/listings/secretOffers";
import { getStaticProps as getListingProps } from "@/pages/listings/[slug]";
import TranslatedListingDetails from "@/components/listingWriteup/TranslatedListingDetails";
import { useSiteLanguage } from "@/lib/siteLanguage";
import { listingTranslation } from "@/data/listings/translations";

/**
 * Private offer page: the listing page for one home, with a banner and its
 * booking panel pricing every stay with the offer's Guesty coupon. Unlisted
 * (no links, not in the sitemap, noindex) and 404 for unknown tokens.
 */
interface OfferPageProps {
  slug: string;
  listingData: ListingData;
  guesty: GuestyListingMedia | null;
  /** The home's writeup, from the listing page's getStaticProps. */
  writeup: ListingWriteupContent;
  offer: SecretOffer;
}

export default function OfferPage({ slug, listingData, guesty, writeup, offer }: OfferPageProps) {
  const lang = useSiteLanguage();
  const translated = listingTranslation(slug, lang);
  const photos = guesty ? guesty.photos.map((photo) => photo.url) : listingData.photos;

  return (
    <GuestyMediaProvider value={guesty}>
      <PropertyListingLayout listing={listingData} guesty={guesty} offer={offer}>
        {translated ? (
          <TranslatedListingDetails content={translated} />
        ) : (
          <ListingWriteup photos={photos} content={writeup} />
        )}
      </PropertyListingLayout>
    </GuestyMediaProvider>
  );
}

// Pre-rendered like the listing pages (next-i18next can't load its locale
// files from an on-demand server render on Vercel). Unknown tokens 404.
export const getStaticPaths: GetStaticPaths = async () => ({
  paths: secretOfferTokens.map((token) => ({ params: { token } })),
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<OfferPageProps> = async (context) => {
  const offer = secretOfferByToken(String(context.params?.token ?? ""));
  if (!offer) return { notFound: true };
  const slug = offer.path.replace(/^\/listings\//, "");
  const listing = await getListingProps({
    params: { slug },
    locale: context.locale,
    locales: context.locales,
    defaultLocale: context.defaultLocale,
  });
  if (!("props" in listing)) return { notFound: true };
  const props = await listing.props;
  return {
    props: { ...props, offer },
    revalidate: "revalidate" in listing ? listing.revalidate : undefined,
  };
};
