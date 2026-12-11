import React, { useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { TestimonialItem } from "@/data/homepageTestimonials";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
} from "@/data/homepageTestimonials";
import { TRUST_STATS } from "@/data/listPropertyContent";
import { formatReviewDate } from "@/lib/formatReviewDate";
import GoogleMark from "@/components/GoogleMark";

export interface TestimonialsFooterLink {
  helperText: string;
  href: string;
  label: string;
}

interface GuestOwnerTestimonialsSectionProps {
  testimonials: TestimonialItem[];
  footerLink: TestimonialsFooterLink;
  source?: "google" | "airbnb";
  title?: string;
}

function formatGuestReviewName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length < 2) return fullName;
  return `${parts[0]} ${parts[parts.length - 1].charAt(0)}.`;
}

function isGuestRole(role: string): boolean {
  return role.toLowerCase().includes("guest");
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  const isGuest = isGuestRole(item.role);
  const displayName = isGuest ? formatGuestReviewName(item.name) : item.name;
  const when = formatReviewDate(item.publishedAt, item.date);

  return (
    <article className="w-[17.5rem] shrink-0 snap-start sm:w-[19.5rem]">
      <p className="line-clamp-5 text-[14.5px] leading-relaxed text-stone-700">
        {item.text}
      </p>
      <footer className="mt-4">
        <p className="text-sm font-medium text-stone-950">{displayName}</p>
        <p className="text-xs text-stone-500">
          {when}
          {item.role && !isGuest ? ` · ${item.role}` : ""}
        </p>
      </footer>
    </article>
  );
}

export default function GuestOwnerTestimonialsSection({
  testimonials,
  footerLink,
  source = "google",
  title = "Guest reviews",
}: GuestOwnerTestimonialsSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rating = TRUST_STATS.find((s) => s.label.includes("Rating"));
  const reviews = TRUST_STATS.find((s) => s.label.includes("Reviews"));

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    const width = card ? card.getBoundingClientRect().width + 24 : 320;
    el.scrollBy({ left: direction * width, behavior: "smooth" });
  };

  return (
    <section className="border-t border-stone-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-stone-950 sm:text-[1.75rem]">
            {title}
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous reviews"
              className="inline-flex h-8 w-8 items-center justify-center text-stone-400 transition-colors hover:text-stone-950"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next reviews"
              className="inline-flex h-8 w-8 items-center justify-center text-stone-400 transition-colors hover:text-stone-950"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {source === "google" ? (
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-stone-600 hover:text-stone-950"
            >
              <GoogleMark className="h-4 w-4" />
              <span className="font-medium text-stone-950">
                {GOOGLE_RATING.toFixed(1)}
              </span>
              <span className="flex" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-stone-950 text-stone-950"
                  />
                ))}
              </span>
              <span>{GOOGLE_REVIEW_COUNT} Google reviews</span>
            </a>
          ) : (
            <p className="text-sm text-stone-600">
              {rating?.value} on Airbnb
              {reviews ? ` · ${reviews.value} reviews` : ""}
            </p>
          )}
          <a
            href={footerLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-stone-950 underline-offset-4 hover:underline"
          >
            {footerLink.label}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((item, index) => (
            <TestimonialCard key={`${item.name}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
