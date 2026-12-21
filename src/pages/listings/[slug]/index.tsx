import React from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PropertyListingLayout from "@/components/PropertyListingLayout";
import {
  GuestyMediaProvider,
  ListingWriteup,
  type ListingWriteupContent,
} from "@/components/listingWriteup";
import { getListing, listingSlugs } from "@/data/listings";
import { guestyListingForPath } from "@/data/guestyListingMap";
import type { ListingData } from "@/data/listings/types";
import type { GuestyListingMedia } from "@/lib/guesty/media";

interface ListingPageProps {
  slug: string;
  listingData: ListingData;
  /** Photos and bed layout from Guesty; null for homes not in Guesty. */
  guesty: GuestyListingMedia | null;
  /**
   * This home's writeup (what its details/<slug>.tsx renders). Sent as props
   * so the page's JavaScript holds one home's copy, not every listing's.
   */
  writeup: ListingWriteupContent;
}

export default function ListingPage({ listingData, guesty, writeup }: ListingPageProps) {
  const photos = guesty ? guesty.photos.map((photo) => photo.url) : listingData.photos;

  return (
    <GuestyMediaProvider value={guesty}>
      <PropertyListingLayout listing={listingData} guesty={guesty}>
        <ListingWriteup photos={photos} content={writeup} />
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
  const { listingWriteups } = await import("@/data/listings/writeupIndex");
  const { listingMetas } = await import("@/data/listings/listingMeta");
  const writeup = listingWriteups[slug];
  if (!writeup || !listingMetas[slug]) {
    // Fail the build rather than ship a listing without its copy or share tags.
    throw new Error(
      `Listing "${slug}" is missing from src/data/listings/writeupIndex.ts or listingMeta.ts`
    );
  }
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
      // JSON round trip drops undefined fields, which props cannot carry.
      writeup: JSON.parse(JSON.stringify(writeup)) as ListingWriteupContent,
      ...(await serverSideTranslations(context.locale || "en", ["common"])),
    },
    // Homes in Guesty refresh their photos and beds; others stay static.
    revalidate: guestyListingForPath(path) ? GUESTY_MEDIA_REVALIDATE_SEC : undefined,
  };
};
