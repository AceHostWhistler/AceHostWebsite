/**
 * Booking Terms and Conditions that guests accept (tick box) before booking
 * on acehost.ca. Based on the AceHost Property Rental Agreement guests sign
 * by Docusign, adapted to the website's payment schedule.
 *
 * Bump BOOKING_TERMS_VERSION whenever the wording changes: it is stored on
 * every Stripe payment so we can show which version a guest agreed to.
 */
import { depositHoldDate, depositReleaseDate } from "@/data/listings/damageDeposits";

export const BOOKING_TERMS_VERSION = "2026-12-21";
export const BOOKING_TERMS_PATH = "/booking-terms";

export type TermsSection = { title: string; paragraphs: string[]; bullets?: string[] };

export const BOOKING_TERMS_INTRO = [
  "These terms form the rental agreement between you and AceHost Whistler Property Management Inc. (\"AceHost\", \"we\", \"us\"). AceHost manages each home as agent for its owner (the \"Owner\").",
  "\"You\" or the \"Guest\" means the person who makes the booking. You accept these terms on behalf of everyone in your party and anyone you invite to the home, and you are responsible for their actions. You confirm you are at least 18 years old.",
];

export type TermsHome = {
  name: string;
  location?: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  maxGuests?: number | null;
  checkInTime: string;
  checkOutTime: string;
  currency: string;
  total: number;
  taxes: { title: string; amount: number }[];
  dueNow: number;
  balance?: number;
  balanceDueDate?: string | null;
  guestName?: string;
  /** Damage deposit hold, in the booking currency. */
  damageDeposit?: number;
};

function clock(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h)) return hhmm;
  return `${((h + 11) % 12) + 1}:${String(m || 0).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

export function longDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  });
}

export function money(n: number, currency: string) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency, currencyDisplay: "code" }).format(n);
}

export { clock as termsClock };

/** The "Rental details" rows shown above the terms (website and signed agreement PDF). Indented keys are sub-rows. */
export function rentalDetailRows(home: TermsHome): [string, string][] {
  return [
    ...(home.guestName ? ([["Guest", home.guestName]] as [string, string][]) : []),
    ["Home", home.name],
    ...(home.location ? ([["Location", home.location]] as [string, string][]) : []),
    ["Arrival", `${longDate(home.checkIn)}, from ${clock(home.checkInTime)}`],
    ["Departure", `${longDate(home.checkOut)}, by ${clock(home.checkOutTime)}`],
    ["Guests", `${home.guests}${home.maxGuests ? ` (maximum ${home.maxGuests})` : ""}`],
    ["Total price", `${money(home.total, home.currency)}, including cleaning and taxes`],
    ...home.taxes.map((t) => [`  ${t.title}`, money(t.amount, home.currency)] as [string, string]),
    [
      "Payment",
      home.balance && home.balanceDueDate
        ? `${money(home.dueNow, home.currency)} today, ${money(home.balance, home.currency)} on ${longDate(home.balanceDueDate)}`
        : `${money(home.dueNow, home.currency)} today`,
    ],
    ...(home.damageDeposit
      ? ([["Damage deposit", `${money(home.damageDeposit, home.currency)} card hold from ${longDate(depositHoldDate(home.checkIn))}, released ${longDate(depositReleaseDate(home.checkOut))}`]] as [string, string][])
      : []),
  ];
}

export function bookingTerms(home?: TermsHome): TermsSection[] {
  const times = home ? `Check-in is from ${clock(home.checkInTime)} and check-out is by ${clock(home.checkOutTime)}` : "Check-in is usually from 4:00 pm and check-out by 10:00 am";
  const uk = home?.currency === "GBP" || /United Kingdom/.test(home?.location ?? "");
  return [
  {
    title: "1. Your stay",
    paragraphs: [
      home
        ? `You are renting ${home.name}${home.location ? ` in ${home.location}` : ""} from ${longDate(home.checkIn)} to ${longDate(home.checkOut)} (${home.nights} ${home.nights === 1 ? "night" : "nights"}) for ${home.guests} ${home.guests === 1 ? "guest" : "guests"}, as set out in the rental details above.`
        : "Your dates, home and number of guests are those shown in your booking confirmation.",
      `${times}, local time. If you'd like to arrive early or leave late, just ask. We'll do our best to fit it around the home's cleaning schedule.`,
    ],
  },
  {
    title: "2. Price and payment",
    paragraphs: [
      home
        ? `The total price of ${money(home.total, home.currency)} includes the accommodation, the departure clean and taxes (${home.taxes.length ? home.taxes.map((t) => `${t.title} ${money(t.amount, home.currency)}`).join(", ") : uk ? "20% VAT" : "5% GST, 8% PST and 3% MRDT"}). Card payments include a card processing fee, already built into this price.`
        : "The total price shown when you book includes the accommodation, the departure clean and applicable taxes (for homes in British Columbia: 5% GST, 8% PST and 3% MRDT; for homes in the United Kingdom: 20% VAT). Prices are in Canadian dollars unless shown otherwise. Card payments include a card processing fee, already built into the price you see.",
      home?.balance && home.balanceDueDate
        ? `You pay ${money(home.dueNow, home.currency)} (49%) today and the remaining ${money(home.balance, home.currency)} (51%) on ${longDate(home.balanceDueDate)}, 30 days before arrival. You authorize AceHost to charge that balance automatically to the card you save at checkout.`
        : home
          ? `You pay the full ${money(home.dueNow, home.currency)} today.`
          : "You can pay in full when you book, or pay a 49% deposit when you book and the remaining 51% 30 days before arrival, charged automatically to the card you save at checkout. Stays starting within 30 days are paid in full when you book.",
      "Your card is saved securely with our payment provider, Stripe, when you book. You authorize AceHost to charge it for any balance due and for any charges under section 4.",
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
    title: "4. Damage deposit and damage",
    paragraphs: [
      home?.damageDeposit
        ? `A damage deposit of ${money(home.damageDeposit, home.currency)} is held on the card you booked with, starting 3 days before arrival. This is a hold, not a charge: the money stays in your account.`
        : "Each home has a damage deposit (from CAD 300), shown in your rental details when you book. It is held on the card you booked with, starting 3 days before arrival. This is a hold, not a charge: the money stays in your account.",
      "Card holds only last about a week, so for longer stays we release the hold and place a new one before it expires. You may briefly see two holds on your statement while this happens.",
      "The hold is released 5 days after departure. If there is a charge, we'll confirm it with you first and show you exactly what it's for.",
      "You are responsible for damage that you, your party or your visitors cause during your stay. Normal wear and tear is not included. Any damage that AceHost reasonably finds to be the guest's fault may be charged from the hold or to the card you booked with. We'll send you an invoice with photos and receipts for any charge.",
      "If the hold can't be placed on your card, we'll contact you to arrange another card or payment before arrival.",
    ],
  },
  {
    title: "5. Guests, visitors and events",
    paragraphs: [
      `The number of people staying overnight may not be more than ${home?.maxGuests ? `${home.maxGuests}` : "the maximum shown on the listing"}, and all of them must be people you know personally.`,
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
}
