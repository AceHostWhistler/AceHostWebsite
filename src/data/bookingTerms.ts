/**
 * Booking Terms and Conditions that guests accept (tick box) before booking
 * on acehost.ca. Based on the AceHost Property Rental Agreement guests sign
 * by Docusign, adapted to the website's payment schedule.
 *
 * Bump BOOKING_TERMS_VERSION whenever the wording changes: it is stored on
 * every Stripe payment so we can show which version a guest agreed to.
 */
export const BOOKING_TERMS_VERSION = "2026-12-21";
export const BOOKING_TERMS_PATH = "/booking-terms";

export type TermsSection = { title: string; paragraphs: string[]; bullets?: string[] };

export const BOOKING_TERMS_INTRO = [
  "These terms form the rental agreement between you and AceHost Whistler Property Management Inc. (\"AceHost\", \"we\", \"us\"). AceHost manages each home as agent for its owner (the \"Owner\").",
  "\"You\" or the \"Guest\" means the person who makes the booking. You accept these terms on behalf of everyone in your party and anyone you invite to the home, and you are responsible for their actions. You confirm you are at least 18 years old.",
];

export const BOOKING_TERMS: TermsSection[] = [
  {
    title: "1. Your stay",
    paragraphs: [
      "Your dates, home and number of guests are those shown in your booking confirmation.",
      "Check-in and check-out times are shown on the listing and in your confirmation (usually check-in from 4:00 pm and check-out by 10:00 am, local time). If you'd like to arrive early or leave late, just ask. We'll do our best to fit it around the home's cleaning schedule.",
    ],
  },
  {
    title: "2. Price and payment",
    paragraphs: [
      "The total price shown when you book includes the accommodation, the departure clean and applicable taxes (in British Columbia: 5% GST, 8% PST and 3% MRDT). Prices are in Canadian dollars unless shown otherwise. Card payments include a card processing fee, already built into the price you see.",
      "You can pay in full when you book, or pay a 49% deposit when you book and the remaining 51% 30 days before arrival. With the deposit option, you authorize AceHost to save your card securely and charge the balance automatically on that date. Stays starting within 30 days are paid in full when you book.",
      "If a balance payment fails, we'll contact you to arrange payment. If it is still unpaid after that, we may cancel the booking.",
      "Extras you ask for during your stay (for example extra cleaning, concierge services or items we buy for you) are charged in addition to the booking price. Anything we pay for on your behalf must be repaid before you leave.",
      "If you pay by wire transfer, you cover any bank, transfer or currency conversion fees, so that we receive the full amount.",
    ],
  },
  {
    title: "3. Changes and cancellations",
    paragraphs: [
      "When you book, we reserve the home just for you and turn other guests away, so payments are not refunded if you cancel or shorten your stay, or if you arrive late or leave early. We strongly recommend travel insurance to protect your trip.",
      "If your plans change, please let us know as soon as possible. Any change to your dates or guest count must be approved by AceHost in writing.",
      "Refunds are made only as described in section 8 (when the home can't be used) or when AceHost has agreed to one in writing.",
    ],
  },
  {
    title: "4. Security deposit and damage",
    paragraphs: [
      "Some homes require a refundable security deposit or a card hold, shown on the listing or in your confirmation. It is due before or on arrival.",
      "You are responsible for any damage to the home or its contents, missing items, extra cleaning beyond normal use, and fines (for example from the strata, building or municipality) that arise during your stay. These costs, plus a 3% service fee, may be deducted from the security deposit, charged to the card you booked with, or invoiced to you. We'll share photos or receipts with any charge.",
      "Whatever is not used is returned after your departure.",
    ],
  },
  {
    title: "5. Guests, visitors and events",
    paragraphs: [
      "The number of people staying overnight may not be more than the maximum shown on the listing, and all of them must be people you know personally.",
      "Visitors who are not staying overnight are welcome in small numbers. Parties, events and large gatherings are not allowed unless AceHost has approved them in writing.",
      "Please respect the neighbours and follow all notices, house rules, strata or building rules and instructions in and about the home.",
    ],
  },
  {
    title: "6. Smoking and pets",
    paragraphs: [
      "All homes are non-smoking inside, including cannabis and vaping. You may smoke outside on a deck with the doors closed. Smoking inside the home will lead to a charge of up to $10,000 CAD plus the cost of cleaning and restoring the home.",
      "Pets are only allowed in homes listed as pet-friendly, or with AceHost's written approval. An unapproved pet will lead to a charge of up to $2,000 CAD plus the cost of cleaning and repairs.",
      "In either case AceHost may also end the stay early, without a refund.",
    ],
  },
  {
    title: "7. Housekeeping and check-out",
    paragraphs: [
      "The home is cleaned before you arrive and stocked with fresh towels, linens and toilet paper. The departure clean is included. Cleaning during your stay is not included, but we're happy to arrange it at extra cost.",
      "You don't need to strip the beds when you leave. Please leave the home tidy.",
    ],
  },
  {
    title: "8. If the home can't be used",
    paragraphs: [
      "If the home can't be used because of an event outside anyone's control (such as fire, flood, natural disaster, war, strike, terrorism or government order), or because the home is sold or seriously damaged, AceHost may cancel the booking. In that case you get a full refund of all money you've paid, and that refund is AceHost's and the Owner's only responsibility to you. Where possible, we'll first offer you a comparable home.",
      "Events that affect your travel but not the home (such as flight cancellations, illness, weather, road conditions or ski conditions) are not covered. Travel insurance is the best protection for these.",
    ],
  },
  {
    title: "9. Problems during your stay",
    paragraphs: [
      "Please leave the home in the condition you found it. If something isn't working, or you find a problem you didn't cause, tell us straight away. We'll work to fix it within 24 hours of hearing from you. If we can't, we'll offer you fair compensation.",
    ],
  },
  {
    title: "10. Safety and responsibility",
    paragraphs: [
      "You and your party use the home and everything in it (including any hot tub, sauna, steam room, fireplace, gym equipment, stairs, decks and outdoor areas) at your own risk. Children must be supervised at all times. Please follow any safety instructions in the home.",
      "AceHost and the Owner are not responsible for loss of or damage to your belongings or valuables.",
      "To the fullest extent the law allows, you release AceHost and the Owner from any claims for loss, injury, damage, delay or inconvenience to you or your party arising from your stay, including claims based on negligence.",
      "AceHost may refuse check-in or end a stay without a refund if these terms are seriously broken, if the home is used for anything illegal, or if the safety of people or the home is at risk.",
    ],
  },
  {
    title: "11. Privacy",
    paragraphs: [
      "We use the details you give us to manage your booking and stay, as described in our Privacy Policy.",
    ],
  },
  {
    title: "12. Governing law",
    paragraphs: [
      "These terms are governed by the laws of the Province of British Columbia and the federal laws of Canada that apply there, and any dispute will be resolved in British Columbia.",
      "If any part of these terms can't be enforced, the rest still applies. A signed rental agreement for your stay, if you have one, takes priority over these terms where the two differ.",
    ],
  },
];
