import React from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PropertyListingLayout from "@/components/PropertyListingLayout";
import { GuestyMediaProvider } from "@/components/listingWriteup";
import { getListing, listingSlugs } from "@/data/listings";
import { guestyListingForPath } from "@/data/guestyListingMap";
import type { ListingData } from "@/data/listings/types";
import type { GuestyListingMedia } from "@/lib/guesty/media";

interface ListingPageProps {
  slug: string;
  listingData: ListingData;
  /** Photos and bed layout from Guesty; null for homes not in Guesty. */
  guesty: GuestyListingMedia | null;
}

export default function ListingPage({ slug, listingData, guesty }: ListingPageProps) {
  const entry = getListing(slug);
  if (!entry) return null;

  const { Details } = entry;
  const photos = guesty ? guesty.photos.map((photo) => photo.url) : listingData.photos;

  return (
    <GuestyMediaProvider value={guesty}>
      <PropertyListingLayout listing={listingData} guesty={guesty}>
        <Details photos={photos} />
      </PropertyListingLayout>
    </GuestyMediaProvider>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: listingSlugs.map((slug) => ({ params: { slug } })),
    // blocking: pre-render all slugs at build time, but still generate on
    // first request in dev and for legacy id-based URLs redirected below
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<ListingPageProps> = async (
  context
) => {
  const slug = context.params?.slug as string;
  const entry = getListing(slug);

  if (!entry) {
    return { notFound: true };
  }

  const { Details: _Details, ...listingData } = entry;
  const { getGuestyMediaForPath, GUESTY_MEDIA_REVALIDATE_SEC } = await import(
    "@/lib/guesty/listingMedia"
  );
  const path = `/listings/${slug}`;
  let guesty = listingData.calendarOnly
    ? null
    : await getGuestyMediaForPath(path);
  if (listingData.preferWebsiteCopy && guesty) {
    const { title: _title, description: _description, sleeping: _sleeping, rooms: _rooms, ...rest } =
      guesty;
    guesty = {
      ...rest,
      sleeping: [],
      rooms: [],
      bedrooms: Number(listingData.header.bedrooms) || rest.bedrooms,
      beds: Number(listingData.header.beds) || rest.beds,
      bathrooms: Number(listingData.header.bathrooms) || rest.bathrooms,
      accommodates: Number(listingData.header.guests) || rest.accommodates,
    };
  }

  return {
    props: {
      slug,
      listingData,
      guesty,
      ...(await serverSideTranslations(context.locale || "en", ["common"])),
    },
    // Homes in Guesty refresh their photos and beds; others stay static.
    revalidate: guestyListingForPath(path) ? GUESTY_MEDIA_REVALIDATE_SEC : undefined,
  };
};
