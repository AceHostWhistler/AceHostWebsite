import type { ReactNode } from "react";

export interface ListingHeader {
  title: string;
  guests: number | string;
  bedrooms: number | string;
  bathrooms: number | string;
  beds?: number | string;
  priceRange: string;
  winterPrice?: string;
  holidayPrice?: string;
  airbnbLink?: string;
  contactLink?: string;
  contactText?: string;
}

export interface ListingSeo {
  title: string;
  description: string;
  keywords?: string;
  /** Hide from search engines. Used for calendar-only homes. */
  noindex?: boolean;
}

export interface ListingData {
  slug: string;
  photos: string[];
  seo: ListingSeo;
  /** Bookable from date search only. No property card, no sitemap, local photos. */
  calendarOnly?: boolean;
  /** Use website title, counts and writeup instead of Guesty listing copy. Photos still come from Guesty. */
  preferWebsiteCopy?: boolean;
  header: ListingHeader;
  /** Bullet-list highlights shown in editorial header (optional) */
  amenities?: string[];
  structuredData?: Record<string, unknown>;
  galleryTitle: string;
  photoAltPrefix: string;
  /** Optional Vimeo video id shown above the gallery */
  vimeoVideoId?: string;
  /** Accessible title for the Vimeo embed */
  vimeoTitle?: string;
  /** Hosted MP4 of the Vimeo tour, used when the Vimeo player cannot play in-page. */
  vimeoHostedSrc?: string;
  /** Optional direct MP4 fallback (legacy) */
  videoUrl?: string;
  /** Keep gallery in source order instead of seeded shuffle. */
  galleryPreserveOrder?: boolean;
  /** Photo paths excluded from the first preview grid and shown at the end. */
  galleryDeferPhotos?: string[];
  /** Compact 3x3 preview with a View all photos overlay. Tested on Forja first. */
  galleryPreview?: "mosaic";
}

export interface ListingDetailsProps {
  photos: string[];
}

export type ListingDetailsComponent = React.ComponentType<ListingDetailsProps>;

export interface ListingEntry extends ListingData {
  Details: ListingDetailsComponent;
}

export interface ListingPageProps {
  listing: ListingData;
  children?: ReactNode;
}
