import React from "react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogRelatedArticles from "@/components/BlogRelatedArticles";
import BlogBreadcrumbs from "@/components/blog/BlogBreadcrumbs";
import BlogSeoHead from "@/components/blog/BlogSeoHead";
import {
  BlogBookNowPanel,
  BlogMobileStickyBookBar,
} from "@/components/blog/BlogBookNowCta";
import {
  AreaGuideHomeCard,
  AreaGuideSectionImage,
  buildAreaGuideItemList,
} from "@/components/blog/AreaGuide";
import {
  KADENWOOD_FAQ,
  KADENWOOD_HERO,
  KADENWOOD_HOMES,
} from "@/data/blog/kadenwood-luxury-chalet-rentals";
import { allArticles } from "@/utils/blogArticles";
import { SITE_URL } from "@/data/seo/business";

const SLUG = "kadenwood-whistler-luxury-chalet-rentals";
const PUBLISH_DATE = "December 18, 2026";
const READ_TIME = "6 min read";

const RELATED = allArticles.filter((article) =>
  [
    "/post/whistler-mansion-rentals-largest-luxury-private-chalets",
    "/post/best-luxury-airbnb-ski-in-ski-out-vacation-rentals-in-whistler-for-large-groups",
    "/post/where-to-stay-in-whistler-winter",
  ].includes(article.link)
);

