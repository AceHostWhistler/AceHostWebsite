import React from "react";
import Head from "next/head";
import Link from "next/link";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Navigation from "@/components/Navigation";
import PageCoverBackground from "@/components/PageCoverBackground";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";
import { buildFaqPageSchema } from "@/lib/seo/schema";
import { SITE_FAQ_GROUPS, SITE_FAQ_ITEMS } from "@/data/siteFaqs";

const FAQPage = () => {
  const faqPageSchema = buildFaqPageSchema(SITE_FAQ_ITEMS);

  return (
    <>
      <Head>
        <title>
          FAQ - AceHost | Luxury Vacation Rental Properties in Whistler
        </title>
        <meta
          name="description"
          content="Answers about booking AceHost homes in Whistler, concierge, and property management."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqPageSchema),
          }}
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Navigation transparent />

        <main>
          <section className="relative overflow-hidden bg-stone-950 text-white">
            <PageCoverBackground src="/photos/page-covers/faq.jpg" />
            <div className="relative z-10 mx-auto max-w-3xl px-4 pb-10 pt-24 text-center sm:px-6 sm:pb-12 lg:px-8">
              <h1 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                FAQ
              </h1>
              <p className="mx-auto max-w-xl text-sm text-white/85 sm:text-base">
                Booking, concierge, and managing a home in Whistler. If it is
                not here,{" "}
                <Link href="/contact" className="underline underline-offset-4">
                  ask us.
                </Link>
              </p>
            </div>
          </section>

          <section className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-3xl space-y-12 px-4 sm:px-6 lg:px-8">
              {SITE_FAQ_GROUPS.map((group) => (
                <div key={group.title}>
                  <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-500">
                    {group.title}
                  </h2>
                  <FaqAccordion items={group.items} />
                </div>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-8">
                <p className="text-sm text-stone-600">Ready to look at homes?</p>
                <Link
                  href="/properties"
                  className="inline-flex items-center justify-center rounded-lg bg-stone-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800"
                >
                  View properties
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: 3600,
  };
};

export default FAQPage;
