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
      "The home, linens, a full departure clean, and free ordering and delivery of your ski lift passes. VIP concierge planning is also included with our Kadenwood homes and Raven's Nest. Private chefs, airport transfers, ski rentals, and in-home services are available on request.",
  },
  {
    question: "Is there a minimum stay?",
    answer:
      "It depends on the home and dates. For most of the year, most condos and townhomes have a 2-night minimum and our Kadenwood chalets are 3 to 4 nights. Holiday weekends are often 3 to 5 nights, and Christmas and New Year's is usually 5 to 7. Each home's calendar shows the minimum for your dates.",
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
          "Everything from one-bedroom condos by the lifts to nine-bedroom ski-in/ski-out chalets in Kadenwood, plus Village penthouses, Blackcomb townhomes, and a few properties outside Whistler. Our comparison guide (acehost.ca/post/whistler-vacation-rentals-compared) lists them side by side.",
      },
      {
        question: "How much does it cost to rent a home in Whistler?",
        answer:
          "For mid-winter 2027, a typical night is about $500 for a one-bedroom condo, $700 for a two-bedroom, $930 for a three-bedroom, and $6,200 for a Kadenwood chalet sleeping 16 to 18. Spring and fall cost much less, and Christmas costs roughly three to four times a normal winter night. Prices are in Canadian dollars before cleaning and tax, and change by date.",
      },
      {
        question: "How far ahead should I book?",
        answer:
          "For Christmas, New Year's, and Presidents' Day weekend, book as early as you can, especially for larger homes. Spring break fills early too. April, May, and fall are the easiest times to find space at short notice.",
      },
      {
        question: "Which homes sleep 16 or more guests?",
        answer:
          "All six of our Kadenwood chalets sleep 16 to 18 and have ski-in/ski-out access: Chalet La Forja, Two Cedars, The Mountaintop, Panoramic Estate, TimberVue, and Slope Side Chalet. For bigger groups, Wedge Mountain Lodge & Spa, north of Whistler, sleeps up to 26.",
      },
      {
        question: "Do I need a car?",
        answer:
          "Not in Whistler Village or the Upper Village, where you can walk to the lifts, groceries, and restaurants. In Kadenwood you ski from the door and take the private gondola to Creekside, but you'll want a car, taxi, or Uber for the main Village. In Blueberry Hill and Nicklaus North we recommend a car.",
      },
      {
        question: "Is parking included?",
        answer:
          "At most homes, yes. Many condos include one or two underground spots and the chalets have driveway or garage parking. The Aspens and Cascade Lodge charge about $26 per day through the building. Each listing shows what's included.",
      },
      {
        question: "Is there a damage deposit?",
        answer:
          "Yes, for website bookings. It's a temporary hold on your card, not a charge. We place it 3 days before arrival and release it 5 days after departure if there's no damage. The amount depends on the home and is shown before you pay.",
      },
      {
        question: "What taxes are added?",
        answer:
          "Homes in Whistler have 5% GST, 8% PST, and 3% MRDT. When you book on our website, the total you see already includes taxes and the departure clean.",
      },
      {
        question: "What time are check-in and check-out?",
        answer:
          "Check-in is usually from 4:00 pm and check-out is by 10:00 am. Your booking confirmation shows the times for your home.",
      },
    ],
  },
  {
    title: "Concierge",
    items: [
      {
        question: "What can the concierge arrange?",
        answer:
          "Airport transfers, private chefs, in-home massage, ski and snowboard delivery, private instructors, restaurant tables, heli-skiing, and pretty much anything else you want during the trip. Third-party services are billed separately unless we say they are included with the home.",
      },
      {
        question: "Is concierge included?",
        answer:
          "Ski lift pass ordering and delivery is free with every Whistler stay. Full VIP concierge planning is included with our six Kadenwood homes and Raven's Nest. Staying somewhere else? Tell us what you need and we'll let you know how we can help. Chefs, drivers, lessons, and other services are always billed separately.",
      },
      {
        question: "Which homes include a butler?",
        answer:
          "Chalet La Forja and Two Cedars, both in Kadenwood, include a daily private butler from December 1 to April 30. The butler helps with food and drink service, dining setup and cleanup, and getting your group settled after a day on the mountain.",
      },
      {
        question: "Can I have a private chef at the home?",
        answer:
          "Yes. We can arrange a chef for one dinner, daily breakfasts, or every meal. It's booked and billed separately from the home, so tell us your dates, group size, and any allergies as early as you can.",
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
      {
        question: "Where will my home be listed?",
        answer:
          "On Airbnb, Vrbo, Booking.com, and acehost.ca, where guests can check live dates and book direct. We also work with travel advisors and returning guests.",
      },
    ],
  },
];

export const SITE_FAQ_ITEMS: FaqItem[] = SITE_FAQ_GROUPS.flatMap(
  (group) => group.items
);
