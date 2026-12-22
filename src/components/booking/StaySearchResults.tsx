import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Loader2, Users, BedDouble } from "lucide-react";
import PropertyCoverImage, { PROPERTY_CARD_FRAME_CLASS } from "@/components/PropertyCoverImage";
import { formatDate } from "./dates";
import { useDisplayCurrency } from "./currency";
import { getAllCatalogProperties } from "@/data/properties/catalog";
import { getPropertyListingPath } from "@/data/properties/listingPath";
import { GUESTY_LISTINGS } from "@/data/guestyListingMap";
import { CALENDAR_ONLY_SEARCH_CARDS } from "@/data/listings/calendarOnlySearch";
import { WEBSITE_DIRECT_LISTINGS } from "@/data/listings/websiteDirectBookings";
import { airbnbStayUrl } from "@/lib/airbnbStay";
import ContactHostButton from "./ContactHostButton";

export type Stay = { checkIn: string; checkOut: string; guests: number };

type Card = { name: string; image: string | null };
type Result = {
  path: string;
  title: string;
  guests: number;
  bedrooms: number;
  currency: string;
  nights: number;
  accommodationTotal: number;
  averageNightly: number;
  quoted?: boolean;
  airbnbLink?: string;
};

let cardCache: Record<string, Card> | null = null;
function searchCards(): Record<string, Card> {
  if (cardCache) return cardCache;
  const byPath = new Map(getAllCatalogProperties().map((p) => [getPropertyListingPath(p), p]));
  const cards: Record<string, Card> = {};
  for (const g of GUESTY_LISTINGS) {
    const p = byPath.get(g.path);
    const extra = CALENDAR_ONLY_SEARCH_CARDS[g.path];
    cards[g.path] = {
      name: p?.name ?? extra?.name ?? g.nickname.replace(/^[A-Z]+ - /, ""),
      image: p?.images?.[0] ?? extra?.image ?? null,
    };
  }
  for (const d of WEBSITE_DIRECT_LISTINGS) {
    if (cards[d.path]) continue;
    const extra = CALENDAR_ONLY_SEARCH_CARDS[d.path];
    cards[d.path] = {
      name: extra?.name ?? d.nickname,
      image: extra?.image ?? null,
    };
  }
  return (cardCache = cards);
}

