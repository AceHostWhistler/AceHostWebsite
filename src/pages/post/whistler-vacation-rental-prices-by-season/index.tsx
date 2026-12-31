import React from "react";
import Link from "next/link";
import GuidePost, { GuideH2, GuideTable } from "@/components/blog/GuidePost";

/**
 * Figures were taken from the live acehost.ca calendars on December 31, 2026:
 * 30 Whistler homes, each home's median nightly rate in the period, then the
 * median (typical) and lowest to highest home in each size group.
 */
const HERO =
  "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790728085/production/69c579abb700542380959599/egvokpumezccn3gehaok.jpg";

const SIZES = ["Season", "1 bedroom", "2 bedrooms", "3 bedrooms", "4 to 7 bedrooms", "Kadenwood chalet"];

const TYPICAL = [
  ["Mid-winter (Jan 8 to Mar 31)", "$510", "$700", "$930", "$2,650", "$6,200"],
  ["Presidents' week (Feb 12 to 20)", "$850", "$1,200", "$2,150", "$4,100", "$7,650"],
  ["April", "$210", "$360", "$520", "$1,750", "$3,200"],
  ["May to mid-June", "$200", "$320", "$490", "$1,700", "$3,150"],
  ["July and August", "$280", "$530", "$880", "$2,450", "$3,750"],
  ["Mid-September to mid-November", "$170", "$280", "$440", "$1,450", "$3,100"],
  ["December 1 to 17", "$290", "$480", "$820", "$2,150", "$4,500"],
  ["Christmas and New Year (Dec 22 to Jan 1)", "$2,000", "$2,650", "$3,800", "$8,750", "$20,650"],
];

const RANGES = [
  ["1 bedroom (3 homes)", "$460 to $1,200", "$260 to $360", "$1,650 to $3,350"],
  ["2 bedrooms (10 homes)", "$440 to $1,650", "$400 to $1,250", "$1,700 to $4,050"],
  ["3 bedrooms (6 homes)", "$800 to $1,100", "$800 to $1,150", "$1,700 to $5,900"],
  ["4 to 7 bedrooms (5 homes)", "$850 to $3,900", "$1,700 to $3,900", "$2,250 to $9,400"],
  ["Kadenwood chalet (6 homes)", "$3,650 to $8,000", "$2,600 to $6,600", "$14,550 to $26,250"],
];

const OPEN = [
  ["January 15 to 17 (long weekend)", "2 weeks", "6 of 26"],
  ["February 12 to 15 (Presidents' Day and Family Day)", "6 weeks", "8 of 26"],
  ["March 20 to 26 (spring break)", "11 weeks", "5 of 26"],
  ["April 10 to 16", "14 weeks", "19 of 26"],
  ["July 1 to 7", "6 months", "18 of 25"],
];

const FAQ = [
  {
    question: "How much does it cost to rent a chalet in Whistler?",
    answer:
      "In mid-winter 2027, a typical night at one of our four to seven bedroom homes is about $2,650, and a Kadenwood chalet that sleeps 16 to 18 is about $6,200. In fall those drop to roughly $1,450 and $3,100. Prices are in Canadian dollars before cleaning and tax.",
  },
  {
    question: "What does a Kadenwood chalet cost at Christmas?",
    answer:
      "For Christmas and New Year 2027, our six Kadenwood chalets are listed from about $14,550 to $26,250 a night, with $20,650 being typical. Minimum stays are usually 5 to 7 nights. Each one sleeps 16 to 18 guests.",
  },
  {
    question: "When is Whistler cheapest?",
    answer:
      "Mid-September to mid-November is usually the cheapest time, followed by May, early June and April. April is the best value for skiers: in our calendars it costs about 35 to 60 percent less than mid-winter, depending on the size of the home.",
  },
  {
    question: "How early should I book Christmas in Whistler?",
    answer:
      "As early as you can, especially for a large chalet. There are only a few homes of each size, and most need 5 to 7 nights at Christmas, so one booking usually fills the whole holiday week.",
  },
  {
    question: "What is added to the nightly rate?",
    answer:
      "A departure cleaning fee and 16 percent tax: 5% GST, 8% PST and 3% MRDT. When you book on acehost.ca, the total you see before paying includes both.",
  },
];

