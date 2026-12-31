import React from "react";
import Link from "next/link";
import type { GetStaticProps } from "next";
import GuidePost, { GuideH2, GuideTable } from "@/components/blog/GuidePost";
import type { ComparedArea } from "@/data/blog/whistler-homes-comparison";
import { SITE_URL } from "@/data/seo/business";

const SLUG = "whistler-vacation-rentals-compared";

const HERO =
  "https://assets.guesty.com/image/upload/w_1600,q_auto/v1780584893/production/69c579abb700542380959599/evvycvrtnnm9vp9ulrnh.jpg";

const FAQ = [
  {
    question: "Where can 16 people stay ski-in/ski-out in Whistler?",
    answer:
      "In Kadenwood. AceHost has six chalets there that sleep 16 to 18: Chalet La Forja, Two Cedars, The Mountaintop, Panoramic Estate, TimberVue and Slope Side Chalet. All six are ski-in/ski-out. For 14 guests, Pinnacle Ridge 23 is about a 2-minute walk from a ski trail on Blackcomb.",
  },
  {
    question: "Which Whistler rentals include a butler?",
    answer:
      "Chalet La Forja and Two Cedars include a daily private butler from December 1 to April 30. A private chef can be arranged for an extra cost.",
  },
  {
    question: "Which homes have a private hot tub?",
    answer:
      "All six Kadenwood chalets, Pinnacle Ridge 23, Falcon, Heron Views, Raven's Nest, Granite Court, Valhalla and the Hearthstone Penthouse have their own hot tub. Most of the other condos share one with their building.",
  },
  {
    question: "Which homes take pets?",
    answer:
      "Several homes take pets on request, including Falcon, Greyhawk, Panoramic Estate and Slope Side Chalet. Ask before you book, because approval and fees depend on the home.",
  },
];

export default function WhistlerVacationRentalsCompared({ areas }: { areas: ComparedArea[] }) {
  const homes = areas.flatMap((area) => area.homes);

  return (
    <GuidePost
      slug={SLUG}
      title={`Whistler Vacation Rentals Compared: ${homes.length} Homes Side by Side`}
      intro="Size, ski access, hot tubs, parking, pets and prices for every Whistler home in this guide, on one page."
      published="December 31, 2026"
      readTime="6 min read"
      keywords="Whistler vacation rentals compared, Whistler chalet comparison, ski-in ski-out Whistler rentals, Whistler rentals for large groups, Whistler rentals with private hot tub"
      hero={{
        src: HERO,
        alt: "Front of Two Cedars in Kadenwood lit up on a winter evening",
        caption: "Two Cedars in Kadenwood, one of the homes compared below.",
      }}
      faq={FAQ}
      related={[
        "/post/whistler-vacation-rental-prices-by-season",
        "/post/kadenwood-vs-blackcomb-benchlands",
        "/post/where-to-stay-in-whistler-winter",
      ]}
      schemas={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}/post/${SLUG}#homes`,
          name: "Whistler vacation rentals compared",
          numberOfItems: homes.length,
          itemListElement: homes.map((home, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: home.name,
            url: `${SITE_URL}${home.href}`,
          })),
        },
      ]}
      cta={{
        headline: "Check Your Dates",
        supporting: "Search live prices and availability across our Whistler homes.",
      }}
    >
      <GuideH2 id="quick-answers">Quick answers</GuideH2>
      <ul>
        <li>
          <strong>Biggest groups (16 to 18):</strong> any of the six Kadenwood chalets.
        </li>
        <li>
          <strong>Skiing from the door in a smaller condo:</strong> Woodrun Lodge, The Aspens or
          Bluffs 4.
        </li>
        <li>
          <strong>First visit without a car:</strong> Whistler Village, such as Granite Court,
          Valhalla or Eagle Lodge.
        </li>
        <li>
          <strong>Large group near the Village for less than Kadenwood:</strong> Falcon (15
          guests), Pinnacle Ridge 23 (14) or Heron Views (11).
        </li>
        <li>
          <strong>Lowest nightly rates:</strong> Marquise 216, Eagle Lodge and the Nicklaus North
          lakefront condo.
        </li>
      </ul>
      <p>
        Rates are the guide prices shown on each listing, in Canadian dollars per night before
        cleaning and tax. They cover the whole year outside Christmas. Your dates may cost more or
        less, so check the calendar on the home&apos;s page. We manage and rent these homes, so this
        is a guide to our own collection, not every rental in Whistler. A few homes that we only
        rent by request aren&apos;t included.
      </p>

      {areas.map((area) => (
        <section key={area.id}>
          <GuideH2 id={area.id}>{area.title}</GuideH2>
          <p>{area.intro}</p>
          <GuideTable
            caption={`${area.title}: size, ski access and prices`}
            minWidth={800}
            headers={[
              "Home",
              "Bedrooms",
              "Baths",
              "Sleeps",
              "Getting to the lifts",
              "Hot tub",
              "Parking",
              "Pets",
              "Nightly guide",
              "Christmas from",
            ]}
            rows={area.homes.map((home) => [
              <Link key={home.href} href={home.href} className="underline underline-offset-4">
                {home.name}
              </Link>,
              home.bedrooms,
              home.bathrooms,
              home.guests,
              home.lifts,
              home.hotTub,
              home.parking,
              home.pets,
              home.rate,
              home.christmas,
            ])}
          />
        </section>
      ))}

      <GuideH2 id="what-to-watch-for">What to check before you choose</GuideH2>
      <ul>
        <li>
          <strong>Bedrooms vs. beds.</strong> Guest counts often include sofa beds and bunks. If
          every couple needs a door that closes, choose by bedrooms, not by how many it sleeps.
        </li>
        <li>
          <strong>&quot;Ski-in/ski-out&quot; varies.</strong> Some homes are right beside a run and
          others are a short walk from one. All of it depends on snow, especially in early and late
          season.
        </li>
        <li>
          <strong>Private or shared hot tub.</strong> Building hot tubs are bigger and often come
          with a pool, but they have set hours and other guests.
        </li>
        <li>
          <strong>The price per person.</strong> A large chalet split 16 ways can cost less each
          than you expect. See our guide to{" "}
          <Link href="/post/whistler-vacation-rental-prices-by-season">
            Whistler prices by season
          </Link>
          .
        </li>
      </ul>
    </GuidePost>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const { comparedAreas } = await import("@/data/blog/whistler-homes-comparison");
  return { props: { areas: comparedAreas() } };
};
