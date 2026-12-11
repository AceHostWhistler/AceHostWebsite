import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { Loader2, Users, BedDouble } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PropertyCoverImage, { PROPERTY_CARD_FRAME_CLASS } from "@/components/PropertyCoverImage";
import StaySearchForm from "@/components/booking/StaySearchForm";
import { formatDate, formatMoney } from "@/components/booking/dates";
import { getAllCatalogProperties } from "@/data/properties/catalog";
import { getPropertyListingPath } from "@/data/properties/listingPath";
import { GUESTY_LISTINGS } from "@/data/guestyListingMap";

type Card = { name: string; image: string | null; location: string };
type Result = {
  path: string;
  title: string;
  guests: number;
  bedrooms: number;
  currency: string;
  nights: number;
  accommodationTotal: number;
  averageNightly: number;
};

type Props = { cards: Record<string, Card> };

export default function BookPage({ cards }: Props) {
  const router = useRouter();
  const q = router.query;
  const checkIn = typeof q.checkIn === "string" ? q.checkIn : "";
  const checkOut = typeof q.checkOut === "string" ? q.checkOut : "";
  const guests = Number(q.guests) || 2;

  const [results, setResults] = useState<Result[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!router.isReady || !checkIn || !checkOut) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError("");
    fetch(`/api/guesty/search?${new URLSearchParams({ checkIn, checkOut, guests: String(guests) })}`, {
      signal: ctrl.signal,
    })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || "Search failed");
        setResults(j.results);
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setResults(null);
          setError(e.message);
        }
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [router.isReady, checkIn, checkOut, guests]);

  const stayQuery = `?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`;

  return (
    <>
      <Head>
        <title>Search Available Homes | Book Direct - AceHost</title>
        <meta
          name="description"
          content="Search AceHost luxury vacation homes in Whistler, Vancouver and beyond by your dates. Live availability and pricing, book direct."
        />
        <meta name="robots" content="noindex, follow" />
      </Head>
      <div className="min-h-screen bg-white">
        <Navigation transparent={false} />
        <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Find your stay
          </h1>
          <p className="mt-2 text-stone-600">Live availability and pricing for every AceHost home.</p>

          <div className="mt-6 rounded-xl bg-stone-50 p-4 ring-1 ring-stone-200 sm:p-5">
            {router.isReady && (
              <StaySearchForm
                key={`${checkIn}-${checkOut}-${guests}`}
                layout="inline"
                initialCheckIn={checkIn}
                initialCheckOut={checkOut}
                initialGuests={guests}
              />
            )}
          </div>

          <section className="mt-10" aria-live="polite">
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
                <p className="mb-5 text-sm text-stone-600">
                  {results.length} {results.length === 1 ? "home" : "homes"} available ·{" "}
                  {formatDate(checkIn)} – {formatDate(checkOut, { month: "short", day: "numeric", year: "numeric" })} ·{" "}
                  {guests} {guests === 1 ? "guest" : "guests"}
                </p>
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((r) => {
                    const card = cards[r.path];
                    return (
                      <li key={r.path}>
                        <Link
                          href={`${r.path}${stayQuery}#book`}
                          className="group block overflow-hidden rounded-xl ring-1 ring-stone-200 transition hover:shadow-lg"
                        >
                          <div className={PROPERTY_CARD_FRAME_CLASS}>
                            {card?.image ? (
                              <PropertyCoverImage
                                src={card.image}
                                alt={card.name}
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : null}
                          </div>
                          <div className="p-4">
                            <h2 className="font-semibold text-stone-900">{card?.name ?? r.title}</h2>
                            <p className="mt-1 flex items-center gap-4 text-sm text-stone-600">
                              <span className="flex items-center gap-1"><Users className="h-4 w-4" aria-hidden="true" /> {r.guests}</span>
                              <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" aria-hidden="true" /> {r.bedrooms} BR</span>
                            </p>
                            <p className="mt-3 text-stone-900">
                              <span className="text-lg font-semibold">{formatMoney(r.averageNightly, r.currency)}</span>
                              <span className="text-sm text-stone-600"> / night avg</span>
                            </p>
                            <p className="text-xs text-stone-500">
                              {formatMoney(r.accommodationTotal, r.currency)} for {r.nights} nights before discounts, fees &amp; taxes
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : null}
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async ({ locale }) => {
  const byPath = new Map(getAllCatalogProperties().map((p) => [getPropertyListingPath(p), p]));
  const cards: Record<string, Card> = {};
  for (const g of GUESTY_LISTINGS) {
    const p = byPath.get(g.path);
    cards[g.path] = {
      name: p?.name ?? g.nickname.replace(/^[A-Z]+ - /, ""),
      image: p?.images?.[0] ?? null,
      location: p?.location ?? "",
    };
  }
  return {
    props: { cards, ...(await serverSideTranslations(locale || "en", ["common"])) },
    revalidate: 3600,
  };
};
