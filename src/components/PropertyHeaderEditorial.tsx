import React from "react";
import Link from "next/link";
import Head from "next/head";
import { useRouter } from "next/router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { airbnbButtonPill } from "@/lib/airbnbButtonStyles";
import { listingColumnClass } from "@/lib/editorialPropertyLayout";
import type { PropertyGeo } from "@/data/seo/propertyGeo";
import { getPropertyGeoByPath } from "@/data/seo/propertyGeo";
import { getPropertyCardCoverImage } from "@/lib/seo/propertyCardCovers";
import {
  buildBreadcrumbSchema,
  buildVacationRentalSchema,
  getBreadcrumbParent,
  pathFromSiteUrl,
} from "@/lib/seo/schema";
import { SITE_URL } from "@/data/seo/business";
import { getPrimaryPricePeriodLabel } from "@/lib/pricePeriodLabel";
import { formatDisplayedPrice } from "@/lib/formatDisplayedPrice";
import {
  shareImageMimeType,
  toAbsoluteImageUrl,
  toShareImagePath,
} from "@/lib/seo/socialShare";

interface PropertyHeaderEditorialProps {
  title: string;
  guests: number | string;
  bedrooms: number | string;
  beds?: number | string;
  bathrooms: number | string;
  priceRange: string;
  winterPrice?: string;
  holidayPrice?: string;
  airbnbLink?: string;
  /** In-page link to the live direct-booking panel (e.g. "#book"). */
  directBookingHref?: string;
  contactLink?: string;
  contactText?: string;
  amenities?: string[];
  onMorePhotosClick?: () => void;
  geo?: PropertyGeo;
  schemaImages?: string[];
  /** Absolute share image (og:image, schema). Wins over the catalog cover. */
  shareImageUrl?: string;
  /** Keep the full title string in the H1 instead of splitting on | */
  keepFullTitleInH1?: boolean;
  /** Tighter vertical padding, same type size and width. */
  compact?: boolean;
  /** Translates visible labels (private offer pages in other languages). */
  t?: (en: string) => string;
}

const sameText = (en: string) => en;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function parseTitleParts(title: string) {
  const parts = title.split("|").map((p) => p.trim()).filter(Boolean);
  return {
    primary: parts[0] ?? title,
    secondary: parts.slice(1).join(" · "),
  };
}

function parsePriceAmount(raw: string): { amount: string; note?: string } {
  const segments = raw
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
  const primary = segments[0] ?? raw;
  const amountMatch = primary.match(
    /(\$[\d,]+(?:\.\d+)?(?:\s*[-–]\s*\$?[\d,]+(?:\.\d+)?)?\+?)/
  );
  if (!amountMatch) {
    return { amount: primary, note: segments.slice(1).join(" · ") || undefined };
  }
  const amount = amountMatch[1];
  const after = primary.slice(amountMatch.index! + amount.length).trim();
  const noteParts = [after, ...segments.slice(1)].filter(Boolean);
  return {
    amount,
    note: noteParts.length > 0 ? noteParts.join(" · ") : undefined,
  };
}

function stripLabelFromNote(note: string | undefined, labels: string[]): string | undefined {
  if (!note) return undefined;
  const lowered = labels.map((l) => l.toLowerCase());
  const cleaned = note
    .split(" · ")
    .map((p) => p.trim())
    .filter((p) => {
      const pl = p.toLowerCase();
      return !lowered.some((l) => pl === l || pl.includes(l));
    })
    .join(" · ");
  return cleaned || undefined;
}

interface PriceRowProps {
  season: string;
  t?: (en: string) => string;
  value: string;
  highlight?: boolean;
  compact?: boolean;
}

