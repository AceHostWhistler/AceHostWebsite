import React from "react";
import Image from "next/image";
import Link from "next/link";

/** One home in an area guide post (Kadenwood, ski-in/ski-out condos, Village condos). */
export interface AreaGuideHome {
  name: string;
  /** Building or neighbourhood line shown above the name. */
  building: string;
  href: string;
  image: string;
  imageAlt: string;
  /** Bedrooms, baths, guests and so on, as one line. */
  stats: string;
  summary: string;
  features: readonly string[];
  /** Price line, matching the listing page. */
  rate: string;
}

export function AreaGuideSectionImage({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <figure className="not-prose my-8">
      <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-gray-100">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 896px"
          priority={priority}
          loading={priority ? undefined : "lazy"}
        />
      </div>
      <figcaption className="mt-3 text-sm text-gray-600 leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}

export function AreaGuideHomeCard({ home }: { home: AreaGuideHome }) {
  return (
    <article className="not-prose border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm mb-8">
      <div className="relative aspect-[16/9] bg-gray-100">
        <Image
          src={home.image}
          alt={home.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 896px"
          loading="lazy"
        />
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-sm text-gray-500 mb-1">{home.building}</p>
        <h3 className="text-xl font-semibold text-gray-900 mb-1 leading-snug">
          {home.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3">{home.stats}</p>
        <p className="text-gray-700 leading-relaxed mb-4">{home.summary}</p>
        <ul className="space-y-2 mb-4">
          {home.features.map((feature) => (
            <li
              key={feature}
              className="text-gray-700 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-gray-900"
            >
              {feature}
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-500 mb-5">{home.rate}</p>
        <Link
          href={home.href}
          className="inline-flex items-center justify-center min-h-12 px-6 rounded-lg bg-white text-gray-900 border border-gray-300 font-semibold hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
        >
          View Property
        </Link>
      </div>
    </article>
  );
}

/** Builds an ItemList schema of the homes in a guide, for Google. */
export function buildAreaGuideItemList(
  name: string,
  pageUrl: string,
  homes: readonly AreaGuideHome[],
  siteUrl: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${pageUrl}#homes`,
    name,
    numberOfItems: homes.length,
    itemListElement: homes.map((home, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: home.name,
      url: `${siteUrl}${home.href}`,
    })),
  };
}
