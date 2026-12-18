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
    type: "New opening",
    text: "Taking over the home of a much-loved Whistler institution was a big ask, and Run Rabbit has pulled it off. A stylish, confident room and a menu that's genuinely very good. You'll leave already planning the next visit.",
  },
  {
    name: "Lorette",
    type: "Brand new",
    text: "The newest restaurant in town and already one to watch. Elegant and intimate, made for a long, unhurried dinner. Book early while the buzz is building.",
  },
  {
    name: "Raven Room",
    type: "New favourite",
    text: "Dark, moody and cocktail-forward, with plates made for sharing. Ideal for a pre-dinner drink that turns into the whole evening.",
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
    text: "Rooms for intimate dinners and larger celebrations, with menus built on Araxi's farm-to-table sourcing and wine list.",
  },
  {
    name: "Bearfoot Bistro",
    type: "Wine cellar and private rooms",
    text: "Dine among thousands of bottles in the cellar, add a group Ice Room tasting, and sabre champagne to open the night.",
  },
  {
    name: "Wild Blue",
    type: "Private dining",
    text: "The raw bar and seafood menu without the noise of the main room. Ideal for milestone dinners.",
  },
  {
    name: "Il Caminetto",
    type: "Private dining",
    text: "Family-style Italian menus and handmade pasta. A favourite for rehearsal dinners and family reunions.",
  },
  {
    name: "Rimrock Café",
    type: "Buyouts",
    text: "A cosy fireside room that works beautifully as a full buyout for small weddings and company dinners.",
  },
  {
    name: "Sidecut",
    type: "Private dining",
    text: "Private rooms inside the Four Seasons, a natural fit for corporate groups.",
  },
];

const CASUAL: Spot[] = [
  { name: "Black's Pub", type: "Pub", text: "Big portions, cold beer and a slope-side patio. A dependable après stop for every age." },
  { name: "Earls", type: "Casual, polished", text: "A reliable, crowd-pleasing menu and a lively room. Easy for families and groups." },
  { name: "Caramba!", type: "Mediterranean", text: "A bright, relaxed room with wood-oven pizzas and rustic Mediterranean plates. Great value." },
  { name: "Sushi Village", type: "Japanese", text: "A Whistler rite of passage: loud, fun, sake margaritas and sushi to share. Book ahead for groups." },
  { name: "Mekong", type: "Southeast Asian", text: "Fresh, flavourful and great value. A local favourite when you want something light." },
  { name: "Bar Oso", type: "Spanish tapas", text: "Small plates, great cocktails and a buzzing bar. Fun for a date night or a pre-dinner bite." },
  { name: "21 Steps", type: "Comfort food", text: "An upstairs Village spot with hearty plates and a cosy kitchen-and-bar feel." },
  { name: "Hunter Gather", type: "Smokehouse", text: "Smoked meats, craft beer and a laid-back room. Great with a crew after a big ski day." },
  { name: "The Mallard Lounge", type: "Après lounge", text: "The Fairmont's fireside lounge and slope-side terrace. Classic après." },
  { name: "Splitz Grill", type: "Burgers", text: "Build-your-own burgers in the Village. Fast, cheap and exactly right after skiing." },
];

const TAKEOUT: Spot[] = [
  { name: "Pasta Lupino", type: "Pasta", text: "Amazing fresh pasta and sauces, eaten in or taken home. Grab a few containers for the chalet." },
  { name: "Nagomi", type: "Sushi", text: "Great takeout sushi: fresh, generous and beautifully packed. The perfect arrival-night dinner." },
  { name: "Bar Nork", type: "Thai", text: "If you like Thai, this is the one. Bold, fragrant curries and noodles that travel well." },
  { name: "Peaked Pies", type: "Savoury pies", text: "Hot, flaky pies with mash and peas. Ideal fuel for a family on the go." },
];

const COFFEE: Spot[] = [
  { name: "Rocket Coffee", type: "Must-try", text: "Our pick for the best cup in town. Excellent espresso and the right energy before first chair." },
  { name: "Provisions", type: "Must-try", text: "Coffee, fresh baking and grab-and-go food for the day. Stock up for the mountain or the cabin." },
  { name: "Purebread", type: "Bakery", text: "A bakery case that stops people in their tracks. Go early for the best choice." },
  { name: "Mount Currie Coffee Co.", type: "Café", text: "Locally loved coffee and breakfast with a cosy, unhurried feel." },
];