function PriceRow({ season, value, highlight, compact, t = sameText }: PriceRowProps) {
  const { amount, note } = parsePriceAmount(formatDisplayedPrice(value));
  const detail = stripLabelFromNote(note, [
    season,
    "nightly",
    "per night",
    "winter",
    "holidays",
    "christmas",
    "private butler included",
    "private butler",
    "butler included",
    "butler",
  ]);

  return (
    <div
      className={`flex flex-col gap-0.5 border-b border-stone-200/90 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 ${
        compact ? "py-1" : "py-2"
      } ${
        highlight ? "bg-amber-50/60 -mx-4 px-4 sm:mx-0 sm:px-0 sm:bg-transparent" : ""
      }`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-500">
        {t(season)}
      </span>
      <div className="text-left sm:text-right">
        <span className="text-base tracking-tight text-stone-900 sm:text-lg">
          {amount}
        </span>
        {detail && (
          <p
            className={`mt-1 text-xs leading-snug ${
              highlight ? "text-amber-900/80" : "text-stone-500"
            }`}
          >
            {detail}
          </p>
        )}
      </div>
    </div>
  );
}

const PropertyHeaderEditorial: React.FC<PropertyHeaderEditorialProps> = ({
  title,
  guests,
  bedrooms,
  beds,
  bathrooms,
  priceRange,
  winterPrice,
  holidayPrice,
  airbnbLink,
  directBookingHref,
  contactLink,
  contactText = "Contact Us",
  amenities = [],
  onMorePhotosClick,
  geo: geoProp,
  schemaImages,
  shareImageUrl: shareImageOverride,
  keepFullTitleInH1 = false,
  compact = true,
  t = sameText,
}) => {
  const router = useRouter();
  const [cleanPath] = (router.asPath || "/").split(/[?#]/);
  const canonicalPath =
    cleanPath.endsWith("/") && cleanPath !== "/"
      ? cleanPath.slice(0, -1)
      : cleanPath;
  const slug =
    typeof router.query.slug === "string" ? router.query.slug : undefined;
  const listingLookupPath =
    slug && (router.pathname || "").includes("[slug]")
      ? (router.pathname || "").replace("[slug]", slug)
      : canonicalPath;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const geo = geoProp ?? getPropertyGeoByPath(listingLookupPath);

  const { primary, secondary } = parseTitleParts(title);
  const h1Text = keepFullTitleInH1 ? title : primary;
  const subtitle = keepFullTitleInH1 ? undefined : secondary;
  const toNumber = (value: number | string | undefined): number | undefined => {
    if (value === undefined) return undefined;
    if (typeof value === "number") return value;
    const match = String(value).match(/\d+(\.\d+)?/);
    return match ? Number(match[0]) : undefined;
  };

  const guestCount = toNumber(guests);
  const bedroomCount = toNumber(bedrooms);

  const breadcrumbSchema = buildBreadcrumbSchema(title, canonicalUrl);
  const breadcrumbParent = getBreadcrumbParent(canonicalUrl);
  const breadcrumbParentPath = pathFromSiteUrl(breadcrumbParent.item);
  const coverImage =
    getPropertyCardCoverImage(listingLookupPath) ??
    schemaImages?.[0] ??
    getPropertyCardCoverImage(canonicalPath);
  const shareImageUrl =
    shareImageOverride ??
    (coverImage ? toAbsoluteImageUrl(coverImage) : undefined);
  const vacationRentalSchema = buildVacationRentalSchema({
    title,
    url: canonicalUrl,
    geo,
    bedroomCount,
    guestCount,
    images: shareImageUrl ? [shareImageUrl] : undefined,
  });

  const specs = [
    { value: String(guests), label: "Guests" },
    { value: String(bedrooms), label: "Bedrooms" },
    ...(beds ? [{ value: String(beds), label: "Beds" }] : []),
    { value: String(bathrooms), label: "Baths" },
  ];

  const holidayHasBooked =
    holidayPrice?.toLowerCase().includes("booked") ?? false;

  return (
    <>
      <Head>
        {shareImageUrl ? (
          <meta key="og:image" property="og:image" content={shareImageUrl} />
        ) : null}
        {shareImageUrl ? (
          <meta
            key="og:image:secure_url"
            property="og:image:secure_url"
            content={shareImageUrl}
          />
        ) : null}
        {shareImageUrl ? (
          <meta key="og:image:alt" property="og:image:alt" content={title} />
        ) : null}
        {shareImageUrl ? (
          <meta
            key="og:image:type"
            property="og:image:type"
            content={shareImageMimeType(toShareImagePath(coverImage))}
          />
        ) : null}
        {shareImageUrl ? (
          <link key="image_src" rel="image_src" href={shareImageUrl} />
        ) : null}
        {shareImageUrl ? (
          <meta
            key="twitter:card"
            name="twitter:card"
            content="summary_large_image"
          />
        ) : null}
        {shareImageUrl ? (
          <meta
            key="twitter:image"
            name="twitter:image"
            content={shareImageUrl}
          />
        ) : null}
        {shareImageUrl ? (
          <meta
            key="twitter:image:alt"
            name="twitter:image:alt"
            content={title}
          />
        ) : null}
        <link rel="up" href={breadcrumbParent.item} />
        <link rel="bookmark" href={canonicalUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(vacationRentalSchema),
          }}
        />
      </Head>
      <nav aria-label="Breadcrumb" className="sr-only">
        <Link href="/">Home</Link>
        <Link href={breadcrumbParentPath}>{breadcrumbParent.name}</Link>
        <Link href={canonicalPath || "/"}>{title}</Link>
      </nav>

      <header className={`${listingColumnClass} mb-6 mt-4 font-sans text-stone-900 sm:mb-8 sm:mt-6`}>
        <div className="overflow-hidden border border-black bg-[#f6f3ed]">
        {/* Title band */}
        <div
          className={`border-b border-black bg-[#1c1917] px-4 text-stone-100 sm:px-6 ${
            compact ? "py-2.5 sm:py-3.5" : "py-5 sm:py-7"
          }`}
        >
          <h1 className="text-[1.5rem] font-medium leading-[1.1] tracking-tight sm:text-[2.05rem] md:text-[2.45rem]">
            {t(h1Text)}
          </h1>
          {subtitle && (
            <p
              className={`max-w-xl text-[12px] font-normal tracking-wide text-stone-300 sm:text-[13.5px] ${
                compact ? "mt-1" : "mt-1.5"
              }`}
            >
              {t(subtitle)}
            </p>
          )}
        </div>

        {/* Spec rail */}
        <div className="border-b border-black bg-[#ebe6dc]">
          <div className="flex flex-wrap divide-x divide-black">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className={`flex min-w-[25%] flex-1 flex-col items-center px-3 sm:min-w-0 ${
                  compact ? "py-1.5 sm:py-2" : "py-3 sm:py-3.5"
                }`}
              >
                <span className="text-[1.6875rem] font-medium leading-none text-stone-900 sm:text-[1.875rem]">
                  {spec.value}
                </span>
                <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-stone-600">
                  {t(spec.label)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities */}
        {amenities.length > 0 && (
          <div className="border-b border-black bg-[#f6f3ed]">
            <div
              className={`px-4 sm:px-6 ${
                compact ? "py-2 sm:py-2.5" : "py-4 sm:py-5"
              }`}
            >
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-stone-500">
                {t("Amenities")}
              </h2>
              <ul
                className={`grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3 ${
                  compact ? "mt-1.5 gap-y-1" : "mt-2 gap-y-1.5"
                }`}
              >
                {amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[12px] leading-snug text-stone-800"
                  >
                    <span
                      className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 bg-black"
                      aria-hidden
                    />
                    {t(item)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Pricing + actions */}
        <div
          className={`px-4 sm:px-6 ${
            compact ? "py-2.5 sm:py-3" : "py-5 sm:py-6"
          }`}
        >
          <div
            className={`grid lg:grid-cols-[1fr_minmax(195px,240px)] ${
              compact ? "gap-3 lg:gap-6" : "gap-5 lg:gap-8"
            }`}
          >
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-stone-500">
                {t("Rates")}
              </h2>
              <div className={compact ? "mt-0.5" : "mt-1"}>
                <PriceRow
                  season={getPrimaryPricePeriodLabel(priceRange)}
                  value={priceRange}
                  compact={compact}
                  t={t}
                />
                {winterPrice && (
                  <PriceRow
                    season="Winter"
                    value={winterPrice}
                    compact={compact}
                    t={t}
                  />
                )}
                {holidayPrice && (
                  <PriceRow
                    season="Holidays"
                    value={holidayPrice}
                    highlight={holidayHasBooked}
                    compact={compact}
                    t={t}
                  />
                )}
              </div>
            </div>

            <div className="flex flex-col justify-center gap-2 lg:border-l lg:border-stone-300/60 lg:pl-6">
              {directBookingHref && (
                <a
                  href={directBookingHref}
                  className="group flex w-full items-center justify-between rounded-full bg-[#1c1917] px-5 py-2.5 text-[12px] font-semibold tracking-wide text-stone-100 shadow-sm transition-colors hover:bg-stone-800"
                >
                  {t("Book direct and save")}
                  <ArrowDown className="h-4 w-4 opacity-70 transition-transform group-hover:translate-y-0.5" />
                </a>
              )}
              {airbnbLink ? (
                <a
                  href={airbnbLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer-when-downgrade"
                  className={airbnbButtonPill}
                >
                  {t("Book on Airbnb")}
                  <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : contactLink ? (
                <Link
                  href={contactLink}
                  className="flex w-full items-center justify-between rounded-full bg-[#1c1917] px-5 py-2.5 text-[12px] font-semibold tracking-wide text-stone-100 shadow-sm transition-colors hover:bg-stone-800"
                >
                  {contactText}
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </Link>
              ) : (
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-between rounded-full bg-[#1c1917] px-5 py-2.5 text-[12px] font-semibold tracking-wide text-stone-100 shadow-sm transition-colors hover:bg-stone-800"
                >
                  Book Now
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </Link>
              )}

              <div
                className={`flex flex-col gap-1.5 border-t border-stone-300/60 ${
                  compact ? "mt-2 pt-2" : "mt-3 pt-3"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    onMorePhotosClick
                      ? onMorePhotosClick()
                      : scrollToId("photos")
                  }
                  className="text-left text-xs font-medium text-stone-800 underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-600 hover:decoration-stone-600"
                >
                  {t("View all photos")}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId("details")}
                  className="text-left text-xs font-medium text-stone-800 underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-600 hover:decoration-stone-600"
                >
                  {t("Property details")}
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </header>
    </>
  );
};

export default PropertyHeaderEditorial;
