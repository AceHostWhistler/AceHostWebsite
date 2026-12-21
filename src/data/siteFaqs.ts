import type { FaqItem } from "@/lib/seo/schema";

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "How do I book a home with AceHost?",
    answer:
      "Book direct on the listing page, or send us your dates, group size, and anything you need from the stay. We confirm live availability and handle the reservation from there.",
  },
  {
    question: "What's included with a stay?",
    answer:
      "VIP concierge planning is included: restaurant reservations, local recommendations, and ski lift pass ordering and delivery. Private chefs, airport transfers, ski rentals, and in-home services are available on request.",
  },
  {
    question: "Is there a minimum stay?",
    answer:
      "Most homes are 3 to 4 nights. Christmas, New Year's, and some peak weeks are 6 to 7 nights. If you need a shorter stay, ask us and we'll see what the home allows.",
  },
  {
    question: "Can I check in early or check out late?",
    answer:
      "Usually yes, at no extra cost, if the home is ready that day. Send us your flight times and we'll do our best.",
  },
  {
    question: "Are any of the homes pet-friendly?",
    answer:
      "Yes. A selection of homes welcome pets. Use the pet-friendly filter on our properties page, or tell us you're travelling with a dog and we'll point you to the right listing.",
  },
  {
    question: "What's the cancellation policy?",
    answer:
      "Every website booking follows our Booking Terms and Conditions (acehost.ca/booking-terms), which you agree to before you pay. You can pay in full when you book, or pay 49% at booking and the remaining 51% 30 days before arrival. Stays starting within 30 days are paid in full. Because we hold the home just for you, cancellations aren't refunded, so we recommend travel insurance in case your plans change.",
  },
];

export const SITE_FAQ_GROUPS: { title: string; items: FaqItem[] }[] = [
  {
    title: "Booking a stay",
    items: [
      HOMEPAGE_FAQS[0],
      HOMEPAGE_FAQS[1],
      HOMEPAGE_FAQS[2],
      HOMEPAGE_FAQS[3],
      HOMEPAGE_FAQS[4],
      HOMEPAGE_FAQS[5],
      {
        question: "What kind of homes can I book?",
        answer:
          "Ski-in/ski-out chalets in Kadenwood, village penthouses, family homes near the lifts, and a few properties outside Whistler for longer or more private stays. Every listing on AceHost is managed by our local team.",
      },
    ],
  },
  {
    title: "Concierge",
    items: [
      {
        question: "What can the concierge arrange?",
        answer:
          "Airport transfers, private chefs, in-home massage, ski and snowboard delivery, private instructors, restaurant tables, heli-skiing, and pretty much anything else you want during the trip. Planning is included. Third-party services are billed separately unless we say they are included with the home.",
      },
      {
        question: "Is concierge included?",
        answer:
          "Yes. Trip planning, restaurant reservations, and ski pass delivery are included with every stay. Paid experiences and vendors are optional.",
      },
      {
        question: "What does butler service include?",
        answer:
          "On homes where a butler is included, they handle food and drink service, dining setup and cleanup, the hot tub, the fire, and the small household details so your group can settle in. Winter butler hours are typically listed on the home.",
      },
      {
        question: "What do guests book most often?",
        answer:
          "Airport transfers, grocery stocking, restaurant reservations, in-home chef dinners, ski rental delivery, and a private instructor. Many groups add one standout day, such as snowmobiling or a glacier lunch.",
      },
    ],
  },
  {
    title: "For homeowners",
    items: [
      {
        question: "Do I need to live in Whistler for AceHost to manage my home?",
        answer:
          "No. Many owners live elsewhere in Canada or abroad. We handle guests, cleanings, maintenance, and reporting. You keep visibility on performance and can still block dates for your own stays.",
      },
      {
        question: "Can you manage a non-resident owned home, including NR6?",
        answer:
          "Yes. We regularly work with non-resident owners and can connect you with accountants who handle NR6 and CRA withholding on rental income.",
      },
      {
        question: "How do you screen guests?",
        answer:
          "We combine platform verification with our own screening. For the highest-value homes we host families, executives, and returning guests who want a quiet, well-run stay.",
      },
      {
        question: "What's involved in getting started?",
        answer:
          "A conversation and a walkthrough of the home. From there we handle photography, listings, onboarding, and guest logistics. It does not matter if the home is already on Airbnb or new to the market.",
      },
    ],
  },
];

export const SITE_FAQ_ITEMS: FaqItem[] = SITE_FAQ_GROUPS.flatMap(
  (group) => group.items
);
