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
  ALL_VILLAGE_CONDOS,
  VILLAGE_CONDOS_FAQ,
  VILLAGE_CORE_CONDOS,
  VILLAGE_HERO,
  VILLAGE_NORTH_CONDOS,
} from "@/data/blog/whistler-village-condo-rentals";
import { allArticles } from "@/utils/blogArticles";
import { SITE_URL } from "@/data/seo/business";

const SLUG = "whistler-village-condo-rentals";
const PUBLISH_DATE = "December 18, 2026";
const READ_TIME = "6 min read";

const RELATED = allArticles.filter((article) =>
  [
    "/post/ski-in-ski-out-condos-whistler",
    "/post/whistler-condos-ski-in-ski-out-vs-village",
    "/post/the-best-restaurants-in-whistler-canada-food-coffee-cocktails-more",
  ].includes(article.link)
);

const GROUPS = [
  {
    id: "village-core",
    heading: "In the heart of Whistler Village",
    intro:
      "On or just off the Village Stroll, with restaurants, cafes, shops and après right outside and both gondolas within walking distance.",
    homes: VILLAGE_CORE_CONDOS,
  },
  {
    id: "village-north",
    heading: "Village North: quieter, next to the groceries",
    intro:
      "A calmer stretch of the Village beside the Marketplace and Fresh St. Market. Still walkable to everything, a few minutes farther from the lifts.",
    homes: VILLAGE_NORTH_CONDOS,
  },
] as const;

export default function WhistlerVillageCondoRentalsPost() {
  const currentArticleLink = `/post/${SLUG}`;

  return (
    <>
      <BlogSeoHead
        keywords="Whistler Village condo rental, Whistler Village accommodation, Village North condo Whistler, Granite Court Whistler, Tyndall Lodge Whistler, Hearthstone Lodge Whistler, walk to lifts Whistler"
        faqItems={VILLAGE_CONDOS_FAQ}
        extraSchemas={[
          buildAreaGuideItemList(
            "AceHost condo rentals in Whistler Village",
            `${SITE_URL}${currentArticleLink}`,
            ALL_VILLAGE_CONDOS,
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
                Whistler Village Condo Rentals: Walk to Everything
              </h1>
              <div className="flex flex-wrap items-center text-sm text-gray-600 mb-4 gap-x-4">
                <span>Published: {PUBLISH_DATE}</span>
                <span className="hidden sm:inline" aria-hidden>
                  |
                </span>
                <span>{READ_TIME}</span>
              </div>
              <p className="text-lg sm:text-xl text-gray-800 leading-relaxed mb-5">
                Park once, then walk to the lifts, dinner and après. AceHost's
                condos and townhomes in Whistler Village and Village North.
              </p>
              <BlogBookNowPanel
                id="book-now-hero"
                placement="hero"
                compact
                headline="Find a Village Stay"
                supporting="Search live dates across AceHost's Whistler Village condos and the rest of our collection."
              />
              <AreaGuideSectionImage
                src={VILLAGE_HERO}
                alt="Tyndall Lodge exterior in Whistler Village on a winter evening"
                caption="Tyndall Stone Lodge, steps from Olympic Plaza in the heart of Whistler Village."
                priority
              />
            </div>

            <article className="prose prose-lg max-w-none">
              <h2
                id="why-the-village"
                className="text-3xl font-bold text-gray-900 mt-4 mb-4 scroll-mt-28"
              >
                Why stay in Whistler Village
              </h2>
              <p>
                Whistler Village is a pedestrian village at the base of both
                mountains. Stay here and everything is on foot: the Whistler and
                Blackcomb gondolas, restaurants and bars, grocery stores, shops and the Olympic Plaza. It is the easiest
                place to stay with a mixed group, where skiers head up the hill
                and everyone else has cafes, spas and shopping right outside.
              </p>
              <p>
                The tradeoff is that you walk to the lifts rather than skiing
                from the door. If that matters more to you, see our{" "}
                <Link href="/post/ski-in-ski-out-condos-whistler">
                  ski-in/ski-out condos
                </Link>
                , or weigh the two in{" "}
                <Link href="/post/whistler-condos-ski-in-ski-out-vs-village">
                  ski-in/ski-out vs. Village condos
                </Link>
                .
              </p>

              {GROUPS.map((group) => (
                <div key={group.id}>
                  <h2
                    id={group.id}
                    className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
                  >
                    {group.heading}
                  </h2>
                  <p>{group.intro}</p>
                  {group.homes.map((home) => (
                    <AreaGuideHomeCard key={home.href} home={home} />
                  ))}
                </div>
              ))}

              <BlogBookNowPanel
                id="book-now-properties"
                placement="properties"
                headline="Check Your Dates"
                supporting="Village condos book up early for holidays. Search your dates to see what's open."
              />

              <h2
                id="before-booking"
                className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
              >
                What to check before you book
              </h2>
              <ul>
                <li>
                  <strong>Walk to the lifts.</strong> It ranges from a few steps
                  at Hearthstone to about 15 minutes from Village North.
                </li>
                <li>
                  <strong>Hot tub.</strong> Granite Court, Hearthstone and
                  Valhalla have private hot tubs. The others share a building hot
                  tub.
                </li>
                <li>
                  <strong>Parking.</strong> Every condo in this guide includes
                  parking. Granite Court has two guaranteed stalls.
                </li>
                <li>
                  <strong>Bedrooms vs. sofa beds.</strong> Several condos use a
                  pullout to reach their guest count, so check the layout.
                </li>
              </ul>

              <h2
                id="faqs"
                className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
              >
                Whistler Village condo FAQ
              </h2>
              {VILLAGE_CONDOS_FAQ.map((item) => (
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
                headline="Book Your Whistler Village Stay"
                supporting="Book direct with AceHost, the local Whistler team that manages these homes, and check live availability."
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
