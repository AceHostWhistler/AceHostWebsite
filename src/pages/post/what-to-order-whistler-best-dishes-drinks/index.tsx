import React from "react";
import Link from "next/link";
import GuidePost, { GuideH2, GuideTable } from "@/components/blog/GuidePost";
import { AreaGuideSectionImage } from "@/components/blog/AreaGuide";
import {
  ALL_SPOTS,
  BAR_SPOTS,
  CAFE_SPOTS,
  CASUAL_SPOTS,
  DINNER_SPOTS,
  MOUNTAIN_SPOTS,
  type OrderSpot,
} from "@/data/blog/whistler-what-to-order";
import { SITE_URL } from "@/data/seo/business";

const SLUG = "what-to-order-whistler-best-dishes-drinks";
const IMG = `/photos/post/${SLUG}`;
const NEW_OPENINGS_IMG = "/photos/post/best-restaurants-whistler-new-openings-2026";

const CRAVINGS = [
  ["A breakfast worth waking up for", "The egg sandwich at Provisions"],
  ["The best starter in town", "Beef carpaccio and burrata at Il Caminetto"],
  ["A cocktail you'll talk about later", "Negroni Pinoli at Wild Blue"],
  ["Something to sip after dinner", "Café con Crema at Bar Oso"],
  ["A fancy snack at a fancy bar", "Lobster roll and a Clover Club at Bearfoot Bistro"],
  ["A sandwich by the fire", "Prime rib sandwich at the Mallard Lounge"],
  ["Total chaos, in a good way", "A champagne gun at the Longhorn Saloon"],
  ["A treat on the mountain", "The waffle at Crystal Hut"],
  ["A big, loud group dinner", "Strawberry sake margaritas at Sushi Village"],
];

const FAQ = [
  {
    question: "What food is Whistler known for?",
    answer:
      "B.C. seafood, oysters, farm-to-table cooking with Pemberton produce, and big après food. Local classics include the waffles at Crystal Hut, the sake margaritas at Sushi Village and cheese toast at Hy's.",
  },
  {
    question: "Where are the best cocktails in Whistler?",
    answer:
      "Our favourites are Wild Blue for the Negroni Pinoli and Rikuyo Sour, Bar Oso for the Café con Crema and Smoke and Mirrors, and Bearfoot Bistro for a Clover Club, which you can ask for even when it isn't on the menu.",
  },
  {
    question: "What is the best breakfast in Whistler?",
    answer:
      "The Provisions egg sandwich is our pick. It has a crispy poached egg, tomato, avocado and smoked cheddar on a seeded milk bun, and breakfast is served from 7:30 am to noon.",
  },
  {
    question: "Which Whistler bar has the champagne guns?",
    answer:
      "The Longhorn Saloon, at the base of Whistler Mountain. Its menu calls them Champagne Showers: a gold champagne gun loaded with bubbly. Ask your server.",
  },
  {
    question: "Do you need reservations for restaurants in Whistler?",
    answer:
      "For dinner at the popular restaurants in winter, yes. Book before you travel, especially for Christmas, New Year's, Presidents' week and spring break. Bar Oso is first come, first served, so go early.",
  },
];