const FAQ: FaqItem[] = [
  {
    question: "What are the best new restaurants in Whistler?",
    answer:
      "Run Rabbit, Lorette and Raven Room are the openings everyone is talking about this season. Run Rabbit took over the space of a long-loved Whistler restaurant, and Lorette is the newest room in town.",
  },
  {
    question: "What is the Ice Room at Bearfoot Bistro?",
    answer:
      "A vodka tasting room carved from ice and kept at around −32°C. You borrow a heavy parka and taste vodkas from around the world, poured from a bar made of ice. Plan on 15 to 20 minutes and book ahead.",
  },
  {
    question: "Which Whistler restaurants have private dining rooms?",
    answer:
      "Araxi, Bearfoot Bistro, Wild Blue, Il Caminetto, Rimrock Café and Sidecut all host private dinners. AceHost guests can ask our team to match their group to the right room.",
  },
  {
    question: "Where can I get good takeout in Whistler?",
    answer:
      "Pasta Lupino for fresh pasta, Nagomi for sushi, Bar Nork for Thai and Peaked Pies for savoury pies.",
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
        keywords="best restaurants Whistler, new restaurants Whistler, Run Rabbit Whistler, Lorette Whistler, Raven Room Whistler, Bearfoot Bistro Ice Room, Wild Blue Whistler, private dining Whistler, Whistler takeout, Whistler coffee"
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
                From a −32°C vodka tasting room to the best takeout sushi in the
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
                alt="Fine dining table in Whistler"
                caption="Whistler's dining scene punches far above the size of the town."
                priority
              />
            </div>

            <article className="prose prose-lg max-w-none">
              <H2 id="new">New in town</H2>
              <p>Three openings worth building a night around this season.</p>
              <SpotList spots={NEW_SPOTS} />

              <H2 id="wild-blue">Wild Blue: the table everyone wants</H2>
              <AreaGuideSectionImage
                src={`${IMG}/2.png`}
                alt="Wild Blue restaurant in Whistler"
                caption="Wild Blue, one of the hardest reservations in Whistler."
              />
              <p>
                Wild Blue is West Coast cooking at its most polished, with the
                ocean at the centre of the menu. Expect a serious raw bar,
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

              <H2 id="ice-room">Bearfoot Bistro and the −32°C Ice Room</H2>
              <AreaGuideSectionImage
                src={`${IMG}/3.jpg`}
                alt="Bearfoot Bistro champagne sabering and Ice Room"
                caption="Bearfoot Bistro: sabre champagne in the cellar, then taste vodka at −32°C."
              />
              <p>
                Bearfoot Bistro pairs inventive tasting menus with one of the
                great wine cellars in the country, but most people come for the
                Ice Room. You borrow a heavy parka, step into a room carved from
                ice and held at around −32°C, and work through a guided tasting
                of vodkas from around the world, poured from a bar of solid ice.
              </p>
              <ul>
                <li>
                  <strong>How long:</strong> plan on 15 to 20 minutes. It is cold
                  enough that most people want no more.
                </li>
                <li>
                  <strong>Pair it:</strong> book the tasting right before dinner,
                  and ask about sabering a bottle of champagne in the cellar.
                </li>
                <li>
                  <strong>Book ahead:</strong> sessions are small and fill fast on
                  weekends and holidays. Our concierge team can lock a time in.
                </li>
              </ul>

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
                src="/photos/homepage/concierge-service/OmakasiSushi.jpeg"
                alt="Sushi platter in Whistler"
                caption="For the nights you'd rather stay by the fire."
              />
              <SpotList spots={TAKEOUT} />

              <H2 id="coffee">Coffee and morning stops</H2>
              <AreaGuideSectionImage
                src={`${IMG}/6.jpg`}
                alt="Provisions coffee in Whistler"
                caption="Provisions: coffee, baking and supplies for the day ahead."
              />
              <SpotList spots={COFFEE} />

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