/** Live Guesty availability for a stay, as property cards. */
export default function StaySearchResults({
  checkIn,
  checkOut,
  guests,
  onSettled,
}: Stay & { onSettled?: () => void }) {
  const cards = useMemo(searchCards, []);
  const { fmt, converted } = useDisplayCurrency();
  const [results, setResults] = useState<Result[] | null>(null);
  const [live, setLive] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(checkIn && checkOut));
  const onSettledRef = useRef(onSettled);
  onSettledRef.current = onSettled;

  useEffect(() => {
    if (!checkIn || !checkOut) {
      setLoading(false);
      return;
    }
    const ctrl = new AbortController();
    setLoading(true);
    setError("");
    fetch(`/api/guesty/search?${new URLSearchParams({ checkIn, checkOut, guests: String(guests) })}`, {
      signal: ctrl.signal,
    })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || "Search failed");
        setLive(j.live !== false);
        setResults(j.results);
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setResults(null);
          setError(e.message);
        }
      })
      .finally(() => {
        if (ctrl.signal.aborted) return;
        setLoading(false);
        onSettledRef.current?.();
      });
    return () => ctrl.abort();
  }, [checkIn, checkOut, guests]);

  const stayQuery = `?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`;
  const stayLabel =
    checkIn && checkOut
      ? `${formatDate(checkIn)} – ${formatDate(checkOut, { month: "short", day: "numeric", year: "numeric" })}`
      : undefined;

  return (
    <section aria-live="polite">
      {!checkIn || !checkOut ? (
        <p className="text-stone-600">Choose your dates to see available homes.</p>
      ) : loading ? (
        <p className="flex items-center gap-2 text-stone-600">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Checking live availability…
        </p>
      ) : error ? (
        <p className="text-red-700">{error}</p>
      ) : results && results.length === 0 ? (
        <div className="rounded-xl bg-stone-50 p-6 ring-1 ring-stone-200">
          <p className="font-medium text-stone-900">No homes are available for those exact dates.</p>
          <p className="mt-1 text-stone-600">
            Try shifting your dates or a longer stay. Some homes have minimum stays. Or{" "}
            <Link href="/contact" className="underline">contact us</Link> and we&apos;ll find you something.
          </p>
        </div>
      ) : results ? (
        <>
          {!live ? (
            <p className="mb-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-950 ring-1 ring-amber-200">
              Live AceHost calendars for most homes are briefly offline. Nest and Hygge can still be
              booked here when they match. For every other home, book these dates on Airbnb, or email
              us and we will confirm a direct rate.
            </p>
          ) : null}
          <p className="mb-5 text-sm text-stone-600">
            {results.length} {results.length === 1 ? "home" : "homes"}
            {live ? " available" : ""} ·{" "}
            {formatDate(checkIn)} – {formatDate(checkOut, { month: "short", day: "numeric", year: "numeric" })} ·{" "}
            {guests} {guests === 1 ? "guest" : "guests"}
          </p>
          <ul className="grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => {
              const card = cards[r.path];
              const quoted = r.quoted !== false && r.averageNightly > 0;
              const airbnb = r.airbnbLink
                ? airbnbStayUrl(r.airbnbLink, checkIn, checkOut, guests)
                : null;
              return (
                <li key={r.path}>
                  <div className="overflow-hidden rounded-xl bg-white ring-1 ring-stone-200 transition hover:shadow-lg">
                    <Link href={`${r.path}${stayQuery}#book`} className="group block">
                      <div className={PROPERTY_CARD_FRAME_CLASS}>
                        {card?.image ? (
                          <PropertyCoverImage
                            src={card.image}
                            alt={card.name}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : null}
                      </div>
                      <div className={quoted ? "p-4" : "p-4 pb-0"}>
                        <h3 className="font-semibold text-stone-900">{card?.name ?? r.title}</h3>
                        <p className="mt-1 flex items-center gap-4 text-sm text-stone-600">
                          <span className="flex items-center gap-1"><Users className="h-4 w-4" aria-hidden="true" /> {r.guests}</span>
                          <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" aria-hidden="true" /> {r.bedrooms} BR</span>
                        </p>
                        {quoted ? (
                          <>
                            <p className="mt-3 text-stone-900">
                              <span className="text-lg font-semibold">{converted ? "≈ " : ""}{fmt(r.averageNightly)}</span>
                              <span className="text-sm text-stone-600"> / night avg</span>
                            </p>
                            <p className="text-xs text-stone-500">
                              {fmt(r.accommodationTotal)} for {r.nights} nights before discounts, fees &amp; taxes
                            </p>
                          </>
                        ) : (
                          <p className="mt-3 text-sm text-stone-600">
                            {airbnb
                              ? "Book these dates on Airbnb, or enquire and we will confirm a direct rate."
                              : "Enquire about these dates. We will confirm if the home is free and send the direct rate."}
                          </p>
                        )}
                      </div>
                    </Link>
                    {quoted ? (
                      <div className="px-4 pb-4">
                        <ContactHostButton
                          className="w-full"
                          propertyName={card?.name ?? r.title}
                          guests={guests}
                          dates={stayLabel}
                        />
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2 p-4 pt-3">
                        {airbnb ? (
                          <a
                            href={airbnb}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
                          >
                            Book on Airbnb
                          </a>
                        ) : null}
                        <Link
                          href={`${r.path}${stayQuery}#book`}
                          className="rounded-full px-4 py-2 text-sm font-medium text-stone-900 ring-1 ring-stone-300 hover:bg-stone-100"
                        >
                          Enquire
                        </Link>
                        <ContactHostButton
                          className="!px-4 !py-2"
                          propertyName={card?.name ?? r.title}
                          guests={guests}
                          dates={stayLabel}
                        />
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </section>
  );
}
