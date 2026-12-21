import { listingMetas as listings } from "@/data/listings/listingMeta";
import { getPropertyAirbnbLink } from "@/data/propertyAirbnbLinks";

export interface MansionRentalProperty {
  name: string;
  listingHref: string;
  airbnbHref?: string;
  area: string;
  bedrooms: number;
  guests: number;
  standout: string;
  /** Photo paths for article (from listing gallery or dedicated cover) */
  images: { src: string; alt: string }[];
  headline?: boolean;
}

function listingPhotos(slug: string, indices: number[]): string[] {
  const photos = listings[slug]?.photos ?? [];
  return indices.map((i) => photos[i]).filter(Boolean);
}

function listingAirbnb(slug: string, catalogId?: string): string | undefined {
  const fromListing = listings[slug]?.header?.airbnbLink;
  if (fromListing) return fromListing;
  if (catalogId) return getPropertyAirbnbLink(catalogId);
  return undefined;
}

/** Large-home properties in article order for the mansion rentals blog */
export const MANSION_RENTAL_PROPERTIES: MansionRentalProperty[] = [
  {
    name: "Two Cedars",
    listingHref: "/listings/two-cedars-kadenwood",
    airbnbHref: listingAirbnb("two-cedars-kadenwood"),
    area: "Kadenwood",
    bedrooms: 7,
    guests: 17,
    standout: "10,000 sq ft, daily winter butler, theatre, gym, indoor and outdoor hot tubs",
    headline: true,
    images: [
      {
        src: listingPhotos("two-cedars-kadenwood", [0])[0],
        alt: "Two Cedars Whistler mansion rental in Kadenwood",
      },
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792796087/production/69c579abb700542380959599/l8uiwu6h6r8eogiobjam.jpg",
        alt: "Two Cedars home theatre and entertainment space",
      },
    ],
  },
  {
    name: "Chalet La Forja",
    listingHref: "/listings/chalet-la-forja-kadenwood",
    airbnbHref: listingAirbnb("chalet-la-forja-kadenwood"),
    area: "Kadenwood",
    bedrooms: 9,
    guests: 17,
    standout: "10,000+ sq ft, heated pool, hot tub, gym, daily winter butler and housekeeping every other day",
    headline: true,
    images: [
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790535475/production/69c579abb700542380959599/la8vtczwgdtidb0ukavx.jpg",
        alt: "Chalet La Forja luxury Whistler mansion with heated pool",
      },
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7edccb6251600131cbcd4/d1220a17-7f12-4f-JxGN6",
        alt: "Chalet La Forja main living room and mountain views",
      },
    ],
  },
  {
    name: "The Mountaintop | Kadenwood Ski In Ski Out | Views",
    listingHref: "/listings/luxury-ski-in-ski-out-7-bedroom-kadenwood",
    airbnbHref: listingAirbnb("luxury-ski-in-ski-out-7-bedroom-kadenwood"),
    area: "Kadenwood",
    bedrooms: 7,
    guests: 16,
    standout: "Panoramic views, ski access, hot tub, sauna and steam room",
    headline: true,
    images: [
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790728085/production/69c579abb700542380959599/egvokpumezccn3gehaok.jpg",
        alt: "The Mountaintop luxury ski-in ski-out rental in Whistler",
      },
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792002533/production/69c579abb700542380959599/braudmwvfl6ixskltar6.jpg",
        alt: "The Mountaintop hot tub and mountain views",
      },
    ],
  },
  {
    name: "Panoramic Estate | Kadenwood | Ski In Ski Out",
    listingHref: "/listings/panoramic-estate-kadenwood",
    airbnbHref: listingAirbnb("panoramic-estate-kadenwood"),
    area: "Kadenwood",
    bedrooms: 8,
    guests: 18,
    standout: "Elevator, hot tub, indoor sauna, media room and mountain views",
    headline: true,
    images: [
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee02b6251600131cc3cc/fd5cb387-6d76-47-m1S6P",
        alt: "Panoramic Estate luxury rental in Kadenwood Whistler",
      },
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee02b6251600131cc3cc/746b3563-35b5-48-cLVp2",
        alt: "Panoramic Estate open kitchen and living space with mountain views",
      },
    ],
  },
  {
    name: "TimberVue",
    listingHref: "/listings/timbervue-luxury-ski-in-ski-out-kadenwood",
    airbnbHref: listingAirbnb("timbervue-luxury-ski-in-ski-out-kadenwood"),
    area: "Kadenwood",
    bedrooms: 8,
    guests: 16,
    standout: "Private gondola access, hot tub, sauna, dining table for 14 and multiple lounges",
    headline: true,
    images: [
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790533902/production/69c579abb700542380959599/l6p5hmnhndqiltfl64jn.jpg",
        alt: "TimberVue eight-bedroom Whistler luxury chalet",
      },
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792693167/production/69c579abb700542380959599/bmcitmuif9vznqkx9krp.jpg",
        alt: "TimberVue dining room and main living area",
      },
    ],
  },
  {
    name: "Heron Views",
    listingHref: "/listings/heron-views-whistler-village",
    airbnbHref: listingAirbnb("heron-views-whistler-village"),
    area: "Blueberry Hill",
    bedrooms: 5,
    guests: 11,
    standout: "3,500 sq ft log chalet, 14-person hot tub, theatre and golf-course views",
    images: [
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1790556274/production/69c579abb700542380959599/m1bziawjt1pow4dpvnjw.jpg",
        alt: "Heron Views large log chalet rental in Whistler",
      },
    ],
  },
  {
    name: "Falcon",
    listingHref: "/listings/falcon-blueberry-drive",
    airbnbHref: listingAirbnb("falcon-blueberry-drive"),
    area: "Blueberry Hill",
    bedrooms: 7,
    guests: 15,
    standout: "Hot tub, barrel sauna, central air conditioning, fireplace and mountain views",
    images: [
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1794973249/production/69c579abb700542380959599/vm0jmnf0lmtr6fmokg2t.jpg",
        alt: "Falcon seven-bedroom Whistler chalet with hot tub and sauna",
      },
    ],
  },
  {
    name: "Luxury 4 Bedroom - Whistler Village - Blueberry",
    listingHref: "/listings/luxury-6-bedroom-whistler-village-blueberry",
    airbnbHref: listingAirbnb("luxury-6-bedroom-whistler-village-blueberry"),
    area: "Blueberry",
    bedrooms: 4,
    guests: 10,
    standout: "Five beds, ski storage and EV parking",
    images: [
      {
        src: "https://assets.guesty.com/f/A1SU01M8FTG7KNX6YX7J8DQB0NQJDN/v1",
        alt: "Luxury four-bedroom Whistler vacation rental in Blueberry",
      },
    ],
  },
  {
    name: "Luxe 5-BED Scandinave Retreat",
    listingHref: "/listings/luxe-5-bed-scandinave-retreat",
    airbnbHref: getPropertyAirbnbLink("luxe-5-bed-scandinave-retreat"),
    area: "Creekside",
    bedrooms: 3,
    guests: 8,
    standout: "Five beds, 400 m to the gondola, steam shower and lake views",
    images: [
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/listing_images_s3/production/property-photos/37fadf85563081c39a4172dd09e336866ad099d55892d1cd/69d7ee16e3e492001423db5d/3920cd7b-c928-47-NfCrz",
        alt: "Luxe five-bed Creekside Whistler ski rental",
      },
    ],
  },
  {
    name: "Pinnacle Ridge 23",
    listingHref: "/listings/pinnacle-ridge-23",
    airbnbHref: listingAirbnb("pinnacle-ridge-23"),
    area: "Blackcomb",
    bedrooms: 6,
    guests: 14,
    standout: "Slopeside on Blackcomb's main ski run, about a 2-minute walk from the door to ski, private hot tub, and both villages walking distance. Sleeps 14",
    images: [
      {
        src: "https://assets.guesty.com/image/upload/w_1600,q_auto/v1792197239/production/69c579abb700542380959599/zecifomcygkc4cfnxtcn.jpg",
        alt: "Pinnacle Ridge 23 ski-in ski-out townhome with gondola views",
      },
    ],
  },
];

export const MANSION_RENTAL_ITEM_LIST = MANSION_RENTAL_PROPERTIES.map((p, i) => ({
  position: i + 1,
  name: p.name,
  url: `https://www.acehost.ca${p.listingHref}`,
}));
