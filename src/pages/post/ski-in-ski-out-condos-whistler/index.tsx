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
  ALL_SKI_CONDOS,
  BLACKCOMB_SLOPESIDE_CONDOS,
  CREEKSIDE_SKI_CONDOS,
  SHORT_WALK_CONDOS,
  SKI_CONDOS_FAQ,
  SKI_CONDOS_HERO,
} from "@/data/blog/ski-in-ski-out-condos-whistler";
import { allArticles } from "@/utils/blogArticles";
import { SITE_URL } from "@/data/seo/business";

const SLUG = "ski-in-ski-out-condos-whistler";
const PUBLISH_DATE = "December 18, 2026";
const READ_TIME = "7 min read";

const RELATED = allArticles.filter((article) =>
  [
    "/post/whistler-condos-ski-in-ski-out-vs-village",
    "/post/best-condo-rentals-in-whistler",
    "/post/whistler-village-condo-rentals",
  ].includes(article.link)
);

const GROUPS = [
  {
    id: "on-blackcomb",
    heading: "On the slopes at Blackcomb",
    intro:
      "These buildings sit beside, or just across the street from, Blackcomb ski runs near the Upper Village. Ski down to the Blackcomb Gondola in the morning and ski home at the end of the day.",
    homes: BLACKCOMB_SLOPESIDE_CONDOS,
  },
  {
    id: "short-walk",
    heading: "A short walk to the run, close to both villages",
    intro:
      "A few minutes on foot to a ski point, with the Village and Upper Village also within walking distance. A good middle ground for groups with skiers and non-skiers.",
    homes: SHORT_WALK_CONDOS,
  },
  {
    id: "creekside",
    heading: "Whistler Mountain, above Creekside",
    intro:
      "Mountainside condos in Taluswood with access to the Dave Murray Downhill and the Creekside Gondola. Quieter, with Creekside shops and restaurants a short drive away.",
    homes: CREEKSIDE_SKI_CONDOS,
  },
] as const;

export default function SkiInSkiOutCondosWhistlerPost() {
  const currentArticleLink = `/post/${SLUG}`;

  return (
    <>
      <BlogSeoHead
        keywords="ski-in ski-out condos Whistler, Whistler ski-in ski-out condo rental, Blackcomb ski-in ski-out condo, Woodrun Lodge, The Aspens Whistler, The Marquise Whistler, Bluffs Taluswood"
        faqItems={SKI_CONDOS_FAQ}
        extraSchemas={[
          buildAreaGuideItemList(
            "AceHost ski-in/ski-out condo rentals in Whistler",
            `${SITE_URL}${currentArticleLink}`,
            ALL_SKI_CONDOS,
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
                Ski-In Ski-Out Condos in Whistler
              </h1>
              <div className="flex flex-wrap items-center text-sm text-gray-600 mb-4 gap-x-4">
                <span>Published: {PUBLISH_DATE}</span>
                <span className="hidden sm:inline" aria-hidden>
                  |
                </span>
                <span>{READ_TIME}</span>
              </div>
              <p className="text-lg sm:text-xl text-gray-800 leading-relaxed mb-5">
                Every AceHost condo where you can ski from the door, or close to
                it, with exactly how you get on and off the mountain.
              </p>
              <BlogBookNowPanel
                id="book-now-hero"
                placement="hero"
                compact
                headline="Find a Ski-In Ski-Out Condo"
                supporting="Search live dates across AceHost's slopeside condos and the rest of our Whistler collection."
              />
              <AreaGuideSectionImage
                src={SKI_CONDOS_HERO}
                alt="Aerial winter view of The Aspens beside a Blackcomb ski run"
                caption="The Aspens sits beside the ski run on Blackcomb Mountain."
                priority
              />
            </div>

            <article className="prose prose-lg max-w-none">
              <h2
                id="why-ski-in"
                className="text-3xl font-bold text-gray-900 mt-4 mb-4 scroll-mt-28"
              >
                Why book a ski-in/ski-out condo
              </h2>
              <p>
                A ski-in/ski-out condo takes the logistics out of a ski trip. No
                shuttle, no carrying skis through the Village, no lining up for
                lockers. You step out, click in and go, then come back for lunch
                or a nap whenever you like. For couples and small families, a
                condo gives you that convenience at a fraction of the cost of a
                slopeside chalet.
              </p>
              <p>
                &quot;Ski-in/ski-out&quot; is used loosely in Whistler, so below
                we say exactly how each condo connects to the mountain. If you
                are still deciding between the slopes and the Village, start
                with{" "}
                <Link href="/post/whistler-condos-ski-in-ski-out-vs-village">
                  ski-in/ski-out vs. Village condos
                </Link>
                . For larger groups, our{" "}
                <Link href="/post/kadenwood-whistler-luxury-chalet-rentals">
                  Kadenwood chalets
                </Link>{" "}
                are ski-in/ski-out homes for 16 to 18 guests.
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
                supporting="Availability changes daily in winter. Search your dates to see which slopeside condos are open."
              />

              <h2
                id="before-booking"
                className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
              >
                What to check before you book
              </h2>
              <ul>
                <li>
                  <strong>Where you put your skis on.</strong> Right outside,
                  across the street, or a short walk away are all common.
                </li>
                <li>
                  <strong>The run home.</strong> Make sure it suits the weakest
                  skier in your group.
                </li>
                <li>
                  <strong>Snow conditions.</strong> Ski-in access depends on
                  snow, especially early and late in the season.
                </li>
                <li>
                  <strong>Parking.</strong> Most of these condos include parking,
                  but The Aspens charges through the building.
                </li>
                <li>
                  <strong>Sleeping arrangements.</strong> Several condos reach
                  their guest count with a sofa bed, so count enclosed bedrooms
                  separately.
                </li>
              </ul>

              <h2
                id="faqs"
                className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28"
              >
                Ski-in/ski-out condo FAQ
              </h2>
              {SKI_CONDOS_FAQ.map((item) => (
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
                headline="Book Your Ski-In Ski-Out Stay"
                supporting="Book direct with AceHost, the local Whistler team that manages these condos, and check live availability."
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
