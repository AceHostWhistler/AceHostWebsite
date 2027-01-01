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
import { AreaGuideSectionImage } from "@/components/blog/AreaGuide";
import { allArticles } from "@/utils/blogArticles";
import type { FaqItem } from "@/lib/seo/schema";

const SLUG = "best-restaurants-whistler-new-openings-2026";
const PUBLISH_DATE = "December 18, 2026";
const READ_TIME = "9 min read";
const IMG = "/photos/post/the-best-restaurants-in-whistler-canada-food-coffee-cocktails-more";

const RELATED = allArticles.filter((article) =>
  [
    "/post/whistler-discounts-ski-rentals-lift-tickets-shopping",
    "/post/the-best-restaurants-in-whistler-canada-food-coffee-cocktails-more",
    "/post/acehost-whistler-vip-concierge-services",
  ].includes(article.link)
);

type Spot = { name: string; type: string; text: string };

const NEW_SPOTS: Spot[] = [
  {
    name: "Run Rabbit",
    type: "Opened November 2026 · Pan Pacific Village Centre",
    text: "Run Rabbit opened where Raven Room used to be. Raven Room was a locals' favourite for cocktails until it closed in May 2026, and Run Rabbit keeps that spirit going: amazing cocktails and great bartenders, with more of a restaurant scene than before, but still a really nice bar to settle into. The food is Pacific Northwest with Vietnamese influences, from a team that includes Rimrock Café alumni.",
  },
  {
    name: "Lorette Brasserie",
    type: "Opened 2025 · Summit Lodge, Village North",
    text: "A French and Québécois brasserie that opened in spring 2025 and has quickly become one to watch. Elegant and intimate, made for a long, unhurried dinner.",
  },
];

const FINE: Spot[] = [
  {
    name: "Araxi",
    type: "Farm to table",
    text: "A Village Square landmark: local farms on the plate, a huge wine list, a famous oyster bar and one of the best summer patios in town.",
  },
  {
    name: "Il Caminetto",
    type: "Italian",
    text: "Refined Italian with handmade pasta in a warm, glamorous room. A go-to for celebrations, with private dining for groups.",
  },
  {
    name: "Rimrock Café",
    type: "Seafood and game",
    text: "A cosy fireside institution in Creekside. Fresh seafood, wild game, old-school hospitality and a loyal local following.",
  },
  {
    name: "Alta Bistro",
    type: "Seasonal bistro",
    text: "Small, independent and quietly excellent. Seasonal, French-leaning cooking and great cocktails.",
  },
  {
    name: "Sidecut",
    type: "Steakhouse",
    text: "The Four Seasons' modern steakhouse: excellent cuts, house-made rubs and sauces, and a fireside lounge.",
  },
  {
    name: "Hy's Steakhouse",
    type: "Classic steakhouse",
    text: "Dark wood, tableside service and perfectly cooked steaks. Classic in all the right ways.",
  },
  {
    name: "Quattro",
    type: "Italian",
    text: "Long-running, family-friendly Italian with generous pastas and a deep Italian wine list.",
  },
  {
    name: "Red Door Bistro",
    type: "French bistro",
    text: "A small Creekside room with French bistro cooking and a fiercely loyal local crowd. Reserve well ahead.",
  },
  {
    name: "Christine's on Blackcomb",
    type: "On-mountain lunch",
    text: "Sit-down lunch with big views at the Rendezvous Lodge. The best way to turn a ski day into a long lunch.",
  },
];

