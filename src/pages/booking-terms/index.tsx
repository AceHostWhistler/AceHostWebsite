import Head from "next/head";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { BOOKING_TERMS, BOOKING_TERMS_INTRO, BOOKING_TERMS_VERSION } from "@/data/bookingTerms";

const updated = new Date(`${BOOKING_TERMS_VERSION}T12:00:00Z`).toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default function BookingTerms() {
  return (
    <>
      <Head>
        <title>Booking Terms and Conditions | AceHost</title>
        <meta
          name="description"
          content="The rental terms you agree to when you book an AceHost home: payment schedule, cancellations, security deposit, house rules and more."
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation />

        <section className="pt-24 pb-12">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h1 className="mb-3 text-4xl font-light tracking-tight text-gray-900">
              Booking Terms and Conditions
            </h1>
            <p className="mb-10 font-light text-gray-600">Last updated: {updated}</p>

            <div className="space-y-4 text-gray-700">
              {BOOKING_TERMS_INTRO.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {BOOKING_TERMS.map((s) => (
              <section key={s.title} className="mt-10">
                <h2 className="mb-3 text-xl font-medium text-gray-900">{s.title}</h2>
                <div className="space-y-3 text-gray-700">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            <p className="mt-12 border-t border-gray-200 pt-6 text-sm text-gray-600">
              Questions about these terms? Email{" "}
              <a className="underline" href="mailto:ben@acehost.ca">
                ben@acehost.ca
              </a>{" "}
              before you book and we&apos;ll gladly help. See also our{" "}
              <Link className="underline" href="/terms">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link className="underline" href="/privacy">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
