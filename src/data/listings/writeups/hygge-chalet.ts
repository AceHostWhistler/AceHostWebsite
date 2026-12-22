import type { ListingWriteupContent } from "@/components/listingWriteup";
import {
  ACEHOST_INCLUDED_SKI,
  ACEHOST_REACH_OUT_NOTE,
  ACEHOST_SKI_PASS_NOTE,
  acehostStay,
} from "./shared";

const BEDROOM_PHOTOS = "/photos/properties/Hygge Chalet/bedrooms";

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
      "10 bedrooms plus a flex room across three levels · 10 bathrooms · 8 en suites.",
    sleeping: [
      {
        name: "Bedroom 1 · Master",
        details:
          "Queen bed · Upper level · En suite with a Japanese soaking tub and private steam room",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-01-master.jpg`, alt: "Hygge Chalet master bedroom with queen bed" },
      },
      {
        name: "Bedroom 2 · Angry Pirate",
        details: "King bed · Upper level · Shares the upper hall bathroom",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-02-angry-pirate.jpg`, alt: "Hygge Chalet Bedroom 2 with king bed" },
      },
      {
        name: "Bedroom 3 · Cranky Kyote",
        details: "Queen bed · Upper level · Shares the upper hall bathroom",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-03-cranky-kyote.jpg`, alt: "Hygge Chalet Bedroom 3 with queen bed" },
      },
      {
        name: "Bedroom 4 · Whisky Jack",
        details: "King bed · Main level · En suite",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-04-whisky-jack.jpg`, alt: "Hygge Chalet Bedroom 4 with king bed" },
      },
      {
        name: "Bedroom 5 · Summit",
        details: "King bed + single bed · Main level · En suite",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-05-summit.jpg`, alt: "Hygge Chalet Bedroom 5 with king and single beds" },
      },
      {
        name: "Flex Room · Cougar Ridge",
        details: "Murphy bed · Main level · Hall bathroom next door · Bike and weights",
        photo: { url: `${BEDROOM_PHOTOS}/flex-cougar-ridge.jpg`, alt: "Hygge Chalet flex room with Murphy bed and exercise bike" },
      },
      {
        name: "Bedroom 6 · Bear Cub",
        details: "Queen bed · Lower level · En suite",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-06-bear-cub.jpg`, alt: "Hygge Chalet Bedroom 6 with queen bed" },
      },
      {
        name: "Bedroom 7 · Big Timber",
        details: "King bed · Lower level · En suite",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-07-big-timber.jpg`, alt: "Hygge Chalet Bedroom 7 with king bed" },
      },
      {
        name: "Bedroom 8 · Lost Lake",
        details: "Queen bed · Lower level · En suite",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-08-lost-lake.jpg`, alt: "Hygge Chalet Bedroom 8 with queen bed" },
      },
      {
        name: "Bedroom 9 · Grumpy Grouse",
        details: "2 bunk beds (sleeps 4) · Lower level · En suite",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-09-grumpy-grouse.jpg`, alt: "Hygge Chalet Bedroom 9 with two bunk beds" },
      },
      {
        name: "Bedroom 10 · Emerald Forest",
        details: "King bed + single bed · Lower level · En suite",
        photo: { url: `${BEDROOM_PHOTOS}/bedroom-10-emerald-forest.jpg`, alt: "Hygge Chalet Bedroom 10 with king and single beds" },
      },
    ],
    floors: [],
    footnote:
      "Angry Pirate and Cranky Kyote share the upper hall bathroom; the flex room uses the main-floor hall bathroom. 16 individual beds, so a group of 16 can each have their own bed. King beds cannot be split into singles.",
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
