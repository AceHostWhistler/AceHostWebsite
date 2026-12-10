import type { ListingData } from "../types";

const base = "/photos/properties/Greyhawk 2 bedroom";

function greyhawkPhoto(seq: string, shot: string) {
  return `${base}/58.01 - Greyhawk - 302 - 3317 Ptarmigan pl, Whistler - ${seq} - 20261204 A7M4 04 ${shot}.jpg`;
}

export const GREYHAWK_COVER = greyhawkPhoto("02", "A1_05241");

export const GREYHAWK_PHOTOS = [
  GREYHAWK_COVER,
  greyhawkPhoto("01", "A1_05454-Edit"),
  greyhawkPhoto("03", "A1_05373"),
  greyhawkPhoto("04", "A1_05367"),
  greyhawkPhoto("05", "A1_05361"),
  greyhawkPhoto("06", "A1_05342"),
  greyhawkPhoto("07", "A1_05261"),
  greyhawkPhoto("08", "A1_05331"),
  greyhawkPhoto("09", "A1_05321"),
  greyhawkPhoto("10", "A1_05271"),
  greyhawkPhoto("11", "A1_05300"),
  greyhawkPhoto("12", "A1_05291"),
  greyhawkPhoto("13", "A1_05313"),
  greyhawkPhoto("14", "A1_05283"),
  greyhawkPhoto("15", "A1_05286"),
  greyhawkPhoto("16", "A1_05182"),
  greyhawkPhoto("17", "A1_05200"),
  greyhawkPhoto("18", "A1_05214"),
  greyhawkPhoto("19", "A1_05431"),
  greyhawkPhoto("20", "A1_05439"),
  greyhawkPhoto("21", "A1_05445"),
  greyhawkPhoto("22", "A1_05222"),
  greyhawkPhoto("23", "A1_05404"),
  greyhawkPhoto("24", "A1_05398"),
  greyhawkPhoto("25", "A1_05411"),
  greyhawkPhoto("26", "A1_05425"),
  greyhawkPhoto("27", "A1_05379"),
  greyhawkPhoto("28", "A1_05386"),
];

const listing: ListingData = {
  slug: "greyhawk-2-bedroom-whistler-village",
  galleryPreserveOrder: true,
  photos: GREYHAWK_PHOTOS,
  seo: {
    title: "Mountain Views | Whistler Village | Hot Tub - AceHost",
    description:
      "Soak in Greyhawk's shared hot tub with views of Whistler and Blackcomb, or warm up in the shared sauna after skiing. This 2-bedroom, 2-bathroom Blueberry Hill condo sleeps 8 with a king bed, 4 single bunk beds and a queen pullout sofa. Whistler Village is a short drive or a scenic 25 to 30 minute walk, and the bus stops just outside. A well-stocked kitchen, toiletries, seasonal AC and 1 parking spot are included.",
  },
  header: {
    title: "Mountain Views | Whistler Village | Hot Tub",
    guests: 8,
    bedrooms: 2,
    bathrooms: 2,
    beds: 6,
    priceRange: "$320-$1,170 per night",
    airbnbLink:
      "https://www.airbnb.ca/rooms/1829220321861568525?adults=1&s=67&unique_share_id=b16895db-b9c7-4ba1-8d9f-d0e0c861ce0b",
    contactLink: "/contact",
  },
  galleryTitle: "Greyhawk | Mountain Views | Whistler Village | Hot Tub",
  photoAltPrefix: "Greyhawk",
};

export default listing;