const PRIVATE_ROOMS: Spot[] = [
  {
    name: "Araxi",
    type: "Private rooms",
    text: "The Cellar by Araxi seats up to 40 for a private dinner, and a semi-private room suits around 20. Menus draw on Araxi's farm-to-table sourcing and wine list.",
  },
  {
    name: "Bearfoot Bistro",
    type: "Cellar, Champagne Lounge and Chef's Table",
    text: "Choose the wine cellar, the Champagne Lounge or the 16-seat Chef's Table, add a group Ice Room tasting, and sabre champagne to open the night.",
  },
  {
    name: "Wild Blue",
    type: "Private dining",
    text: "Private dining rooms that bring the raw bar and seafood menu to your group, away from the main room. Ideal for milestone dinners.",
  },
  {
    name: "Il Caminetto",
    type: "Private dining",
    text: "Family-style Italian menus and handmade pasta. A favourite for rehearsal dinners and family reunions.",
  },
  {
    name: "Rimrock Café",
    type: "Buyouts",
    text: "A cosy fireside restaurant that can be bought out for up to about 90 guests, ideal for small weddings and company dinners.",
  },
  {
    name: "Sidecut",
    type: "Private dining",
    text: "A dedicated private dining room inside the Four Seasons, a natural fit for corporate groups.",
  },
];

const CASUAL: Spot[] = [
  { name: "Black's Pub", type: "Pub", text: "Big portions, cold beer and a slope-side patio. A dependable après stop for every age." },
  { name: "Earls", type: "Casual, polished", text: "A reliable, crowd-pleasing menu and a lively room. Easy for families and groups." },
  { name: "Caramba!", type: "Mediterranean", text: "A bright, relaxed room with wood-oven pizzas and rustic Mediterranean plates. Great value." },
  { name: "Sushi Village", type: "Japanese", text: "A Whistler rite of passage: loud, fun, sake margaritas and sushi to share. Book ahead for groups." },
  { name: "Mekong", type: "Thai · Creekside", text: "Upscale Thai in Creekside, open since 2023. Fresh, bright and full of flavour, and a great reason to head south of the Village." },
  { name: "21 Steps", type: "Comfort food", text: "An upstairs Village spot with hearty plates and a cosy kitchen-and-bar feel." },
  { name: "Hunter Gather", type: "Smokehouse", text: "Smoked meats, craft beer and a laid-back room. Great with a crew after a big ski day." },
  { name: "The Mallard Lounge", type: "Après lounge", text: "The Fairmont's fireside lounge and slope-side terrace. Classic après." },
  { name: "Splitz Grill", type: "Burgers", text: "Build-your-own burgers in the Village. Fast, cheap and exactly right after skiing." },
];

const TAKEOUT: Spot[] = [
  { name: "Pasta Lupino", type: "Pasta", text: "Amazing fresh pasta and sauces, eaten in or taken home. Grab a few containers for the chalet." },
  { name: "Nagomi", type: "Sushi", text: "Great takeout sushi: fresh, generous and beautifully packed. The perfect arrival-night dinner." },
  { name: "Barn Nork", type: "Thai street food", text: "If you like Thai, this is the one. Bold, fragrant Thai street food, mostly takeout, from a small spot at the Riverside campground." },
  { name: "Peaked Pies", type: "Savoury pies", text: "Hot, flaky pies with mash and peas. Ideal fuel for a family on the go." },
];

const COFFEE: Spot[] = [
  { name: "Rockit Coffee", type: "Must-try · Creekside", text: "Our pick for the best cup in town. Excellent espresso and the right energy before first chair, right in Creekside." },
  { name: "Provisions", type: "Must-try", text: "Coffee, fresh baking and grab-and-go food for the day. Stock up for the mountain or the cabin." },
  { name: "Purebread", type: "Bakery", text: "A bakery case that stops people in their tracks. Go early for the best choice." },
  { name: "Mount Currie Coffee Co.", type: "Café", text: "Locally loved coffee and breakfast with a cosy, unhurried feel." },
];

