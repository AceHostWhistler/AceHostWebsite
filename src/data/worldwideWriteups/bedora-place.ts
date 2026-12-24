import type { ListingWriteupContent } from "@/components/listingWriteup";

const bedoraPlaceWriteup: ListingWriteupContent = {
  intro: {
    paragraphs: [
      "Enjoy summer from some of the best views in Vancouver. This spacious West Vancouver home has incredible ocean views, multiple living areas, a large kitchen and dining space, indoor and outdoor fireplaces, and a dedicated games room with a pool table, arcade, and table games. A steam shower, Nespresso Vertuo machine, modern furnishings, ample parking, and a quiet upscale setting round out the stay.",
    ],
    highlights: [
      "Ocean views in West Vancouver",
      "Sleeps 10 across 5 bedrooms",
      "Games room with pool table and arcade",
      "Indoor and outdoor fireplaces",
      "Steam shower",
      "Nespresso Vertuo machine",
      "Garage parking plus extra parking",
    ],
  },
  bedrooms: {
    title: "The Space",
    summary: "Perfect for families or groups who want a private, comfortable stay close to trails, the ocean, and downtown Vancouver. The home sleeps 10 guests across 5 bedrooms and 6 beds, with 3.5 bathrooms.",
    floors: [
      {
        label: "Bedrooms",
        hideLabel: true,
        bedrooms: [
          { name: "Bedroom 1", details: "King bed" },
          { name: "Bedroom 2", details: "King bed" },
          { name: "Bedroom 3", details: "Double bed and single bed" },
          { name: "Bedroom 4", details: "King bed" },
          { name: "Bedroom 5", details: "Sofa bed" },
        ],
      },
    ],
    footnote:
      "There are three full bathrooms and a half bath. One bathroom includes a steam shower. The kitchen is fully equipped, with a Nespresso Vertuo machine, dishwasher, and a large dining area for group meals.",
  },
  residence: {
    title: "Games Room & Outdoor Living",
    paragraphs: [
      "A dedicated games room includes a pool table, arcade, and table games. Indoor and outdoor fireplaces, a fire pit, BBQ grill, outdoor dining, and private patios and decks make it easy to spend the evening outside with ocean views.",
      "Guests have private access to the home, living spaces, games room, patios, and decks throughout the stay. Laundry facilities, garage parking, and additional free parking are included. Self check-in uses a smart lock, with arrival and parking details sent before check-in.",
    ],
  },
  location: {
    title: "Location",
    paragraphs: [
      "West Vancouver, British Columbia. The home sits in a quiet, upscale neighbourhood with ocean views, close to trails, the water, and downtown Vancouver.",
      "Summer rates run $1,000 to $2,500 per night, depending on weekday vs weekend.",
    ],
  },
  other: {
    title: "Good to Know",
    notes: [
      "Portable air-conditioning units are available in the primary bedroom, one additional upstairs bedroom, and the main living room. The two lower-level bedrooms stay cooler in warmer weather.",
      "A Pack 'n Play is available in the upstairs loft. Please bring your own Pack 'n Play sheets.",
      "The kitchen has a Nespresso Vertuo machine. Please bring your own Vertuo pods.",
      "Check-in after 4:00 p.m. Checkout before 10:00 a.m. 10 guests maximum. No pets, no smoking, and no parties or events. Wifi, washer, dryer, TV, and a full kitchen.",
    ],
  },
};

export default bedoraPlaceWriteup;
