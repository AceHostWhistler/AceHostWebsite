import React from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogRelatedArticles from "@/components/BlogRelatedArticles";
import BlogBreadcrumbs from "@/components/blog/BlogBreadcrumbs";
import BlogSeoHead from "@/components/blog/BlogSeoHead";
import {
  BlogBookNowPanel,
  BlogMobileStickyBookBar,
} from "@/components/blog/BlogBookNowCta";
import { AreaGuideSectionImage } from "@/components/blog/AreaGuide";
import ShoppingDiscountCard from "@/components/blog/ShoppingDiscountCard";
import { allArticles } from "@/utils/blogArticles";
import type { FaqItem } from "@/lib/seo/schema";

const SLUG = "whistler-discounts-ski-rentals-lift-tickets-shopping";
const PUBLISH_DATE = "December 18, 2026";
const READ_TIME = "6 min read";

/** AceHost's partner link for My Epic Gear ski and snowboard rentals. */
const RENTAL_LINK = "https://www.myepicgear.com/partner/acehost";
const EMAIL = "ben@acehost.ca";

const RETAIL_PARTNERS = [
  { name: "Whistler Blackcomb Store", text: "Official mountain apparel, toques and gifts." },
  { name: "Can-Ski", text: "Ski and snowboard gear, boots, goggles and tuning." },
  { name: "Salomon", text: "Skis, boots and technical outerwear." },
  { name: "The North Face", text: "Jackets, layers and warm winter wear." },
  { name: "Oakley", text: "Goggles, sunglasses and helmets." },
  { name: "Showcase", text: "Snowboard and ski gear and streetwear in the Village." },
];

const FAQ: FaqItem[] = [
  {
    question: "Is there a discount on ski rentals in Whistler?",
    answer:
      "Yes. Book My Epic Gear rentals through AceHost's partner link for up to 20% off, plus an extra 20% off with an Epic Pass. Gear is delivered and fitted at your home or picked up in Whistler. Book at least 48 hours ahead; walk-in rentals only get 10% off.",
  },
  {
    question: "How do I get cheaper Whistler lift tickets?",
    answer:
      "Buy early. Lift ticket prices rise closer to your dates, and the window is the most expensive way to ski. AceHost is a Vail partner, so email us your dates and we'll book your lift tickets and lessons at the most discounted prices.",
  },
  {
    question: "Can lift passes be delivered to my rental in Whistler?",
    answer:
      "Yes. When you book with AceHost and everything is booked at least a week ahead, we deliver your passes to your front door for free before check-in, so you skip the pass pickup line on your first morning.",
  },
  {
    question: "Where can I get discounts on shopping in Whistler?",
    answer:
      "Anyone can get 10% off at the Whistler Blackcomb Store, Can-Ski, Salomon, The North Face, Oakley and Showcase. You don't need to be an AceHost guest: show the shopping card from this page on your phone at checkout. Select brands and sale items are excluded.",
  },
  {
    question: "Can AceHost help book ski lessons?",
    answer:
      "Yes. Email us the ages, ability levels and dates for your group and we'll book the right lessons before you arrive.",
  },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28">
      {children}
    </h2>
  );
}

function RentalButton({ placement }: { placement: string }) {
  return (
    <a
      href={RENTAL_LINK}
      target="_blank"
      rel="sponsored noopener"
      onClick={() => track("partner_link", { partner: "myepicgear", placement })}
      className="not-prose inline-flex items-center justify-center rounded-lg bg-gray-900 px-6 min-h-12 text-white font-bold no-underline hover:bg-gray-800"
    >
      Book rentals with the AceHost discount
    </a>
  );
}

function EmailButton({ placement, light = false }: { placement: string; light?: boolean }) {
  return (
    <a
      href={`mailto:${EMAIL}?subject=Whistler%20lift%20tickets%20and%20lessons`}
      onClick={() => track("email_cta", { placement })}
      className={`not-prose inline-flex items-center justify-center rounded-lg px-6 min-h-12 font-bold no-underline ${
        light ? "bg-white text-gray-900 hover:bg-gray-100" : "bg-gray-900 text-white hover:bg-gray-800"
      }`}
    >
      Email us at {EMAIL}
    </a>
  );
}

