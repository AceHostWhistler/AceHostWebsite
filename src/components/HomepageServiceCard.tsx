import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type HomepageServiceCardProps = {
  title: string;
  description: string;
  image: string;
  href: string;
  linkText: string;
};

/**
 * Visible from the first paint (no scroll-reveal): on a slow phone a card
 * that waits for JavaScript to fade in shows as a blank gap.
 */
export default function HomepageServiceCard({
  title,
  description,
  image,
  href,
  linkText,
}: HomepageServiceCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative flex min-h-[20rem] flex-1 flex-col justify-end overflow-hidden rounded-2xl bg-stone-800 sm:min-h-[21rem]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1440px) 32vw, 460px"
          className="object-cover image-zoom brightness-[0.78]"
          quality={80}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col p-5 sm:p-6">
          <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            <Link href={href} className="hover:text-white/90">
              {title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-[15px]">
            {description}
          </p>
          <Link
            href={href}
            className="mt-3 inline-flex items-center text-sm font-medium text-white"
          >
            {linkText}
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </article>
  );
}