export default function KadenwoodLuxuryChaletRentalsPost() {
  const currentArticleLink = `/post/${SLUG}`;

  return (
    <>
      <BlogSeoHead
        keywords="Kadenwood Whistler, Kadenwood chalet rental, Kadenwood ski-in ski-out, Whistler luxury chalet rental, Kadenwood gondola, AceHost Kadenwood"
        faqItems={KADENWOOD_FAQ}
        extraSchemas={[
          buildAreaGuideItemList(
            "AceHost luxury chalet rentals in Kadenwood, Whistler",
            `${SITE_URL}${currentArticleLink}`,
            KADENWOOD_HOMES,
            SITE_URL
          ),
        ]}
      />

      <div className="min-h-screen bg-white overflow-x-hidden">
        <Navigation transparent={false} />

        <main className="pt-24 pb-28 md:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <BlogBreadcrumbs slug={SLUG} />
              <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-gray-900 mb-3 leading-tight">
                Kadenwood, Whistler: Luxury Ski-In Ski-Out Chalet Rentals
              </h1>
              <div className="flex flex-wrap items-center text-sm text-gray-600 mb-4 gap-x-4">
                <span>Published: {PUBLISH_DATE}</span>
                <span className="hidden sm:inline" aria-hidden>
                  |
                </span>
                <span>{READ_TIME}</span>
              </div>
              <p className="text-lg sm:text-xl text-gray-800 leading-relaxed mb-5">
                Private estates on Whistler Mountain, with ski-in/ski-out access
                and your own gondola down to Creekside.
              </p>
              <BlogBookNowPanel
                id="book-now-hero"
                placement="hero"
                compact
                headline="Check Kadenwood Dates"
                supporting="Search live availability across AceHost's Kadenwood homes and the rest of our Whistler collection."
              />
              <AreaGuideSectionImage
                src={KADENWOOD_HERO}
                alt="The Mountaintop in Kadenwood at dusk with its hot tub and barrel sauna"
                caption="The Mountaintop, one of AceHost's six homes in Kadenwood, high above Creekside."
                priority
              />
            </div>

            <article className="prose prose-lg max-w-none">
              <h2
                id="what-is-kadenwood"
                className="text-3xl font-bold text-gray-900 mt-4 mb-4 scroll-mt-28"
              >
                What makes Kadenwood different
              </h2>
              <p>
                Kadenwood is a private mountainside community on Whistler
                Mountain, set high above Whistler Creekside. The homes sit right
                on the slopes, surrounded by forest, with wide views across the
                valley. It is the quietest and most private way to stay in
                Whistler, and the neighbourhood most of our guests ask about by
                name.
              </p>
              <p>
                Two things set it apart. First, the homes are genuinely
                ski-in/ski-out, so ski days start at your door rather than in a
                lift line. Second, Kadenwood has its own private gondola,
                reserved for residents and their guests, that connects the
                neighbourhood with Creekside Village in approximately five
                minutes. Coffee, dinner and après in Creekside are a short ride
                away without anyone needing to drive.
              </p>
              <p>
                The homes themselves are large: AceHost's Kadenwood estates have
                7 to 9 bedrooms and sleep 16 to 18 guests, with hot tubs, saunas
                or steam rooms, and room for everyone to gather. They suit
                multi-family holidays, milestone celebrations and corporate
                retreats far better than a collection of separate condos.
              </p>

              <h2
                id="who-its-for"
                className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
              >
                Is Kadenwood the right fit?
              </h2>
              <p>
                <strong>Choose Kadenwood</strong> if skiing is the centre of the
                trip, your group is large, and you value privacy and space over
                walking to restaurants every night. It is ideal for families who
                want everyone under one roof and for groups who would rather
                cook, gather and soak at home after skiing.
              </p>
              <p>
                <strong>Consider the Village instead</strong> if your group
                wants to walk to dinner, shops and nightlife each evening. The
                main Whistler Village is a drive, taxi or private transfer from
                Kadenwood. Our guide to{" "}
                <Link href="/post/whistler-village-condo-rentals">
                  Whistler Village condo rentals
                </Link>{" "}
                covers those stays.
              </p>

              <h2
                id="kadenwood-homes"
                className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
              >
                AceHost's Kadenwood homes
              </h2>
              <p>
                Every home below is ski-in/ski-out with access to the private
                Kadenwood gondola. Prices are nightly in Canadian dollars and
                vary by date. Check live availability on each home's page.
              </p>

              {KADENWOOD_HOMES.map((home) => (
                <AreaGuideHomeCard key={home.href} home={home} />
              ))}

              <BlogBookNowPanel
                id="book-now-properties"
                placement="properties"
                headline="Book Your Kadenwood Stay"
                supporting="Search dates and group size to see which Kadenwood homes are open."
              />

              <h2
                id="getting-around"
                className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
              >
                Getting around from Kadenwood
              </h2>
              <p>
                <strong>Skiing.</strong> You ski out from the home onto Whistler
                Mountain and ski back in at the end of the day. Access depends on
                snow, so early and late in the season it is worth asking us how
                the route is running for your dates.
              </p>
              <p>
                <strong>Creekside.</strong> The private Kadenwood gondola runs
                between the neighbourhood and Creekside Village in approximately
                five minutes. Creekside has its own gondola, restaurants, cafes
                and grocery shopping.
              </p>
              <p>
                <strong>Whistler Village.</strong> Guests reach the main Village
                by car, private driver, taxi or ride app. Our{" "}
                <Link href="/concierge-service">VIP concierge</Link> can arrange
                drivers, airport transfers, private chefs, grocery stocking and
                ski rentals before you arrive.
              </p>

              <h2
                id="faqs"
                className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
              >
                Kadenwood FAQ
              </h2>
              {KADENWOOD_FAQ.map((item) => (
                <div key={item.question}>
                  <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-2">
                    {item.question}
                  </h3>
                  <p>{item.answer}</p>
                </div>
              ))}

              <BlogBookNowPanel
                id="book-now-footer"
                placement="footer"
                emphasis
                headline="Plan Your Kadenwood Getaway"
                supporting="Book direct with AceHost, the Whistler team that manages these homes, and check live availability for your dates."
              />

              <BlogRelatedArticles
                currentArticleLink={currentArticleLink}
                articles={RELATED}
                showBookingCtas={false}
              />
            </article>
          </div>
        </main>

        <Footer />
        <BlogMobileStickyBookBar heroSelector="#book-now-hero" />
      </div>
    </>
  );
}
