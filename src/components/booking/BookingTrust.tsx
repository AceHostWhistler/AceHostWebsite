import { useEffect, useState } from "react";
import { BadgeCheck, CalendarCheck, Info, Lock, MapPin, Star } from "lucide-react";
import GoogleMark from "@/components/GoogleMark";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  HOMEPAGE_TESTIMONIALS,
} from "@/data/homepageTestimonials";

/** Green "live" dot + what the calendar is and how it's kept accurate. */
type T = (en: string) => string;
const same: T = (en) => en;

export function LiveSyncNote({ className = "", t = same }: { className?: string; t?: T }) {
  return (
    <p className={`flex items-start gap-2 text-sm text-stone-700 ${className}`}>
      <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
      <span>
        <strong className="mr-1 font-semibold text-stone-900">{t("Live availability.")}</strong>{" "}
        {t("This calendar is synced directly with our reservation system and every booking channel, and our team monitors it every day. If a date shows as open, it's open.")}
      </span>
    </p>
  );
}

/** Shown once a price comes back for the chosen dates. */
export function DatesConfirmedNote({ t = same }: { t?: T } = {}) {
  return (
    <p className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900 ring-1 ring-emerald-200">
      <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        <strong className="mr-1">{t("Your dates are available.")}</strong>{" "}
        {t("We just checked them live, and they're checked again the moment you book.")}
      </span>
    </p>
  );
}

/** Refund terms, shown with the price before the guest starts booking. */
export function NonRefundableNote({ t = same }: { t?: T } = {}) {
  return (
    <p className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200">
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        <strong className="mr-1">{t("All payments are non-refundable.")}</strong>{" "}
        {t("Please check your dates and guest count before you book.")}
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
export function GoogleReviewsCard({ className = "", t: tr = same }: { className?: string; t?: T }) {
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
          <GoogleMark className="h-7 w-7" />
          <span>
            <span className="flex items-center gap-1.5">
              <span className="text-base font-semibold text-stone-900">{GOOGLE_RATING.toFixed(1)}</span>
              <Stars rating={GOOGLE_RATING} />
            </span>
            <span className="block text-xs text-stone-600 group-hover:underline">
              {GOOGLE_REVIEW_COUNT} {tr("Google reviews")}
            </span>
          </span>
        </span>
        <span className="text-xs font-medium text-stone-700 underline underline-offset-2 group-hover:text-stone-900">
          {tr("Read reviews")}
        </span>
      </a>
      {review && (
        <figure className="mt-3 border-t border-stone-100 pt-3">
          <blockquote key={i} className="text-sm leading-relaxed text-stone-700">
            &ldquo;{review.text}&rdquo;
          </blockquote>
          <figcaption className="mt-1.5 text-xs font-medium text-stone-500">
            {review.name}, {tr("Google review")}
          </figcaption>
        </figure>
      )}
    </div>
  );
}

/** Small reasons-to-book-direct list under the booking button. */
export function BookDirectReasons({
  includeVipConcierge = false,
  t = same,
}: {
  includeVipConcierge?: boolean;
  t?: T;
} = {}) {
  const items = [
    { icon: BadgeCheck, text: t("Book directly with AceHost, the local team that manages this home") },
    { icon: Lock, text: t("Secure payment by Stripe. Your card details never touch our site") },
    ...(includeVipConcierge
      ? [{ icon: MapPin, text: t("Whistler-based team and VIP concierge on call for your whole stay") }]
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
