import Head from "next/head";
import { useRouter } from "next/router";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StaySearchForm from "@/components/booking/StaySearchForm";
import StaySearchResults from "@/components/booking/StaySearchResults";

export default function BookPage() {
  const router = useRouter();
  const q = router.query;
  const checkIn = typeof q.checkIn === "string" ? q.checkIn : "";
  const checkOut = typeof q.checkOut === "string" ? q.checkOut : "";
  const guests = Number(q.guests) || 2;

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

          <div className="mt-10">
            <StaySearchResults
              key={`${checkIn}-${checkOut}-${guests}`}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
            />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: { ...(await serverSideTranslations(locale || "en", ["common"])) },
});