const FAQ: FaqItem[] = [
  {
    question: "What are the best new restaurants in Whistler?",
    answer:
      "Run Rabbit is the opening everyone is talking about this season. It opened in November 2026 at the Pan Pacific Village Centre, where Raven Room, a locals' favourite for cocktails, used to be. Lorette Brasserie, a French and Québécois brasserie in Village North, opened in 2025.",
  },
  {
    question: "What is the Ice Room at Bearfoot Bistro?",
    answer:
      "A vodka tasting room at Bearfoot Bistro lined with ice and kept well below freezing. You borrow a heavy parka and taste vodkas from around the world, poured from a bar made of ice. It runs from 3:30 PM until late; book ahead.",
  },
  {
    question: "Which Whistler restaurants have private dining rooms?",
    answer:
      "Araxi, Bearfoot Bistro, Wild Blue, Il Caminetto, Rimrock Café and Sidecut all host private dinners. AceHost guests can ask our team to match their group to the right room.",
  },
  {
    question: "Do you need a reservation at Bar Oso in Whistler?",
    answer:
      "Bar Oso is mostly walk-in, first come, first served, and opens daily from 3 PM. Reservations are limited, so book an early table well ahead or arrive early.",
  },
  {
    question: "Where can I get good takeout in Whistler?",
    answer:
      "Pasta Lupino for fresh pasta, Nagomi for sushi, Barn Nork for Thai and Peaked Pies for savoury pies.",
  },
  {
    question: "Can AceHost book restaurant reservations?",
    answer:
      "Yes. When you stay with AceHost, our team books your restaurants for you, including prime-time tables, Ice Room sessions and private dining rooms.",
  },
];

function SpotList({ spots }: { spots: Spot[] }) {
  return (
    <div className="not-prose grid gap-4 sm:grid-cols-2 my-6">
      {spots.map((spot) => (
        <div key={spot.name} className="rounded-xl border border-gray-200 p-5">
          <p className="text-sm font-semibold text-red-700">{spot.type}</p>
          <h3 className="text-xl font-bold text-gray-900 mt-1 mb-2">{spot.name}</h3>
          <p className="text-gray-700 leading-relaxed">{spot.text}</p>
        </div>
      ))}
    </div>
  );
}

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-3xl font-bold text-gray-900 mt-12 mb-4 scroll-mt-28">
      {children}
    </h2>
  );
}

