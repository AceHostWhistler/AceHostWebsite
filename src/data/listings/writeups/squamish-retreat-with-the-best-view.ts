import type { ListingWriteupContent } from "@/components/listingWriteup";
import {
  ACEHOST_INCLUDED_CORE,
  ACEHOST_REACH_OUT_NOTE,
  ACEHOST_REQUEST_GENERAL,
  ACEHOST_VIP_CONCIERGE_NOTE,
  acehostStay,
} from "./shared";

const squamishRetreatWriteup: ListingWriteupContent = {
  intro: {
    paragraphs: [
      "Wake up to the Stawamus Chief from this 3,000 sq. ft. Squamish home, sleeping 8 across 3 bedrooms. Relax in the sauna, play foosball in the games room, or gather around the fire table on the covered patio.",
      "Includes a chef-ready kitchen, gas BBQ, workspace, fast Wi-Fi, mud room for skis and bikes, and free parking. Downtown Squamish is about 5 minutes away by car, and Whistler about 45.",
    ],
    highlights: [
      "Views of the Stawamus Chief",
      "3,000 sq. ft., 3 bedrooms, 3 bathrooms",
      "Private infrared sauna",
      "Games room with foosball",
      "Two large patios, gas BBQ and fire table",
      "Dedicated workspace, 300 Mbps Wi-Fi",
      "Mud room for skis and bikes",
      "Free parking",
      "45-minute drive to Whistler",
    ],
  },
  residence: {
    title: "The Residence",
    imageSide: "left",
    image: {
      photoIndex: 2,
      alt: "Living room with tall windows and mountain views at the Squamish retreat",
    },
    paragraphs: [
      "Set on a forested hillside above Squamish, this modern 3-bedroom, 3-bathroom home looks straight out at the Stawamus Chief and the surrounding mountains. High ceilings and tall windows fill the main living area with light. Settle in by the fireplace, pick a book from the shelves, or use the telescope for a closer look at the Chief.",
      "The dining area opens wide onto a covered deck, so meals can easily move outside. The kitchen has a gas range, stainless steel appliances, dishwasher, microwave, wine fridge and a large island with seating, along with the cookware and dishes you need for a proper group dinner.",
      "Warm up in the private infrared sauna after a day on the trails or the mountain. The games room has foosball, board games, a large sectional and a Smart TV, giving kids and friends their own place to hang out.",
      "Outside, enjoy two large patios with mountain views, outdoor dining, a gas BBQ and a fire table with seating.",
      "A dedicated office area has a desk, ergonomic chair and monitor for your laptop, with 300 Mbps fibre Wi-Fi throughout the home. A washer and dryer, hair dryer, crib, high chair and Pack 'n Play are also included, along with towels, sheets, soap and toilet paper.",
    ],
  },
  location: {
    title: "Location",
    imageSide: "right",
    image: {
      photoIndex: 0,
      alt: "Covered deck with mountain views at the Squamish retreat",
    },
    paragraphs: [
      "The home sits in a quiet hillside neighbourhood surrounded by forest, about a 5-minute drive from downtown Squamish's restaurants, cafés and shops.",
      "Squamish is one of BC's best outdoor bases, known for rock climbing, mountain biking and hiking. Popular spots such as the Stawamus Chief, Shannon Falls, Alice Lake and the Sea to Sky Gondola are all a short drive away. Whistler is about 45 minutes north, which makes it an easy day trip for skiing or biking.",
    ],
  },
  bedrooms: {
    title: "Bedroom Layout",
    summary: "Three bedrooms and three full bathrooms. Sleeps up to 8 guests.",
    floors: [
      {
        label: "Bedrooms",
        hideLabel: true,
        bedrooms: [
          {
            name: "Primary Bedroom",
            details:
              "King bed, Smart TV, ceiling fan and mountain views. The primary bathroom has a large tub, separate glass shower and double sinks.",
          },
          {
            name: "Bedroom 2",
            details: "Queen bed, Smart TV, large closet and mountain views.",
          },
          {
            name: "Bedroom 3",
            details: "Queen bed, Smart TV, large closet and mountain views.",
          },
          {
            name: "Living room",
            details: "One Queen sofa bed provides additional sleeping space.",
          },
        ],
      },
    ],
  },
  stay: acehostStay({
    included: [...ACEHOST_INCLUDED_CORE],
    request: ACEHOST_REQUEST_GENERAL,
  }),
  other: {
    title: "Other details",
    guestAccess: [
      "You'll have the entire home to yourselves, including the sauna, games room, patios and laundry.",
      "Check-in is contactless. Before arrival, we'll confirm your phone number and send everything you need to open the key box. Use the keys inside for the rest of your stay.",
    ],
    notes: [
      ACEHOST_VIP_CONCIERGE_NOTE,
      "No smoking or drugs anywhere on the property. No pets. No parties or events. This is a quiet residential neighbourhood, so please be considerate of the neighbours.",
      "The home has interior stairs between levels.",
      "Bears live in the area. Please keep garbage bins locked and never leave food outside.",
      "We recommend having a car. Winter tires or chains are required on the highway between Vancouver and Whistler from October 1 to March 31.",
      ACEHOST_REACH_OUT_NOTE,
    ],
    registration: [
      "Municipal registration number: 00010283",
      "Provincial registration number: H328839808",
    ],
  },
};

export default squamishRetreatWriteup;
