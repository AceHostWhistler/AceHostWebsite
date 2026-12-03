import type { ListingWriteupContent } from "@/components/listingWriteup";

const vancouverHouseWriteup: ListingWriteupContent = {
  intro: {
    paragraphs: [
      "Stylish tower suite with breathtaking city and mountain views. This bright 800 sq ft, 2-bedroom, 2-bathroom home sits in the centre of Yaletown, an easy walk from BC Place, Rogers Arena, the Seawall, restaurants, shopping, and SkyTrain.",
      "Enjoy a huge 200 sq ft patio, king and queen beds, a full kitchen, dedicated workspace, free parking, and access to the building's pool, hot tub, sauna, and gym.",
      "Yes, we have AC. Two portable air-conditioning units are available from May 1 through September 30, one in the primary bedroom and one in the living room.",
    ],
    highlights: [
      "800 sq ft Yaletown suite",
      "200 sq ft patio",
      "King and queen beds",
      "Free parking garage",
      "Shared pool, hot tub, sauna and gym",
    ],
  },
  bedrooms: {
    title: "Room Layout",
    floors: [
      {
        label: "Bedrooms",
        hideLabel: true,
        bedrooms: [
          { name: "Bedroom 1", details: "Primary bedroom with a king bed." },
          { name: "Bedroom 2", details: "Second bedroom with a queen bed." },
        ],
      },
    ],
  },
  stay: {
    title: "Amenities",
    includedTitle: "Included with your stay",
    included: [
      "Full kitchen",
      "Dedicated workspace",
      "Free parking garage",
      "200 sq ft patio",
      "Wifi and TV",
      "In-suite washer and dryer",
      "Portable air conditioning",
      "Shared pool",
      "Shared hot tub",
      "Shared sauna",
      "Shared gym",
      "Elevator",
    ],
    requestTitle: "House notes",
    request: [
      "Check-in after 4:00 p.m.",
      "Checkout before 10:00 a.m.",
      "Quiet hours from 11:00 p.m. to 6:00 a.m.",
      "No pets, no smoking, and no parties or events",
    ],
  },
  location: {
    title: "Location",
    paragraphs: [
      "In the centre of Yaletown, Vancouver. An easy walk to BC Place, Rogers Arena, the Seawall, restaurants, shopping, and SkyTrain.",
      "Check-in is straightforward: a buzzer code to enter the building, a front-door code for the unit, and two fobs left on the counter for your stay.",
      "The swimming pool, hot tub, sauna, and fitness centre are shared building amenities and follow building hours and rules. This is a fully licensed short-term rental.",
    ],
  },
};

export default vancouverHouseWriteup;
