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
const READ_TIME = "11 min read";

const H2_CLASS = "text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28";

const GONDOLA_HOURS = [
  { dates: "November 25 – December 24, 2026", hours: "8:30 AM – 5:00 PM" },
  { dates: "December 25, 2026 – February 12, 2027", hours: "8:30 AM – 8:00 PM" },
  { dates: "February 13 – April 18, 2027", hours: "8:00 AM – 8:00 PM" },
];

const DAY_PLAN = [
  ["Morning", "Coffee with the view, boots on in the ski room, and ski out from the door onto Whistler Mountain. No shuttle, no parking, no lift line to reach the mountain."],
  ["Lunch", "Ski down for lunch on the mountain or in Creekside, or come home for a long lunch by the fire."],
  ["Après", "Ski back in, then hot tub, sauna or steam with the whole group before the light goes."],
  ["Evening", "A private chef dinner at home, or ride the gondola to Creekside for dinner and ride back up before the last car."],
] as const;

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

              <h2 id="most-prestigious" className={H2_CLASS}>
                Whistler's most prestigious address
              </h2>
              <p>
                Ask anyone in Whistler where the finest homes are and the answer
                is Kadenwood. It is a small, exclusive enclave of custom estates
                on the lower flanks of Whistler Mountain, reached by its own
                private road and served by its own private gondola. There are no
                hotels, no condo blocks and no through traffic: only
                architect-designed homes spread across the hillside, each on a
                generous lot with forest between neighbours.
              </p>
              <p>
                That combination is what makes Kadenwood the most sought-after
                neighbourhood in town. You get the privacy of a remote mountain
                retreat with the convenience of skiing from the door and a
                five-minute ride to Creekside. It is where visiting families,
                executives and celebrations come when only the very best will do.
              </p>

              <h2 id="private-gondola" className={H2_CLASS}>
                The private Kadenwood gondola
              </h2>
              <p>
                Kadenwood's gondola is reserved for residents and their guests.
                It connects the neighbourhood with Creekside Village in about
                five minutes, putting the Creekside Gondola, restaurants, cafes,
                the grocery store and shops within easy reach. Depending on
                the home, it is a few minutes' walk from your front door; for
                example, from Panoramic Estate it is a four-minute walk up
                Ancient Cedars Lane and High Point Drive. Groups show one pass
                per group, not one per person, and every AceHost Kadenwood
                stay includes access.
              </p>
              <div className="not-prose my-6 overflow-x-auto">
                <table className="w-full text-left text-base border-collapse">
                  <caption className="text-left text-sm text-gray-600 mb-2">
                    Kadenwood gondola winter operating hours, 2026–27
                  </caption>
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="py-2 pr-4 font-semibold text-gray-900">Dates</th>
                      <th className="py-2 font-semibold text-gray-900">Daily hours</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GONDOLA_HOURS.map((row) => (
                      <tr key={row.dates} className="border-b border-gray-200">
                        <td className="py-2 pr-4 text-gray-800">{row.dates}</td>
                        <td className="py-2 text-gray-800 font-medium">{row.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-600">
                Hours are set by the Kadenwood community and can change. Outside
                these times, Creekside is about a five-minute drive or taxi.
              </p>

              <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-3">
                When the snow is thin at the base
              </h3>
              <p>
                Whistler's lower runs into Creekside sit at the lowest elevation
                on the mountain, so they are the first to get thin, icy or slushy
                early in the season, during warm spells and in spring. Kadenwood
                sits well above the base, and the private gondola means you never
                have to ski those bottom runs. Ski the good snow higher up, come
                home to Kadenwood, and ride the gondola down to Creekside when
                you want to go to town. On days the lower mountain is closed or
                unpleasant, it turns a frustrating commute into a five-minute
                ride.
              </p>

              <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-3">
                An easy checkout day
              </h3>
              <p>
                Checkout is at 10 AM, but your day doesn't have to end there.
                Load the bags into the car or have our driver collect them, then
                ride the gondola down to Creekside for breakfast, a last few laps
                from the Creekside Gondola, or a long lunch before the drive
                home. No one has to squeeze back into ski boots at the house or
                wait around for a ride.
              </p>

              <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-3">
                Nights out without a designated driver
              </h3>
              <p>
                From late December to mid-April the gondola runs until 8 PM, so
                the whole group can ride down for après or an early dinner in
                Creekside and ride home together. For later nights, our
                concierge can book a private driver for the five-minute trip.
              </p>

              <h2 id="views-privacy" className={H2_CLASS}>
                Views, privacy and a private road
              </h2>
              <p>
                <strong>The views.</strong> Kadenwood faces out across the
                Whistler valley from high on the mountainside. Many homes look
                over the valley floor to the peaks of the Coast Mountains beyond, and the sunsets from a Kadenwood hot tub are
                some of the best in Whistler.
              </p>
              <p>
                <strong>The privacy.</strong> Homes are set on large forested
                lots, so you look at trees and mountains rather than the house
                next door. At night it is dark and quiet, with clear skies full
                of stars. There are no crowds walking past, no bar noise and no
                strangers in the hot tub.
              </p>
              <p>
                <strong>The private road.</strong> Kadenwood is reached by its own
                private road, used only by residents, guests and service
                vehicles. That keeps the neighbourhood calm and secure and means
                deliveries, private chefs and drivers come straight to your door.
              </p>

              <h2 id="the-homes" className={H2_CLASS}>
                Homes built to a different standard
              </h2>
              <p>
                Kadenwood's homes are custom-built mountain estates with soaring timber ceilings,
                floor-to-ceiling glass and stone fireplaces. Expect chef's
                kitchens with Wolf and Sub-Zero appliances, ski rooms with boot
                warmers, media rooms, gyms, and spa-level amenities: hot tubs,
                saunas, steam rooms and, at Chalet La Forja, a heated outdoor
                pool. Several of our homes include a daily butler in winter.
              </p>
              <p>
                They are designed for groups. Bedrooms are spread over several
                levels with ensuite bathrooms, so two or three families can share
                a home and still have their own space, and the living areas are
                big enough to bring everyone together for dinner.
              </p>

              <h2 id="a-day-in-kadenwood" className={H2_CLASS}>
                A day in Kadenwood
              </h2>
              <ol>
                {DAY_PLAN.map(([time, text]) => (
                  <li key={time}>
                    <strong>{time}.</strong> {text}
                  </li>
                ))}
              </ol>

              <h2 id="creekside" className={H2_CLASS}>
                What's at the bottom of the gondola: Creekside
              </h2>
              <p>
                Whistler Creekside is the original base of Whistler Mountain and
                a relaxed alternative to the main Village. It has the Creekside
                Gondola up Whistler Mountain, ski and rental shops, a grocery
                store and liquor store, cafes, après bars and restaurants. It is
                also the first stop on the drive from Vancouver, so you can pick
                up anything you need on the way in.
              </p>

              <h2 id="summer" className={H2_CLASS}>
                Kadenwood in summer
              </h2>
              <p>
                Kadenwood is just as special from June to September. Long days on
                the deck, forest all around, and the valley lakes, golf, hiking,
                and the Whistler Mountain Bike Park a short drive away. The homes
                make a superb base for summer family reunions and retreats.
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
                the route is running for your dates. When the lower mountain is
                thin, use the gondola instead of skiing to the base.
              </p>
              <p>
                <strong>Creekside.</strong> The private Kadenwood gondola runs
                between the neighbourhood and Creekside Village in approximately
                five minutes (see the <a href="#private-gondola">hours above</a>).
                By car or taxi it is also about five minutes.
              </p>
              <p>
                <strong>Whistler Village.</strong> Guests reach the main Village
                by car, private driver, taxi or ride app. Our{" "}
                <Link href="/concierge-service">VIP concierge</Link> can arrange
                drivers, airport transfers, private chefs, grocery stocking and
                ski rental delivery before you arrive, and we deliver lift passes
                to the house. See our{" "}
                <Link href="/post/whistler-discounts-ski-rentals-lift-tickets-shopping">
                  Whistler discounts guide
                </Link>{" "}
                for rental and shopping savings, and our{" "}
                <Link href="/post/best-restaurants-whistler-new-openings-2026">
                  restaurant guide
                </Link>{" "}
                for where to book dinner.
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
