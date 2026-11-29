import type { ListingWriteupContent } from "@/components/listingWriteup";
import {
  ACEHOST_INCLUDED_SKI,
  ACEHOST_REACH_OUT_NOTE,
  ACEHOST_SKI_PASS_NOTE,
  ACEHOST_VIP_CONCIERGE_NOTE,
  acehostStay,
} from "./shared";

const greyhawkWriteup: ListingWriteupContent = {
  intro: {
    paragraphs: [
      "Soak in Greyhawk's shared hot tub with views of Whistler and Blackcomb, or warm up in the shared sauna after skiing.",
      "This 2-bedroom, 2-bathroom Blueberry Hill condo sleeps 8 with a king bed, 4 single bunk beds and a queen pullout sofa. Whistler Village is a short drive or a scenic 25 to 30 minute walk, and the bus stops just outside. A well-stocked kitchen, toiletries, seasonal AC and 1 parking spot are included.",
    ],
    highlights: [
      "Sleeps 8 guests",
      "Shared mountain-view hot tub",
      "Shared sauna",
      "King primary with ensuite",
      "4 bunk beds in bedroom 2",
      "Queen pullout sofa",
      "1 parking spot included",
    ],
  },
  residence: {
    title: "The Residence",
    imageSide: "right",
    image: {
      photoIndex: 1,
      alt: "Greyhawk living room, dining area and kitchen",
    },
    paragraphs: [
      "Welcome to Greyhawk. Start your morning with breakfast at home before heading to the gondolas, then come back for one of the best parts of staying here: a long soak with a view of the mountains you've just skied. In summer, trade ski boots for bikes and spend the day exploring the Valley Trail and nearby Alta Lake.",
      "The living room gives everyone a place to put their feet up after a day outside, with an indoor fireplace, TV and a queen pullout sofa. Settle in with a hot chocolate while dinner is cooking, or make an easy breakfast together before the first lift. The kitchen is well stocked with cookware, dishes, utensils, a dishwasher, drip coffee maker and Nespresso. Toiletries are provided as well, and the condo has in-suite laundry.",
      "Step onto the private patio or balcony for garden views and a quiet place to sit. A BBQ grill is available, and the building has an elevator plus 1 parking spot in the garage.",
      "After your last run, head to Greyhawk's shared hot tub and look across the valley at Whistler and Blackcomb. On a clear afternoon, you can pick out the runs you skied that day. The building also has a shared sauna, perfect for warming up after a snowy day on the mountain.",
      "A portable AC unit in the living room keeps the entire condo cool, even on the hottest summer days. It's available from May 1 to November 1.",
    ],
  },
  location: {
    title: "Location",
    imageSide: "left",
    image: {
      photoIndex: 0,
      alt: "Greyhawk shared hot tub with Whistler and Blackcomb views",
    },
    paragraphs: [
      "Greyhawk sits on Ptarmigan Place in Blueberry Hill, a quiet residential neighbourhood overlooking Whistler Golf Club. You're close enough to walk into the Village for dinner, about 25 to 30 minutes along the Valley Trail, and just a short drive from the shops, restaurants and gondolas. We recommend having a car, particularly for ski days. There's also a bus stop just outside the complex at Blueberry Drive and Ptarmigan Place, handy when part of the group wants to stay in the Village a little longer.",
      "One of our favourite things about Blueberry Hill is having two very different outings close to home. Head toward the Village and the Valley Trail takes you along the edge of Whistler Golf Club. It's a lovely walk for a morning coffee or brunch, with plenty of shops to browse along the pedestrian Village Stroll once you arrive. Head toward Alta Lake and you can spend a whole afternoon by the water. For a quieter summer outing, pack a towel and follow the forest trail through Blueberry Park to one of its 3 public docks. Go for an early swim, bring a picnic, or simply sit with your feet in the lake. In winter, head into the Village for skiing and apres, then come home to the quieter hillside for the evening.",
    ],
  },
  bedrooms: {
    title: "Bedroom Layout",
    summary: "Up to 8 guests across 2 bedrooms and 6 beds.",
    floors: [
      {
        label: "Condo",
        hideLabel: true,
        bedrooms: [
          {
            name: "Bedroom 1",
            details:
              "King bed and private ensuite. Sleeps 2.",
          },
          {
            name: "Bedroom 2",
            details:
              "2 sets of single bunk beds. Each bunk has a single bed on top and a single bed below, giving this room 4 separate beds for 4 guests. The shared bathroom is directly across from the bedroom door and is also accessible from the living area.",
          },
          {
            name: "Living room",
            details:
              "Queen pullout sofa for 2 additional guests, bringing the condo's maximum occupancy to 8. Guests sleeping here can use the shared bathroom without going through either bedroom.",
          },
        ],
      },
    ],
  },
  stay: acehostStay({ included: [...ACEHOST_INCLUDED_SKI] }),
  other: {
    title: "Other details",
    guestAccess: [
      "You'll have the entire 2-bedroom condo to yourselves, plus 1 parking spot for your stay. The mountain-view hot tub and sauna are both shared with other Greyhawk guests and residents. We'll send your arrival and parking details before check-in.",
    ],
    notes: [
      ACEHOST_VIP_CONCIERGE_NOTE,
      ACEHOST_SKI_PASS_NOTE,
      "Greyhawk is in a quiet residential neighbourhood. Please be mindful of neighbours when using the shared hot tub and when returning home in the evening.",
      "Pets allowed. Assistance animals are always allowed.",
      "A portable AC unit in the living room is available from May 1 to November 1.",
      ACEHOST_REACH_OUT_NOTE,
    ],
    registration: [
      "Municipal registration number: 00016169",
      "Provincial registration number: PM673187811",
    ],
  },
};

export default greyhawkWriteup;
