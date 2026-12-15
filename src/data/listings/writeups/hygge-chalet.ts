import type { ListingWriteupContent } from "@/components/listingWriteup";
import {
  ACEHOST_INCLUDED_SKI,
  ACEHOST_REACH_OUT_NOTE,
  ACEHOST_SKI_PASS_NOTE,
  acehostStay,
} from "./shared";

const hyggeChaletWriteup: ListingWriteupContent = {
  intro: {
    paragraphs: [
      "Welcome to Hygge Chalet, a newly renovated modern alpine home in White Gold, walking distance from Whistler and Blackcomb Village. Sleeping 22 across 10 bedrooms plus a flex bedroom, this is a rare find for large groups of friends or multiple families.",
      "The chalet has a professional-grade kitchen, a primary suite with a private steam room and Japanese soaking tub, a hot tub under a covered gazebo, a cedar barrel sauna, fireplaces, fire pits, and expansive sliding glass doors for indoor-outdoor living.",
    ],
    highlights: [
      "Sleeps 22",
      "10 bedrooms + flex room",
      "10 bathrooms",
      "White Gold, walk to Village",
      "Hot tub under a gazebo",
      "Cedar barrel sauna",
      "Primary suite steam room",
      "Professional kitchen",
    ],
  },
  residence: {
    title: "The Residence",
    imageSide: "right",
    image: {
      photoIndex: 0,
      alt: "Hygge Chalet living room in winter",
    },
    paragraphs: [
      "Hygge Chalet is a 4,794 sq ft retreat across three levels: 2,345 sq ft on the main floor, 743 sq ft upstairs, and 1,706 sq ft on the lower level. The open living area is built for a crowd, with a large sectional, a linear fireplace, and floor-to-ceiling glass looking onto the snow.",
      "The professional kitchen is set up for group cooking and private-chef dinners, with a marble island, a full-size range, and easy flow into the dining room. A long indoor dining table sits along the sliding glass doors, so meals can spill onto the decks when the weather allows.",
      "Air conditioning, BBQ, fireplaces and fire pits, decks and balconies on every level, and a dedicated ski and boot room make the house easy to live in after a day on the mountain.",
    ],
  },
  location: {
    title: "Location & Grounds",
    imageSide: "left",
    image: {
      photoIndex: 2,
      alt: "Hygge Chalet hot tub and cedar barrel sauna",
    },
    paragraphs: [
      "White Gold sits just minutes from Whistler and Blackcomb Village, so you can walk to lifts, restaurants and shops without giving up a full chalet backyard.",
      "The Scandinavian-inspired grounds include a cedar barrel sauna, a hot tub under a covered gazebo, two fire pits with covered seating, a hammock relaxation area, and decks and balconies on every level. Kids will find elf doors hidden throughout the garden.",
    ],
  },
  bedrooms: {
    title: "Bedroom Layout",
    summary:
      "Ten bedrooms plus a flex bedroom with a Murphy bed, across upper, main and lower levels.",
    floors: [
      {
        label: "Upper Level",
        bedrooms: [
          {
            name: "Bedroom 1, Primary Suite",
            details:
              "Queen bed with a private steam room and ensuite, including a Japanese soaking tub.",
          },
          {
            name: "Bedroom 2",
            details: "King bed on the upper level.",
          },
          {
            name: "Bedroom 3",
            details: "Queen bed on the upper level.",
          },
        ],
      },
      {
        label: "Main Level",
        bedrooms: [
          {
            name: "Bedroom 4",
            details: "King bed plus a single bed.",
          },
          {
            name: "Bedroom 5",
            details: "King bed on the main level.",
          },
        ],
      },
      {
        label: "Lower Level",
        bedrooms: [
          {
            name: "Bedroom 6",
            details: "King bed.",
          },
          {
            name: "Bedroom 7",
            details: "Queen bed.",
          },
          {
            name: "Bedroom 8",
            details: "Queen bed.",
          },
          {
            name: "Bedroom 9",
            details: "Two single beds.",
          },
          {
            name: "Bedroom 10",
            details: "Two bunk beds.",
          },
        ],
      },
      {
        label: "Flex Room",
        bedrooms: [
          {
            name: "Flex bedroom",
            details:
              "Murphy bed, plus a bike and weights setup so the room can work as extra sleeping space or a small gym.",
          },
        ],
      },
    ],
  },
  stay: acehostStay({
    included: ACEHOST_INCLUDED_SKI.filter(
      (item) => !/vip concierge/i.test(item)
    ),
  }),
  other: {
    title: "Other details",
    guestAccess: [
      "Guests have full access to the entire chalet, including the hot tub, cedar barrel sauna, steam room, ski and boot room, and outdoor fire pits.",
    ],
    notes: [
      "Bookable through mid November. $3,800 per night with a 3-night minimum, 4 nights Thursday to Saturday. February 8 to 16 is $4,500 with a 5-night minimum. April 15 to November 15 is $2,800 with a 4-night minimum.",
      "Hot tub, cedar barrel sauna, fireplaces, fire pits, BBQ and air conditioning.",
      ACEHOST_SKI_PASS_NOTE,
      ACEHOST_REACH_OUT_NOTE,
    ],
  },
};

export default hyggeChaletWriteup;
