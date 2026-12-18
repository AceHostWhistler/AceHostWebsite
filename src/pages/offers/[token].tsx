import React from "react";
import type { GetServerSideProps } from "next";
import PropertyListingLayout from "@/components/PropertyListingLayout";
import { GuestyMediaProvider } from "@/components/listingWriteup";
import { getListing } from "@/data/listings";
import type { ListingData } from "@/data/listings/types";
import type { GuestyListingMedia } from "@/lib/guesty/media";
import { secretOfferByToken, type SecretOffer } from "@/data/listings/secretOffers";
import { getStaticProps as getListingProps } from "@/pages/listings/[slug]";

/**
 * Private offer page: the listing page for one home, with a banner and its
 * booking panel pricing every stay with the offer's Guesty coupon. Unlisted
 * (no links, not in the sitemap, noindex) and 404 for unknown tokens.
 */
interface OfferPageProps {
  slug: string;
  listingData: ListingData;
  guesty: GuestyListingMedia | null;
  offer: SecretOffer;
}

export default function OfferPage({ slug, listingData, guesty, offer }: OfferPageProps) {
  const entry = getListing(slug);
  if (!entry) return null;
  const { Details } = entry;
  const photos = guesty ? guesty.photos.map((photo) => photo.url) : listingData.photos;

  return (
    <GuestyMediaProvider value={guesty}>
      <PropertyListingLayout listing={listingData} guesty={guesty} offer={offer}>
        <Details photos={photos} />
      </PropertyListingLayout>
    </GuestyMediaProvider>
  );
}

export const getServerSideProps: GetServerSideProps<OfferPageProps> = async (context) => {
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
  context.res.setHeader("X-Robots-Tag", "noindex, nofollow");
  context.res.setHeader("Cache-Control", "private, no-store");
  const props = await listing.props;
  return { props: { ...props, offer } };
};