function Spots({ spots }: { spots: readonly OrderSpot[] }) {
  return (
    <>
      {spots.map((spot) => (
        <section key={spot.name}>
          <h3 className="text-xl font-semibold text-gray-900 mt-10 mb-1">
            {spot.name}
          </h3>
          <p className="not-prose text-sm text-gray-600 mb-3">
            {spot.type} ·{" "}
            <a
              href={spot.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-900"
              aria-label={`${spot.name} website`}
            >
              Website
            </a>
          </p>
          <p>{spot.intro}</p>
          <ul>
            {spot.picks.map((pick) => (
              <li key={pick.dish}>
                {pick.favourite && (
                  <span role="img" aria-label="Our favourite" className="mr-1 text-amber-500">
                    ★
                  </span>
                )}
                <strong>{pick.dish}.</strong> {pick.note}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export default function WhatToOrderInWhistler() {
  return (
    <GuidePost
      slug={SLUG}
      title="What to Order in Whistler: The Best Dishes, Drinks and Coffee in Town"
      intro="Everyone will tell you where to eat in Whistler. We're here to tell you exactly what to order once you sit down."
      published="January 1, 2027"
      readTime="8 min read"
      keywords="what to order in Whistler, best food in Whistler, best dishes Whistler, best cocktails Whistler, best breakfast Whistler, best coffee Whistler, Whistler apres food, must try food Whistler"
      hero={{
        src: `${IMG}/steak-and-lobster.jpg`,
        alt: "Filet steak with a broiled lobster tail and asparagus on a white plate",
        caption: "Come hungry. Whistler takes dinner as seriously as it takes powder.",
      }}
      faq={FAQ}
      related={[
        "/post/best-restaurants-whistler-new-openings-2026",
        "/post/whistler-winter-activities-beyond-skiing",
        "/post/whistler-village-condo-rentals",
      ]}
      schemas={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}/post/${SLUG}#spots`,
          name: "What to order at Whistler restaurants, bars and cafés",
          numberOfItems: ALL_SPOTS.length,
          itemListElement: ALL_SPOTS.map((spot, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${spot.name}: ${spot.picks.map((pick) => pick.dish).join(", ")}`,
          })),
        },
      ]}
      cta={{
        headline: "Stay Close to Dinner",
        supporting: "Search live availability across our Whistler homes, from Village condos to private chalets.",
      }}
    >
      <p>
        A star (<span className="text-amber-500">★</span>) means it&apos;s one of our all-time
        favourites, the thing we order every single time. The rest are standouts from each
        place&apos;s current menu. All of these spots do plenty of other things well too, so treat
        this as a starting point.
      </p>

      <GuideH2 id="cheat-sheet">The cheat sheet: what are you craving?</GuideH2>
      <GuideTable
        caption="Nine cravings and where to fix them. Menus checked January 1, 2027."
        headers={["You want", "Order this"]}
        rows={CRAVINGS}
        minWidth={300}
      />

      <GuideH2 id="dinner">Best dishes for dinner</GuideH2>
      <AreaGuideSectionImage
        src={`${NEW_OPENINGS_IMG}/wild-blue-dining-room.jpg`}
        alt="The glowing bar and dining room at Wild Blue in Whistler"
        caption="Wild Blue. Start at the bar, then see how the night goes."
      />
      <Spots spots={DINNER_SPOTS.slice(0, 2)} />
      <AreaGuideSectionImage
        src={`${IMG}/bearfoot-champagne-sabre.jpg`}
        alt="Sabering a bottle of champagne at Bearfoot Bistro in Whistler"
        caption="At Bearfoot Bistro you can also open the champagne with a sword. As one does."
      />
      <Spots spots={DINNER_SPOTS.slice(2)} />

      <GuideH2 id="cocktails-apres">Best cocktails, bars and après</GuideH2>
      <AreaGuideSectionImage
        src={`${IMG}/foam-topped-cocktail.jpg`}
        alt="Pink cocktail with a thick white foam top and a fresh garnish"
        caption="Our rule: if it has foam on top, say yes."
      />
      <Spots spots={BAR_SPOTS.slice(0, 2)} />
      <AreaGuideSectionImage
        src={`${IMG}/longhorn-patio-dj.jpg`}
        alt="Steve Aoki playing the Longhorn Saloon patio in Whistler in 2022"
        caption="Steve Aoki at the Longhorn in 2022. Après can escalate quickly here."
      />
      <Spots spots={BAR_SPOTS.slice(2)} />

      <GuideH2 id="breakfast-coffee">Best breakfast, coffee and baking</GuideH2>
      <AreaGuideSectionImage
        src={`${IMG}/latte-art.jpg`}
        alt="Latte with leaf-shaped foam art in a white cup"
        caption="First coffee, then first chair."
      />
      <Spots spots={CAFE_SPOTS} />

      <GuideH2 id="casual-takeout">Best casual food and takeout</GuideH2>
      <Spots spots={CASUAL_SPOTS} />

      <GuideH2 id="on-the-mountain">Best treats on the mountain</GuideH2>
      <Spots spots={MOUNTAIN_SPOTS} />

      <GuideH2 id="perfect-day">The perfect Whistler day, in food</GuideH2>
      <ol>
        <li>
          <strong>7:30 am:</strong> egg sandwich and a maple latte at Provisions.
        </li>
        <li>
          <strong>11:00 am:</strong> a waffle at Crystal Hut, before the lunch rush.
        </li>
        <li>
          <strong>3:00 pm:</strong> the Longhorn patio. Champagne gun optional, but recommended.
        </li>
        <li>
          <strong>Early evening:</strong> hamachi crudo and a Negroni Pinoli at Wild Blue.
        </li>
        <li>
          <strong>Dinner:</strong> carpaccio, burrata and lobster pasta at Il Caminetto.
        </li>
        <li>
          <strong>Nightcap:</strong> one Café con Crema at Bar Oso. Fine, two.
        </li>
      </ol>
      <p>Skiing between courses is encouraged. So is a taxi home.</p>

      <GuideH2 id="tips">Before you go</GuideH2>
      <ul>
        <li>
          <strong>Menus change.</strong> Chefs here cook with the seasons, so a dish can disappear
          or come back in a new form. If you don&apos;t see it, ask.
        </li>
        <li>
          <strong>Book dinner before you travel.</strong> The best tables go first on holidays and
          powder weekends.
        </li>
        <li>
          <strong>Sit at the bar.</strong> It&apos;s often the easiest way into a busy restaurant,
          and the bartenders know everything.
        </li>
        <li>
          <strong>Staying in?</strong> Our{" "}
          <Link href="/concierge-service">concierge team</Link> can help with dinner reservations or
          a private chef at your chalet.
        </li>
      </ul>
      <p>
        Still choosing where to go? Read our guide to the{" "}
        <Link href="/post/best-restaurants-whistler-new-openings-2026">
          best restaurants in Whistler, including new openings
        </Link>
        . And if you&apos;d like to walk home after that second Café con Crema, take a look at our{" "}
        <Link href="/post/whistler-village-condo-rentals">Whistler Village condos</Link>.
      </p>
    </GuidePost>
  );
}