export default function BestRestaurantsWhistlerNewOpeningsPost() {
  const currentArticleLink = `/post/${SLUG}`;

  return (
    <>
      <BlogSeoHead
        keywords="best restaurants Whistler, new restaurants Whistler, Run Rabbit Whistler, Lorette Whistler, best cocktail bar Whistler, Bearfoot Bistro Ice Room, Wild Blue Whistler, Bar Oso Whistler, Spanish tapas Whistler, private dining Whistler, Whistler takeout, Whistler coffee"
        faqItems={FAQ}
      />

      <div className="min-h-screen bg-white overflow-x-hidden">
        <Navigation transparent={false} />

        <main className="pt-24 pb-28 md:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <BlogBreadcrumbs slug={SLUG} />
              <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-gray-900 mb-3 leading-tight">
                Best Restaurants in Whistler 2026–27: New Openings and Local Favourites
              </h1>
              <div className="flex flex-wrap items-center text-sm text-gray-600 mb-4 gap-x-4">
                <span>Published: {PUBLISH_DATE}</span>
                <span className="hidden sm:inline" aria-hidden>
                  |
                </span>
                <span>{READ_TIME}</span>
              </div>
              <p className="text-lg sm:text-xl text-gray-800 leading-relaxed mb-5">
                From a sub-zero vodka tasting room to the best takeout sushi in the
                valley: the restaurants we send our own guests to, plus the new
                openings everyone is talking about.
              </p>
              <BlogBookNowPanel
                id="book-now-hero"
                placement="hero"
                compact
                headline="Find Your Whistler Stay"
                supporting="Stay with AceHost and our team books your restaurants too."
              />
              <AreaGuideSectionImage
                src={`${IMG}/hero.jpeg`}
                alt="Lunch with mountain views at Christine's on Blackcomb"
                caption="Lunch with a view at Christine's on Blackcomb."
                priority
              />
            </div>

            <article className="prose prose-lg max-w-none">
              <H2 id="new">New in town</H2>
              <p>The newest rooms worth building a night around.</p>
              <SpotList spots={NEW_SPOTS} />

              <H2 id="wild-blue">Wild Blue: the table everyone wants</H2>
              <AreaGuideSectionImage
                src="/photos/post/best-restaurants-whistler-new-openings-2026/wild-blue-dining-room.jpg"
                alt="Wild Blue's bar and dining room in Whistler"
                caption="Wild Blue's bar and dining room. Photo: Wild Blue / Russell Dalby."
              />
              <p>
                Wild Blue, from chef Alex Chen and partners on Whistler Way, is
                West Coast cooking at its most polished, with the ocean at the
                centre of the menu. Expect a serious raw bar,
                beautifully handled local fish and shellfish, and a wine list
                built to match. The room is warm and lively rather than stiff,
                so it works as well for a big birthday as a quiet dinner for two.
              </p>
              <ul>
                <li>
                  <strong>Order:</strong> start at the raw bar and share, then
                  let your server steer you to the fish of the day.
                </li>
                <li>
                  <strong>Sit:</strong> the bar is great for two and easier to
                  get last minute. Larger groups should ask about private dining.
                </li>
                <li>
                  <strong>Timing:</strong> prime-time weekend tables go weeks
                  out in peak season. Let us book it when you book your stay.
                </li>
              </ul>

              <H2 id="ice-room">Bearfoot Bistro and the Ice Room</H2>
              <AreaGuideSectionImage
                src={`${IMG}/2.png`}
                alt="Sabering a bottle of champagne in the Bearfoot Bistro wine cellar"
                caption="Sabering champagne in the Bearfoot Bistro wine cellar."
              />
              <AreaGuideSectionImage
                src={`${IMG}/6.jpg`}
                alt="The Bearfoot Bistro Ice Room, with vodka bottles set into walls of ice"
                caption="The Ice Room: vodka bottles set into walls of ice behind the Bearfoot Bistro ice bar."
              />
              <p>
                Bearfoot Bistro pairs inventive tasting menus with one of the
                great wine cellars in the country, but many people come for the
                Ice Room. You borrow a heavy parka, step into a room lined with
                ice and kept well below freezing, and work through a guided
                tasting of vodkas from around the world, poured from a bar of
                solid ice. Then head into the cellar, where Bearfoot is famous
                for sabering bottles of champagne.
              </p>
              <ul>
                <li>
                  <strong>When:</strong> the Ice Room runs from 3:30 PM until
                  late. A session is short: it is cold enough that most people
                  want no more.
                </li>
                <li>
                  <strong>Pair it:</strong> book the tasting right before dinner,
                  and ask about sabering a bottle of champagne in the cellar.
                </li>
                <li>
                  <strong>Book ahead:</strong> tastings are booked online and fill
                  fast on weekends and holidays. Our concierge team can lock a
                  time in.
                </li>
              </ul>

              <H2 id="bar-oso">Bar Oso: our favourite night out</H2>
              <p>
                If we could only pick one place for a fun night in Whistler, it
                would be Bar Oso. This Spanish tapas bar on Village Square pours
                some of the best cocktails in town, if not the best, and the
                room has a lively, buzzing vibe from the moment it opens. The
                food is just as good: proper Spanish tapas made for sharing,
                with plenty of sherry, vermouth and Spanish wine to go with it.
              </p>
              <ul>
                <li>
                  <strong>What to order:</strong> jamón ibérico de bellota,
                  gambas al ajillo, patatas bravas, mushroom croquetas, tortilla de
                  patatas and the rolled pork belly, then Basque cheesecake or
                  churros to finish.
                </li>
                <li>
                  <strong>What to drink:</strong> the cocktail list is the star,
                  with house creations built on sherry and vermouth, alongside
                  gin and tonics and sangria. Bar Oso's Spanish wine list won
                  Best Spain at the 2026 Vancouver International Wine Festival
                  Wine Program Excellence Awards.
                </li>
                <li>
                  <strong>How to get in:</strong> it is mostly walk-in, first come,
                  first served. Reservations are limited, so book an early table
                  well ahead or plan to arrive early and put your name down. Bar
                  Oso opens daily from 3 PM.
                </li>
              </ul>
              <p className="text-sm text-gray-500">
                Bar Oso, 150 – 4222 Village Square. Details from{" "}
                <a href="https://www.baroso.ca/" target="_blank" rel="noopener">
                  baroso.ca
                </a>
                .
              </p>

              <H2 id="fine-dining">The fine-dining greats</H2>
              <p>Special-occasion rooms that have earned their reputations.</p>
              <SpotList spots={FINE} />

              <H2 id="private-dining">Private dining rooms in Whistler</H2>
              <p>
                For rehearsal dinners, corporate groups and the big family night
                out, Whistler's best restaurants have beautiful rooms tucked
                behind the main dining room. Most offer set or family-style
                menus with wine pairings. Capacity, minimum spends and
                availability change by season, so tell us your headcount and
                date and we'll match you to the right room.
              </p>
              <SpotList spots={PRIVATE_ROOMS} />

              <div className="not-prose my-10 rounded-2xl bg-gray-900 text-white p-6 sm:p-8">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                  Book with AceHost and we'll book the table
                </h2>
                <p className="text-gray-200 leading-relaxed mb-4">
                  We have the best contacts in town. When you stay with us, our
                  team handles your dining: the right restaurants for your group,
                  the best tables, the best times, and the reservations that are
                  almost impossible to get on your own.
                </p>
                <ul className="grid gap-2 sm:grid-cols-2 text-gray-100">
                  <li>Prime-time tables at Wild Blue, Araxi and Bearfoot Bistro</li>
                  <li>Ice Room sessions timed right before dinner</li>
                  <li>Private dining rooms for groups and celebrations</li>
                  <li>Takeout or a private chef on arrival night</li>
                </ul>
              </div>

              <H2 id="casual">Casual, but still a great night out</H2>
              <p>Après, family dinners and the places locals actually go.</p>
              <SpotList spots={CASUAL} />

              <H2 id="takeout">Best takeout in Whistler</H2>
              <AreaGuideSectionImage
                src="/photos/post/best-restaurants-whistler-new-openings-2026/nagomi-sushi-boat.jpg"
                alt="Nagomi Sushi party boat of rolls, nigiri and sashimi with sake"
                caption="A Nagomi Sushi party boat, perfect for a night in. Photo: Nagomi Sushi."
              />
              <SpotList spots={TAKEOUT} />

              <H2 id="coffee">Coffee and morning stops</H2>
              <AreaGuideSectionImage
                src="/photos/post/best-restaurants-whistler-new-openings-2026/provisions-cafe.jpg"
                alt="The counter at Provisions café in Whistler, with fresh baking"
                caption="Provisions: coffee, fresh baking and grab-and-go food. Photo: Provisions."
              />
              <SpotList spots={COFFEE} />

              <p>
                Know where you&apos;re going but not what to get? See{" "}
                <Link href="/post/what-to-order-whistler-best-dishes-drinks">
                  what to order in Whistler
                </Link>
                , our favourite dishes, drinks and coffees in town.
              </p>

              <BlogBookNowPanel
                id="book-now-properties"
                placement="properties"
                headline="Looking for a Whistler Stay?"
                supporting="Chalets, ski-in/ski-out homes and Village condos. Search live dates across AceHost's collection."
              />

              <p>
                Saving on the rest of your trip? See our{" "}
                <Link href="/post/whistler-discounts-ski-rentals-lift-tickets-shopping">
                  Whistler discounts guide
                </Link>{" "}
                for ski rental delivery, lift tickets and 10% off shopping in town.
              </p>

              <H2 id="faqs">Whistler restaurant FAQ</H2>
              {FAQ.map((item) => (
                <div key={item.question}>
                  <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-2">
                    {item.question}
                  </h3>
                  <p>{item.answer}</p>
                </div>
              ))}

              <p className="text-sm text-gray-500 mt-8">
                Hours, menus and private-room details change by season. Check with
                the restaurant or our concierge before you go.
              </p>

              <BlogBookNowPanel
                id="book-now-footer"
                placement="footer"
                emphasis
                headline="Book Your Whistler Stay"
                supporting="Book direct with AceHost and let our local team handle your reservations, tables and timing."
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