export default function WhistlerPricesBySeason() {
  return (
    <GuidePost
      slug="whistler-vacation-rental-prices-by-season"
      title="What a Whistler Vacation Rental Costs in 2027: Real Prices by Season"
      intro="Typical nightly rates for condos, townhomes and chalets, taken from the live calendars of 30 Whistler homes we rent."
      published="December 31, 2026"
      readTime="6 min read"
      keywords="Whistler vacation rental prices, how much does a Whistler chalet cost, Whistler Christmas chalet price, Kadenwood chalet cost, cheapest time to visit Whistler, Whistler rental rates 2027"
      hero={{
        src: HERO,
        alt: "The Mountaintop in Kadenwood at dusk with its hot tub and barrel sauna",
        caption: "The Mountaintop in Kadenwood, which sleeps 16.",
      }}
      faq={FAQ}
      related={[
        "/post/whistler-vacation-rentals-compared",
        "/post/kadenwood-vs-blackcomb-benchlands",
        "/post/best-time-to-visit-whistler-for-luxury-travelers",
      ]}
      cta={{
        headline: "See Prices for Your Dates",
        supporting: "Search live rates and availability across our Whistler homes.",
      }}
    >
      <GuideH2 id="short-answer">The short answer</GuideH2>
      <p>
        A typical mid-winter night in 2027 costs about <strong>$510</strong> for a one-bedroom
        condo, <strong>$700</strong> for two bedrooms, <strong>$930</strong> for three, and{" "}
        <strong>$6,200</strong> for a Kadenwood chalet that sleeps 16 to 18. Christmas is roughly
        three to four times that. Spring and fall are much cheaper.
      </p>
      <p>All prices are in Canadian dollars per night, before cleaning and tax.</p>

      <GuideH2 id="prices-by-season">Typical nightly price by season and size</GuideH2>
      <GuideTable
        caption="Typical (median) nightly rate for 2027 stays, in Canadian dollars. Checked December 31, 2026."
        headers={SIZES}
        rows={TYPICAL}
        minWidth={760}
      />

      <GuideH2 id="price-range">How much prices vary between homes</GuideH2>
      <p>
        Two homes with the same number of bedrooms can be far apart in price. Being on the slopes,
        a private hot tub, views and a recent renovation all push the rate up. These ranges run from
        our least to most expensive home in each group.
      </p>
      <GuideTable
        caption="Lowest to highest typical nightly rate by home, 2027, in Canadian dollars."
        headers={["Home size", "Mid-winter", "July and August", "Christmas and New Year"]}
        rows={RANGES}
      />

      <GuideH2 id="per-person">What it works out to per person</GuideH2>
      <p>
        Large chalets look expensive until you divide by the group. At a typical mid-winter rate, a
        Kadenwood chalet at $6,200 split between 16 guests is about $390 each per night. A
        three-bedroom at $930 split between 8 guests is about $115 each.
      </p>

      <GuideH2 id="how-early">How early homes fill up</GuideH2>
      <p>
        We checked our calendars on December 31, 2026 to see how many homes still had{" "}
        <em>every</em> night open for popular dates. We left out homes that were closed for long
        stretches, such as for owner use.
      </p>
      <GuideTable
        caption="Homes with every night still open, checked December 31, 2026."
        headers={["Nights", "How far ahead", "Homes fully open"]}
        rows={OPEN}
      />
      <p>
        Spring break stood out: only 5 of 26 homes had the whole week free 11 weeks before. A few
        weeks later in April, 19 of 26 did.
      </p>

      <GuideH2 id="save-money">Ways to pay less</GuideH2>
      <ul>
        <li>
          <strong>Ski in April.</strong> Rates in our calendars are about 35 to 60 percent below
          mid-winter, and the upper mountain often still has good snow.
        </li>
        <li>
          <strong>Come before December 18.</strong> Early December costs less than mid-winter for
          every size of home here. Less terrain may be open, so watch the snow report.
        </li>
        <li>
          <strong>Avoid Presidents&apos; week.</strong> Prices run about 25 to 130 percent above a
          typical mid-winter night, depending on the size of the home.
        </li>
        <li>
          <strong>Match the home to the group.</strong> Empty bedrooms are the easiest cost to cut.
          Our <Link href="/post/whistler-vacation-rentals-compared">side-by-side comparison</Link>{" "}
          shows every size.
        </li>
      </ul>

      <GuideH2 id="minimum-stays">Minimum stays</GuideH2>
      <p>
        Most condos and townhomes have a 2-night minimum for much of the year. Kadenwood chalets are
        usually 3 to 4 nights. Holiday weekends are often 3 to 5, and Christmas is usually 5 to 7.
      </p>

      <GuideH2 id="method">Where these numbers come from</GuideH2>
      <p>
        We took the nightly rates showing on acehost.ca on December 31, 2026, for 30 homes in
        Whistler. For each home we found the middle rate in each season, then the middle of those
        for each size. Prices are rounded and change daily with demand. They describe the homes we
        rent, which lean toward higher-end properties, so they aren&apos;t an average for all of
        Whistler.
      </p>
    </GuidePost>
  );
}
