import Link from "next/link";
import Head from "next/head";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function Custom500() {
  return (
    <>
      <Head>
        <title>Something Went Wrong | AceHost Whistler</title>
        <meta
          name="description"
          content="AceHost ran into a problem loading this page. Please try again, or browse our Whistler luxury vacation rentals."
        />
        <meta name="robots" content="noindex, follow" />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navigation transparent={false} />

        <main className="flex-grow flex flex-col items-center justify-center px-4 py-16">
          <div className="max-w-2xl w-full text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
              Something Went Wrong
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              We could not load this page right now. Please try again in a
              moment, or head back to the homepage.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/"
                className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/properties"
                className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
              >
                Properties
              </Link>
              <Link
                href="/contact"
                className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