export default function WhistlerDiscountsPost() {
  const currentArticleLink = `/post/${SLUG}`;
  const related = allArticles.filter((article) =>
    [
      "/post/best-restaurants-whistler-new-openings-2026",
      "/post/acehost-whistler-vip-concierge-services",
      "/post/whistler-village-condo-rentals",
    ].includes(article.link)
  );

  return (
    <>
      <BlogSeoHead
        keywords="Whistler discounts, Whistler ski rental discount, Whistler ski rental delivery, My Epic Gear discount, Whistler lift ticket deals, cheap Whistler lift tickets, Whistler shopping discount, Whistler promo code, Epic Pass Whistler"
        faqItems={FAQ}
      />

      <div className="min-h-screen bg-white overflow-x-hidden">
        <Navigation transparent={false} />

        <main className="pt-24 pb-28 md:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <BlogBreadcrumbs slug={SLUG} />
              <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-gray-900 mb-3 leading-tight">
                Whistler Discounts 2026–27: Ski Rentals, Lift Tickets and Shopping
              </h1>
              <div className="flex flex-wrap items-center text-sm text-gray-600 mb-4 gap-x-4">
                <span>Published: {PUBLISH_DATE}</span>
                <span className="hidden sm:inline" aria-hidden>
                  |
                </span>
                <span>{READ_TIME}</span>
              </div>
              <p className="text-lg sm:text-xl text-gray-800 leading-relaxed mb-6">
                Every deal we use with our own guests: up to 20% off ski rental
                delivery, 10% off at shops in town, lift tickets at the best
                prices, and passes delivered to your door.
              </p>

              <div className="not-prose grid gap-4 sm:grid-cols-3 mb-8">
                {[
                  ["Up to 20%", "off ski and board rentals", "#ski-rentals"],
                  ["10%", "off shopping, anyone can use", "#shopping"],
                  ["Free", "lift pass delivery", "#lift-tickets"],
                ].map(([big, label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="rounded-xl border border-gray-200 p-5 hover:border-gray-400"
                  >
                    <span className="block text-4xl font-bold text-red-700">{big}</span>
                    <span className="block text-gray-800 mt-1">{label}</span>
                  </a>
                ))}
              </div>

              <AreaGuideSectionImage
                src="/photos/homepage/concierge-service/SkiRentals.png"
                alt="Skis and boots delivered to a Whistler rental home"
                caption="Rental gear delivered and fitted at your door, so day one starts on the snow."
                priority
              />
            </div>

            <article className="prose prose-lg max-w-none">
              <H2 id="ski-rentals">Up to 20% off ski and snowboard rentals</H2>
              <p>
                Renting in Whistler used to mean an hour in a crowded shop on
                your first morning. With My Epic Gear, skis, boards and boots are
                delivered and fitted at your home, or picked up at locations
                around Whistler. Need a different setup mid-trip? You can swap
                your skis out on the mountain while you're skiing.
              </p>
              <ul>
                <li>
                  <strong>Up to 20% off</strong> when you book through the
                  AceHost partner link.
                </li>
                <li>
                  <strong>An extra 20% off</strong> if you have an Epic Pass.
                </li>
                <li>
                  <strong>Book at least 48 hours ahead.</strong> Walk-in rentals
                  only get 10% off, so booking in advance saves the most.
                </li>
                <li>
                  <strong>Mention AceHost</strong> when you book so the discount
                  is applied.
                </li>
              </ul>
              <RentalButton placement="rentals" />

              <H2 id="lift-tickets">Whistler lift tickets at the best price</H2>
              <AreaGuideSectionImage
                src="/photos/homepage/concierge-service/ski-pass-delivery.png"
                alt="Epic lift passes waiting at a Whistler rental home"
                caption="Passes ready at the door when you arrive."
              />
              <p>
                Lift ticket prices rise closer to your dates, and buying at the
                ticket window is the most expensive way to ski Whistler
                Blackcomb. Buy as early as you can.
              </p>
              <p>
                AceHost is a Vail partner, so we can book your lift tickets and
                lessons at the most discounted prices. When you book with AceHost
                and everything is booked <strong>at least a week in advance</strong>,
                we deliver your passes to your front door for free before
                check-in. You skip the line to pick up passes on your first ski
                day and walk straight to the gondola.
              </p>
              <p>
                Skiing five or more days this season? Compare an Epic Pass or Epic
                Day Pass against single-day tickets. It often pays for itself,
                and it also unlocks the extra 20% off rentals above.
              </p>
              <EmailButton placement="lift-tickets" />

              <H2 id="shopping">10% off shopping in Whistler</H2>
              <p>
                Get 10% off at these shops in town. Not an AceHost guest? No
                problem. Save this card to your phone and show it at checkout.
                Feel free to share it with your group. Select brands and sale
                items are excluded.
              </p>
              <ShoppingDiscountCard placement="discounts-post" />
              <div className="not-prose grid gap-4 sm:grid-cols-2 my-6">
                {RETAIL_PARTNERS.map((shop) => (
                  <div key={shop.name} className="rounded-xl border border-gray-200 p-5">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{shop.name}</h3>
                    <p className="text-gray-700">{shop.text}</p>
                  </div>
                ))}
              </div>

              <H2 id="lessons">Ski and snowboard lessons</H2>
              <AreaGuideSectionImage
                src="/photos/homepage/concierge-service/PrivateSkiInstructor.jpg"
                alt="Private ski instructor with a guest in Whistler"
                caption="Group and private lessons for every age and level."
              />
              <p>
                Lessons for kids, first-timers, or experts who want a guide to
                the best terrain fill up fast over Christmas, Family Day and
                spring break. Tell us who's skiing and their level, and we'll book
                the right group or private lesson before you arrive.
              </p>

              <BlogBookNowPanel
                id="book-now-properties"
                placement="properties"
                headline="Book Your Stay, We'll Handle the Rest"
                supporting="Stay with AceHost and get pass delivery, rental discounts, 10% off shopping and help with lessons and restaurants."
              />

              <H2 id="whistler-facts">Whistler by the numbers</H2>
              <ul>
                <li>
                  <strong>About 8,100 skiable acres</strong> across Whistler and
                  Blackcomb, among the largest ski areas in North America.
                </li>
                <li>
                  <strong>200+ marked runs</strong> and two mountains linked by
                  the Peak 2 Peak Gondola.
                </li>
                <li>
                  <strong>2010:</strong> Whistler co-hosted the Winter Olympics
                  with Vancouver.
                </li>
              </ul>
              <p>
                Planning where to eat? See our{" "}
                <Link href="/post/best-restaurants-whistler-new-openings-2026">
                  best restaurants in Whistler
                </Link>{" "}
                guide, including the new openings this season.
              </p>

              <H2 id="faqs">Whistler discounts FAQ</H2>
              {FAQ.map((item) => (
                <div key={item.question}>
                  <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-2">
                    {item.question}
                  </h3>
                  <p>{item.answer}</p>
                </div>
              ))}

              <div className="not-prose my-12 rounded-2xl bg-gray-900 text-white p-6 sm:p-8">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">Just email us</h2>
                <p className="text-gray-200 leading-relaxed mb-5">
                  Lift tickets, rentals, lessons, dinner reservations or the
                  right home for your group: send us an email and we'd be happy
                  to help.
                </p>
                <EmailButton placement="footer" light />
              </div>

              <p className="text-sm text-gray-500">
                Discounts are offered through AceHost partners and may change.
                AceHost may earn a commission when you book through partner links.
              </p>

              <BlogBookNowPanel
                id="book-now-footer"
                placement="footer"
                emphasis
                headline="Book Your Whistler Stay"
                supporting="Book direct with AceHost and unlock every perk on this page."
              />

              <BlogRelatedArticles
                currentArticleLink={currentArticleLink}
                articles={related}
                showBookingCtas={false}
              />
            </article>
          </div>
        </main>

        <Footer />
        <BlogMobileStickyBookBar heroSelector="h1" />
      </div>
    </>
  );
}
