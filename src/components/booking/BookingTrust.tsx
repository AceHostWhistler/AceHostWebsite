import { useEffect, useState } from "react";
import { BadgeCheck, CalendarCheck, Lock, MapPin, Star } from "lucide-react";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  HOMEPAGE_TESTIMONIALS,
} from "@/data/homepageTestimonials";

/** Green "live" dot + what the calendar is and how it's kept accurate. */
export function LiveSyncNote({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-sm text-stone-700 ${className}`}>
      <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
      <span>
        <strong className="mr-1 font-semibold text-stone-900">Live availability.</strong>{" "}This calendar is synced
        directly with our reservation system and every booking channel, and our team monitors it every day. If
        a date shows as open, it&apos;s open.
      </span>
    </p>
  );
}

/** Shown once a price comes back for the chosen dates. */
export function DatesConfirmedNote() {
  return (
    <p className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900 ring-1 ring-emerald-200">
      <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        <strong className="mr-1">Your dates are available.</strong>{" "}
        We just checked them live, and they&apos;re checked again the moment you book.
      </span>
    </p>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-stone-300"}`}
        />
      ))}
    </span>
  );
}

// Short, punchy reviews read best in a small card.
const SHORT_REVIEWS = HOMEPAGE_TESTIMONIALS.filter((t) => t.text.length <= 320);

/** Google rating + a rotating guest review, linking to the Google profile. */
export function GoogleReviewsCard({ className = "" }: { className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (SHORT_REVIEWS.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % SHORT_REVIEWS.length), 7000);
    return () => clearInterval(t);
  }, []);
  const review = SHORT_REVIEWS[i];

  return (
    <div className={`rounded-xl bg-white p-4 ring-1 ring-stone-200 ${className}`}>
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-3"
      >
        <span className="flex items-center gap-2">
          <GoogleG />
          <span>
            <span className="flex items-center gap-1.5">
              <span className="text-base font-semibold text-stone-900">{GOOGLE_RATING.toFixed(1)}</span>
              <Stars rating={GOOGLE_RATING} />
            </span>
            <span className="block text-xs text-stone-600 group-hover:underline">
              {GOOGLE_REVIEW_COUNT} Google reviews
            </span>
          </span>
        </span>
        <span className="text-xs font-medium text-stone-700 underline underline-offset-2 group-hover:text-stone-900">
          Read reviews
        </span>
      </a>
      {review && (
        <figure className="mt-3 border-t border-stone-100 pt-3">
          <blockquote key={i} className="text-sm leading-relaxed text-stone-700">
            &ldquo;{review.text}&rdquo;
          </blockquote>
          <figcaption className="mt-1.5 text-xs font-medium text-stone-500">
            {review.name}, Google review
          </figcaption>
        </figure>
      )}
    </div>
  );
}

/** Small reasons-to-book-direct list under the booking button. */
export function BookDirectReasons({
  includeVipConcierge = false,
}: {
  includeVipConcierge?: boolean;
} = {}) {
  const items = [
    { icon: BadgeCheck, text: "Book directly with AceHost, the local team that manages this home" },
    { icon: Lock, text: "Secure payment by Stripe. Your card details never touch our site" },
    ...(includeVipConcierge
      ? [{ icon: MapPin, text: "Whistler-based team and VIP concierge on call for your whole stay" }]
      : []),
  ];
  return (
    <ul className="mt-4 space-y-2 border-t border-stone-200 pt-4">
      {items.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-start gap-2 text-xs text-stone-600">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-7 w-7 shrink-0" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
