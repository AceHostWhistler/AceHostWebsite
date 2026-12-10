import { BLUFFS_AIRBNB_LINK } from "../listings/bluffsAirbnbLink";
import { BLUFFS_UNIT_8_AIRBNB_LINK } from "../listings/bluffsUnit8AirbnbLink";
import { SCANDINAVE_COVER, SCANDINAVE_PHOTOS } from "../scandinavePhotos";
import { BEDORA_PLACE_COVER, BEDORA_PLACE_PHOTOS } from "../bedoraPlacePhotos";
import {
  PINNACLE_RIDGE_23_AIRBNB_LINK,
  PINNACLE_RIDGE_23_PHOTOS,
} from "../listings/pinnacleRidge23Photos";
import {
  WOODRUN_2_BED_AIRBNB_LINK,
  WOODRUN_2_BED_COVER,
  WOODRUN_2_BED_PHOTOS,
} from "../listings/woodrun2BedPhotos";
import {
  ALPINE_ESCAPE_AIRBNB_LINK,
  ALPINE_ESCAPE_COVER,
} from "../listings/meta/alpine-escape-ski-in-out-whistler-village";
import { NORTHLANDS_SYMPHONY_COVER } from "../listings/meta/northlands-walk-to-village-slopes-luxury-4-bed";
import {
  BLUEBERRY_306_COVER,
  BLUEBERRY_306_PHOTOS,
} from "../listings/meta/luxury-6-bedroom-whistler-village-blueberry";
import {
  GRANITE_COURT_COVER,
  GRANITE_COURT_PHOTOS,
} from "../listings/meta/rare-3-bedroom-whistler-village-walk-to-hill";
import {
  FALCON_COVER,
  FALCON_PHOTOS,
} from "../listings/meta/falcon-blueberry-drive";
import {
  GREYHAWK_COVER,
  GREYHAWK_PHOTOS,
} from "../listings/meta/greyhawk-2-bedroom-whistler-village";
import {
  SNOWBERRY_COVER,
  SNOWBERRY_PHOTOS,
} from "../listings/meta/snowberry-ski-in-blackcomb-benchlands";

export interface PropertyFeature {
  id: string;
  name: string;
  images: string[];
  guests: number | string;
  bedrooms: number | null;
  bathrooms: number | null;
  description: string;
  features: string[];
  location: string;
  sqm?: number;
  highlights?: string[];
  priceRange?: string;
  winterPrice?: string;
  holidayPrice?: string;
  isPetFriendly?: boolean;
  isSkiInSkiOut?: boolean;
  link?: string;
  country?: string;
  airbnbLink?: string;
  contactLink?: string;
  beds?: number | null;
}

export interface PropertyCategory {
  id: string;
  title: string;
  description?: string;
  properties: PropertyFeature[];
}

export const TOWNHOME_IDS = new Set([
  "ravens-nest",
  "snow-pine",
  "rare-3-bedroom-whistler-village",
  "luxe-5-bed-scandinave-retreat",
  "northlands-walk-to-village-slopes-luxury-4-bed",
  "pinnacle-ridge-23",
  "alpine-escape-ski-in-out-whistler-village",
  "snowberry-ski-in-blackcomb-benchlands",
]);

export const CONDO_IDS = new Set([
  "whispering-pines",
  "marquise-2-bed",
  "ski-in-ski-out-walk-to-lifts-2-bed",
  "whistler-village-views-luxury-2-5-bedroom",
  "luxury-3-bed-stunning-views",
  "valhalla-unit-33-village",
  "bluffs-unit-4",
  "bluffs-unit-8",
  "cozy-lakefront-whistler-condo",
  "cascade-lodge-615",
  "cascade-lodge-514",
  "eagle-lodge-main-village-condo",
  "greyhawk-2-bedroom-whistler-village",
  "whistler-village-penthouse",
  "whistler-village-penthouse-3-bdr",
  "blackcomb-greens",
  "woodrun-2-bed",
]);

export const HOME_IDS = new Set([
  "two-cedars",
  "chalet-la-forja",
  "timbervue-luxury-ski-in-ski-out-kadenwood",
  "luxury-ski-in-ski-out-7-bedroom-kadenwood",
  "panoramic-estate",
  "slopeside-villa",
  "heron-views-whistler",
  "falcon-blueberry-drive",
  "luxury-6-bedroom-blueberry",
  "golf-course-views",
  "wedge-mountain-lodge-spa",
  "squamish-retreat",
  "hood-river-luxury-home",
  "bedora-place",
  "mykonos-crystal-villa",
  "villa-oineas-greece-mykonos",
  "helios-estate-mykonos",
  "villa-rosabella-mykonos",
  "punta-mita---casa-juntos",
]);

const BEDORA_PLACE: PropertyFeature = {
  id: "bedora-place",
  name: "Bedora Place | West Vancouver",
  images: [
    BEDORA_PLACE_COVER,
    BEDORA_PLACE_PHOTOS[1] ?? BEDORA_PLACE_COVER,
    BEDORA_PLACE_PHOTOS[3] ?? BEDORA_PLACE_COVER,
  ],
  guests: 10,
  bedrooms: 5,
  beds: 6,
  bathrooms: 3.5,
  priceRange: "$1,000-$2,500 per night | Weekday vs weekend in summer",
  location: "West Vancouver, British Columbia",
  description:
    "Ocean-view luxury retreat in West Vancouver. Spacious home with incredible ocean views, multiple living areas, a large kitchen and dining space, indoor and outdoor fireplaces, and a dedicated games room with a pool table, arcade, and table games. Steam shower, Nespresso, modern furnishings, ample parking, and a quiet upscale setting close to trails, the ocean, and downtown Vancouver.",
  features: [
    "Ocean Views",
    "Games Room with Pool Table",
    "Indoor & Outdoor Fireplaces",
    "Steam Shower",
    "Nespresso",
    "Garage Parking",
    "BBQ Grill",
    "Large Kitchen & Dining",
    "Multiple Living Areas",
    "Self Check-in",
  ],
  highlights: [
    "West Vancouver Ocean Views",
    "Dedicated Games Room",
    "Quiet Upscale Setting",
    "Close to Downtown Vancouver",
  ],
  link: "/worldwide-listings/bedora-place",
  airbnbLink:
    "https://www.airbnb.ca/rooms/1682274339649339817?guests=1&adults=1&s=67&unique_share_id=65cb0895-1c19-4e3d-9a6b-57836a5fbac4",
  isSkiInSkiOut: false,
  isPetFriendly: false,
  country: "canada",
};

const COTSWOLDS_UK: PropertyFeature = {
  id: "cotswolds-uk-soho-farm-house",
  name: "Luxury Retreat Near Soho Farmhouse | Pool & Tennis · Brandy's Farmhouse",
  images: [
    "/photos/properties/Cotswolds UK - Soho Farm House/224A8292.jpg",
    "/photos/properties/Cotswolds UK - Soho Farm House/DJI_20260720185020_0008_D.jpg",
    "/photos/properties/Cotswolds UK - Soho Farm House/Cotswolds Cover Pool 2.jpeg",
    "/photos/properties/Cotswolds UK - Soho Farm House/224A8465.jpg",
    "/photos/properties/Cotswolds UK - Soho Farm House/Hot tub shot no AC cotswolds.png",
  ],
  guests: 15,
  bedrooms: 8,
  beds: 8,
  bathrooms: 5,
  priceRange:
    "2-3 night minimum. £1,200-£3,100 per night | Dependent on season, day of week, holidays, etc.",
  location: "Sandford Saint Martin, Cotswolds, United Kingdom",
  description:
    "Brandy's Farmhouse is a private stone estate in the Cotswolds, just 4 minutes by car from Soho Farmhouse. Swim in the heated outdoor pool, play tennis on your private court, or unwind in the hot tub, sauna and cold plunge. Cook together in the deVOL kitchen or settle in by the fire. The estate sleeps up to 15 across 8 bedrooms, with 5 bathrooms. 6 bedrooms are in the main house and two are in a separate suite located between the main house and the tennis courts.",
  features: [
    "Private Tennis Court",
    "Infrared Sauna",
    "Hot Tub & Cold Plunge",
    "Designer Kitchen with AGA Oven",
    "Two Cozy Living Rooms",
    "Electric Car Charger",
    "Air Conditioning",
    "Outdoor BBQ & Dining",
    "Firepit",
    "Pets Welcome (max 2 dogs)",
  ],
  highlights: [
    "4 minutes from Soho Farmhouse",
    "320m² Luxury Living Space",
    "Main House + Separate Suite",
    "2-Acre Private Grounds",
  ],
  link: "/worldwide-listings/cotswolds-uk-soho-farm-house",
  airbnbLink:
    "https://www.airbnb.ca/rooms/1414129878809697902?guests=1&adults=1&s=67&unique_share_id=ba3bff7b-bc57-416c-bcd6-96b0943cfe51",
  isSkiInSkiOut: false,
  isPetFriendly: true,
  country: "uk",
};

export function isWhistlerAreaLocation(location: string): boolean {
  const loc = location.toLowerCase();
  return (
    loc === "whistler" ||
    loc.includes("whistler") ||
    loc.includes("pemberton") ||
    loc.includes("squamish")
  );
}

/** All unique properties across categories (first occurrence wins). */
export function getAllCatalogProperties(): PropertyFeature[] {
  const byId = new Map<string, PropertyFeature>();
  for (const category of propertyCategories) {
    for (const property of category.properties) {
      if (!byId.has(property.id)) {
        byId.set(property.id, property);
      }
    }
  }
  return Array.from(byId.values());
}

export function getPropertyType(
  property: Pick<PropertyFeature, "id" | "name">
): "home" | "townhome" | "condo" {
  const id = property.id;
  const name = property.name.toLowerCase();

  if (TOWNHOME_IDS.has(id)) return "townhome";
  if (CONDO_IDS.has(id)) return "condo";
  if (HOME_IDS.has(id)) return "home";
  if (name.includes("townhome")) return "townhome";
  if (name.includes("condo") || name.includes("penthouse")) return "condo";
  if (
    name.includes("chalet") ||
    name.includes("estate") ||
    name.includes("villa") ||
    name.includes("house") ||
    name.includes("home")
  ) {
    return "home";
  }
  return "home";
}

export const propertyCategories: PropertyCategory[] = [
      {
        id: "whistler",
        title: "Whistler Properties",
        description:
          "Discover our luxury chalets and condos in Whistler, perfect for an unforgettable mountain getaway with world-class ski in ski out access, prime locations near Whistler Village & Creekside, and fully stocked amenities.",
        properties: [
          {
            id: "two-cedars",
            name: "Two Cedars - Ski in-Ski out, Kadenwood Estate",
            images: [
              "/photos/properties/Two Cedars New/Two Cedars Cover photo snow.png",
              "/photos/properties/Two Cedars New/OSA_AncientCW1002 Panorama.jpg",
              "/photos/properties/Two Cedars New/24-2934 Ancient Cedars-24.jpg",
            ],
            guests: 17,
            bedrooms: 7,
            beds: 12,
            bathrooms: 8.5,
            location: "Kadenwood, Whistler",
            description:
              "A 10,000-square-foot OpenSpace-designed Kadenwood estate with ski-in/ski-out access, seven ensuite bedrooms, private gondola access, and daily winter butler service.",
            features: [
              "Ski-in/Ski-out Access",
              "Private Kadenwood Gondola",
              "Indoor & Outdoor Hot Tubs",
              "Infrared Sauna",
              "Private Gym",
              "Home Theatre",
              "Central Air Conditioning",
              "Panoramic Views",
              "Gourmet Kitchen",
              "Multiple Fireplaces",
            ],
            highlights: [
              "Exclusive Kadenwood Location",
              "Panoramic Mountain Views",
              "Private Hot Tub",
              "Ski-in/Ski-out Access",
            ],
            priceRange: "$6,500-$9,500+ per night",
            winterPrice: "$8,500-$10,000+ Nightly | Winter",
            holidayPrice: "$17,500-$21,000+ Nightly | Christmas & NY",
            isPetFriendly: true,
            isSkiInSkiOut: true,
          },

          {
            id: "chalet-la-forja",
            name: "Chalet La Forja - Ski in Ski out Kadenwood Estate",
            images: [
              "/photos/properties/Chalet La Forja/New cover forja snow.png",
              "/photos/properties/Chalet La Forja/02-2950 Heritage Peaks Trail-02.jpg",
              "/photos/properties/Chalet La Forja/03-2950 Heritage Peaks Trail-03.jpg",
              "/photos/properties/Chalet La Forja/04-2950 Heritage Peaks Trail-04.jpg",
              "/photos/properties/Chalet La Forja/05-2950 Heritage Peaks Trail-05 2.jpg",
              "/photos/properties/Chalet La Forja/0621e54e-ffe1-4cbd-8f47-e91bb5f1b979.avif",
              "/photos/properties/Chalet La Forja/07-2950 Heritage Peaks Trail-07.jpg",
              "/photos/properties/Chalet La Forja/08-2950 Heritage Peaks Trail-08.jpg",
              "/photos/properties/Chalet La Forja/09-2950 Heritage Peaks Trail-09 2.jpg",
              "/photos/properties/Chalet La Forja/0aea2bd5-2274-443e-b83a-5ce67895d20c.avif",
              "/photos/properties/Chalet La Forja/10-2950 Heritage Peaks Trail-10 2.jpg",
              "/photos/properties/Chalet La Forja/11-2950 Heritage Peaks Trail-11.jpg",
              "/photos/properties/Chalet La Forja/12-2950 Heritage Peaks Trail-12.jpg",
              "/photos/properties/Chalet La Forja/13-2950 Heritage Peaks Trail-13 2.jpg",
              "/photos/properties/Chalet La Forja/14-2950 Heritage Peaks Trail-14.jpg",
              "/photos/properties/Chalet La Forja/15-2950 Heritage Peaks Trail-15.jpg",
              "/photos/properties/Chalet La Forja/16-2950 Heritage Peaks Trail-16.jpg",
              "/photos/properties/Chalet La Forja/16141e0d-ce0f-4774-9b4b-d23d3dc3b495 (1).avif",
              "/photos/properties/Chalet La Forja/16fdf857-2677-4a35-aa2e-4c33e447de2b (1).avif",
              "/photos/properties/Chalet La Forja/17-2950 Heritage Peaks Trail-17.jpg",
              "/photos/properties/Chalet La Forja/19-2950 Heritage Peaks Trail-19.jpg",
              "/photos/properties/Chalet La Forja/20-2950 Heritage Peaks Trail-20 2.jpg",
              "/photos/properties/Chalet La Forja/22-2950 Heritage Peaks Trail-22.jpg",
              "/photos/properties/Chalet La Forja/24-2950 Heritage Peaks Trail-24.jpg",
              "/photos/properties/Chalet La Forja/25-2950 Heritage Peaks Trail-25.jpg",
              "/photos/properties/Chalet La Forja/26-2950 Heritage Peaks Trail-26 2.jpg",
              "/photos/properties/Chalet La Forja/27-2950 Heritage Peaks Trail-27.jpg",
              "/photos/properties/Chalet La Forja/28-2950 Heritage Peaks Trail-28.jpg",
              "/photos/properties/Chalet La Forja/29-2950 Heritage Peaks Trail-29.jpg",
              "/photos/properties/Chalet La Forja/2950 Heritage Peaks Trail 4 Large 2.png",
              "/photos/properties/Chalet La Forja/2950HeritagePeaks3Feb01.jpg",
              "/photos/properties/Chalet La Forja/2950HeritagePeaks3Feb22 2.jpg",
              "/photos/properties/Chalet La Forja/2950HeritagePeaks3Feb29 2.jpg",
              "/photos/properties/Chalet La Forja/2950HeritagePeaks3Feb30 2.jpg",
              "/photos/properties/Chalet La Forja/2950HeritagePeaks3Feb32 2.jpg",
              "/photos/properties/Chalet La Forja/2950HeritagePeaks3Feb33.jpg",
              "/photos/properties/Chalet La Forja/30-2950 Heritage Peaks Trail-30.jpg",
              "/photos/properties/Chalet La Forja/31-2950 Heritage Peaks Trail-31.jpg",
              "/photos/properties/Chalet La Forja/32-2950 Heritage Peaks Trail-32.jpg",
              "/photos/properties/Chalet La Forja/33-2950 Heritage Peaks Trail-33.jpg",
              "/photos/properties/Chalet La Forja/34-2950 Heritage Peaks Trail-34.jpg",
              "/photos/properties/Chalet La Forja/37bed73a-eb93-4b58-9dc8-513fbc37dc2c (1).avif",
              "/photos/properties/Chalet La Forja/3d791578-d5f1-4fae-847e-bd04bce10cb9.avif",
              "/photos/properties/Chalet La Forja/41934c58-f4a2-4f62-bcb6-f56437471ec7.avif",
              "/photos/properties/Chalet La Forja/82d66f63-7b68-438e-bbc8-b6618426841a.avif",
              "/photos/properties/Chalet La Forja/b30fb971-069a-4bb1-9848-da69fc17037f (1).avif",
              "/photos/properties/Chalet La Forja/bad9aa86-7dc0-4b6c-8b42-a57435a9ad7c.avif",
              "/photos/properties/Chalet La Forja/cad64758-b957-4682-b3f5-c11cdafff714.avif",
              "/photos/properties/Chalet La Forja/d1220a17-7f12-4f06-b6d3-eea69456555f (1).avif",
              "/photos/properties/Chalet La Forja/d34b41bd-4855-4193-abd9-08339c92686d (1).avif",
              "/photos/properties/Chalet La Forja/ffbeb9b6-b1bf-455f-b12b-4c563db6d143.avif",
              "/photos/properties/Chalet La Forja/Forja-3 copy.jpg",
              "/photos/properties/Chalet La Forja/hero00002.jpg",
              "/photos/properties/Chalet La Forja/IMG_1414 2.JPG",
              "/photos/properties/Chalet La Forja/Floor plan top floor updated with Queen bed Forja.jpeg",
              "/photos/properties/Chalet La Forja/La Forja 01.jpg",
              "/photos/properties/Chalet La Forja/La Forja 02.jpg",
  ],
            guests: 16,
            bedrooms: 9,
            beds: 16,
            bathrooms: 8,
            location: "Kadenwood, Whistler",
            description:
              "A 10,000-plus-square-foot Kadenwood estate with 9 bedrooms, ski-in/ski-out access, a heated pool, hot tub, sauna, gym, private gondola access, and winter butler service.",
            features: [
              "Private Hot Tub",
              "Heated Outdoor Pool",
              "Sauna & Steam Shower",
              "Private Gym",
              "Private Kadenwood Gondola",
              "Winter Butler Service",
              "Housekeeping Every Other Day",
              "Sonos Sound System",
              "Gourmet Kitchen",
              "Dining Table Seats 14",
              "Ski-In/Ski-Out Access",
              "Mountain Views",
            ],
            highlights: [
              "Exclusive Kadenwood Location",
              "Ski-In/Ski-Out Access",
              "Hot Tub with Mountain Views",
              "Luxury Design",
            ],
            priceRange: "$7,000-11,000+ per night",
            winterPrice: "$8500-$11,000+ Nightly | Winter",
            holidayPrice: "$16,000-$21,000+ Nightly | Christmas & NY",
            isPetFriendly: true,
            isSkiInSkiOut: true,
          },

          {
            id: "luxury-ski-in-ski-out-7-bedroom-kadenwood",
            name: "The Mountaintop | Kadenwood Ski In Ski Out | Views",
            images: [
              "/photos/properties/2919 Heritage/Mountaintop.png",
              "/photos/properties/2919 Heritage/Mountaintop Snow cover.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 2.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 3.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 4.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 5.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 6.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 7.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 8.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 9.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 10.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 11.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 12.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 13.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 14.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 15.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 16.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 17.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow18.png",
              "/photos/properties/2919 Heritage/Mountaintop living snow 19.png",
              "/photos/properties/2919 Heritage/airbnb-144faa10-d097-4d37-b9c9-e216acffc6b6.jpg",
              "/photos/properties/2919 Heritage/airbnb-393adc7b-4c26-46ef-80dc-bf69f2d54c48.jpg",
              "/photos/properties/2919 Heritage/airbnb-a635bb56-e059-4b52-86ab-f777397cf1d7.jpg",
              "/photos/properties/2919 Heritage/airbnb-114c10b0-83c8-4057-a9fe-f7e562af34db.jpg",
              "/photos/properties/2919 Heritage/airbnb-83007cc5-5da7-472d-a89c-843443a9f4fd.jpg",
              "/photos/properties/2919 Heritage/airbnb-ff166a2a-1028-4b97-a39c-30b8965b8139.jpg",
              "/photos/properties/2919 Heritage/airbnb-2b32084b-e7ff-4186-8f14-91b53a09b1d2.jpg",
              "/photos/properties/2919 Heritage/airbnb-eda6a1f9-e8d3-4fdc-b7b2-c19f29ccbfb1.jpg",
              "/photos/properties/2919 Heritage/airbnb-90bd5979-216c-4b8f-8497-a2c8b6f9295a.jpg",
              "/photos/properties/2919 Heritage/airbnb-af9573a6-45ef-4bf8-9646-508b5e230667.jpg",
              "/photos/properties/2919 Heritage/airbnb-780ed4bf-5739-40cf-9e6d-91e6e5e2900c.jpg",
              "/photos/properties/2919 Heritage/airbnb-90edd0db-4ae1-4405-a8ec-dac0572b1502.jpg",
              "/photos/properties/2919 Heritage/airbnb-405ebfd4-066f-456a-b439-f0a1d308c9e8.jpg",
              "/photos/properties/2919 Heritage/airbnb-600dfe25-b8d9-4fda-860c-109a54070b42.jpg",
              "/photos/properties/2919 Heritage/airbnb-ae9a6873-4a8f-4a01-8fd5-3cf688144e96.jpg",
              "/photos/properties/2919 Heritage/airbnb-e6081dd4-9872-4907-8b24-d8ae81f591b3.jpg",
              "/photos/properties/2919 Heritage/airbnb-42cbbaf1-2932-4951-9e05-1e5cccf904a3.jpg",
              "/photos/properties/2919 Heritage/airbnb-fcb1dbe2-9ed4-4a81-9ac9-b8725f3f66bf.jpg",
              "/photos/properties/2919 Heritage/airbnb-0034eb7a-d189-4298-bc7c-13a6173cc26f.jpg",
              "/photos/properties/2919 Heritage/airbnb-61e589a5-76ba-4321-a879-acc21b735339.jpg",
              "/photos/properties/2919 Heritage/airbnb-93569337-9da8-4096-b169-34425e2ee63d.jpg",
              "/photos/properties/2919 Heritage/airbnb-237d7236-a73d-4135-840f-c0fd837787e0.jpg",
              "/photos/properties/2919 Heritage/airbnb-c1fb0b0d-1e9a-44ea-86d1-9b8e6d667e86.jpg",
              "/photos/properties/2919 Heritage/airbnb-55973a6e-aaaa-44f7-aba3-32b4dd1c951f.jpg",
              "/photos/properties/2919 Heritage/airbnb-fa5db29b-864e-48ce-a23f-708f0bfe24fe.jpg",
              "/photos/properties/2919 Heritage/airbnb-f82a8401-fe7c-4578-a3dc-a6c19b89d53b.jpg",
              "/photos/properties/2919 Heritage/airbnb-03ba6acc-bd91-41fb-82b8-2cb134d28c40.jpg",
              "/photos/properties/2919 Heritage/airbnb-d6caddd8-78ab-4031-8d8f-89803825ee74.jpg",
              "/photos/properties/2919 Heritage/airbnb-fe15040c-473a-46d1-9444-92f641221290.jpg",
              "/photos/properties/2919 Heritage/airbnb-4c0857c4-60a2-4393-a4d3-b7c15b0b005c.jpg",
              "/photos/properties/2919 Heritage/airbnb-fa3f4c3d-cf7e-45c4-b854-a64f668c65e5.jpg",
              "/photos/properties/2919 Heritage/airbnb-9a2f392b-5ad0-4e52-ac59-4f984cbf87c8.jpg",
              "/photos/properties/2919 Heritage/airbnb-8f29a013-a67c-4556-803f-cc8cb6c8d1c4.jpg",
              "/photos/properties/2919 Heritage/airbnb-cc58feb7-2d5f-47ae-8a70-4d6991270055.jpg",
              "/photos/properties/2919 Heritage/airbnb-21eca3e9-b09e-45a5-90a2-f2b4bd0f9e2c.jpg",
              "/photos/properties/2919 Heritage/airbnb-4aabafd4-f9ba-4994-9732-89d193270cc8.jpg",
              "/photos/properties/2919 Heritage/airbnb-5beee7e2-e91e-4cc1-9c96-dc69e88f8d97.jpg",
              "/photos/properties/2919 Heritage/airbnb-0361185d-ba0d-4356-8b7c-cecac931486f.jpg",
              "/photos/properties/2919 Heritage/airbnb-b64988f3-607f-4898-9e45-2009493824d4.jpg",
              "/photos/properties/2919 Heritage/airbnb-085eeaba-a446-4b85-9283-00c65a2fa08d.jpg",
              "/photos/properties/2919 Heritage/airbnb-2a94d7be-582a-493b-8fc9-ffe9d0da40cf.jpg",
              "/photos/properties/2919 Heritage/airbnb-a4908565-157e-4f81-a787-3f7b9cb2ef40.jpg",
              "/photos/properties/2919 Heritage/airbnb-d510f2ec-6d95-46ec-98a5-34062149c465.jpg",
              "/photos/properties/2919 Heritage/airbnb-241e2308-ac0c-4e25-a1fe-468c1445bf4b.jpg",
              "/photos/properties/2919 Heritage/airbnb-187b08fd-11d7-474c-8f1f-26bd5d400114.jpg",
              "/photos/properties/2919 Heritage/airbnb-890fa97f-3d25-471b-8a93-766e4e8edeed.jpg",
              "/photos/properties/2919 Heritage/airbnb-7b790543-4366-481e-94dc-65ce4d6594a0.jpg",
              "/photos/properties/2919 Heritage/airbnb-f6316d3a-5427-47b0-aa4f-a3462da078b8.jpg",
              "/photos/properties/2919 Heritage/airbnb-b88accd0-d8ac-49cb-9704-b5d3e4f0797d.jpg",
              "/photos/properties/2919 Heritage/airbnb-15517e99-8dd5-4b48-9e93-0f37ed25904f.jpg",
              "/photos/properties/2919 Heritage/airbnb-ff3577b4-6898-4e25-939f-ea6e243a1955.jpg",
              "/photos/properties/2919 Heritage/airbnb-eacbc615-2651-42ec-b91c-fb18745d9d7e.jpg",
              "/photos/properties/2919 Heritage/airbnb-f36d6f7a-7ade-4fcc-aa4e-c68f6c532daa.jpg",
              "/photos/properties/2919 Heritage/airbnb-cea1c48f-3fb2-4de9-8b9d-fcfd762aaaff.jpg",
              "/photos/properties/2919 Heritage/airbnb-6f5ca6b7-1d60-470f-9058-1dd9fff1df68.jpg",
              "/photos/properties/2919 Heritage/airbnb-df539057-f111-4988-bc71-f3c2203f93cf.jpg",
              "/photos/properties/2919 Heritage/airbnb-15774fea-88df-4551-b563-a171311011da.jpg",
              "/photos/properties/2919 Heritage/airbnb-aca340ef-490b-4df8-909e-646e03061625.jpg",
              "/photos/properties/2919 Heritage/airbnb-8d196b3e-bf6e-4933-ba7c-8aade6356249.jpg",
              "/photos/properties/2919 Heritage/airbnb-16dd34a9-4f94-477d-963c-824c7ec2b3fb.jpg",
              "/photos/properties/2919 Heritage/airbnb-746bd2bb-abdf-4b3c-a774-f4e2c99acf75.jpg",
              "/photos/properties/2919 Heritage/airbnb-85a31500-1f24-486c-89c8-39c81d6e57cf.jpg",
              "/photos/properties/2919 Heritage/airbnb-97b203c8-658b-43e3-9ec2-a06cc1cc3268.jpg",
            ],
            guests: 16,
            bedrooms: 7,
            beds: 8,
            bathrooms: 6.5,
            location: "Kadenwood, Whistler",
            description:
              "Set high above Creekside in exclusive Kadenwood, The Mountaintop is a 7,500 sq. ft. ski-in/ski-out estate designed for groups of 16 or more. The home offers panoramic mountain views, seven bedrooms, a chef's kitchen and exceptional entertaining spaces. After skiing, relax in the private hot tub, extra-large outdoor sauna or steam room, then gather around the fire pits, wet bar, ping-pong table or two 90-inch TVs. Private Kadenwood Gondola access makes reaching Creekside effortless.",
            features: [
              "Renovated Chef's Kitchen",
              "Hot Tub",
              "XL Wood Barrel Sauna",
              "Fire Pits",
              "Ping Pong Table",
              "Wet Bar",
              "Steam Room",
              "Private Gym",
              "Air Conditioning",
              "Private Kadenwood Gondola",
            ],
            highlights: [
              "Exclusive Kadenwood Location",
              "7500 Square Feet",
              "Ski-in/Ski-out Access",
              "Premium Appliances",
            ],
            priceRange: "$6,500-$9,000+ per night",
            winterPrice: "$8,000-$10,000+ Nightly | Winter",
            holidayPrice: "$14,900-$19,000 Nightly | Christmas & NY",
            isSkiInSkiOut: true,
            isPetFriendly: false,
          },

          {
            id: "panoramic-estate",
            name: "Panoramic Estate | Kadenwood | Ski In Ski Out",
            images: [
              "/photos/properties/Panoramic Estate/Panoramic Estate.jpg",
              "/photos/properties/Panoramic Estate/Panoramic Estate.jpg",
              "/photos/properties/Panoramic Estate/Panoramic Estate.jpg",
            ],
            guests: 17,
            bedrooms: 8,
            beds: 11,
            bathrooms: 7,
            location: "Kadenwood, Whistler",
            description:
              "Welcome to Panoramic Estate in Kadenwood, a true Whistler-style luxury log chalet with soaring timber ceilings, warm wood finishes, stone fireplaces and incredible mountain views. This expansive 8-bedroom ski-in/ski-out home is perfect for families and groups, with multiple living spaces, large outdoor decks, a private elevator, hot tub, sauna and media room, all surrounded by the peaceful mountain setting of exclusive Kadenwood.",
            features: [
              "Panoramic Mountain Views",
              "Private Hot Tub",
              "Private Sauna",
              "Media Room",
              "Private Gym",
              "Central AC from May 2027",
              "Ping Pong & Sound System",
              "Gourmet Kitchen",
              "Ski-in/Ski-out Access",
              "Elevator",
              "Parking for 6-10 Vehicles",
            ],
            highlights: [
              "Exclusive Kadenwood Location",
              "Panoramic Views",
              "Ski-in/Ski-out Access",
              "Ultimate Luxury Experience",
            ],
            priceRange: "$5,800-$9,000+ per night",
            winterPrice: "$8,500-$10,000+ | Winter",
            holidayPrice: "$16,000+ Nightly | Christmas & NY",
            isSkiInSkiOut: true,
            isPetFriendly: true,
          },

          {
            id: "slopeside-villa",
            name: "Slope Side Chalet | Ski-In/Out | Hot Tub | Views",
            images: [
              "/photos/properties/Slopeside Kadenwood/01-2945 Slope Side 01.jpg",
              "/photos/properties/Slopeside Kadenwood/03-2945 Kadenwood Dr 03.jpg",
              "/photos/properties/Slopeside Kadenwood/10-2945 Kadenwood Dr 10.jpg",
            ],
            guests: 16,
            bedrooms: 7,
            beds: 12,
            bathrooms: 7.5,
            location: "Kadenwood, Whistler",
            description:
              "Welcome to Slope Side Chalet in Kadenwood, a true Whistler luxury log chalet with exceptional ski-in/ski-out access directly beside the patio and ski room. Inside, soaring timber ceilings, warm wood finishes, heated stone floors, a grand fireplace and expansive windows create the classic alpine atmosphere. After a day on the mountain, unwind in the private outdoor hot tub, steam shower or home gym, with everything designed for an effortless and memorable Whistler stay with family and friends.",
            features: [
              "Ski-in/Ski-out Access",
              "Private Hot Tub",
              "Private Kadenwood Gondola",
              "Central Air Conditioning",
              "Home Gym",
              "Steam Shower",
              "Sonos Sound System",
              "Mountain Views",
              "Gourmet Kitchen",
              "Multiple Fireplaces",
              "Large Deck",
              "Media Room",
              "Heated Floors",
            ],
            highlights: [
              "Exclusive Kadenwood Location",
              "Private Hot Tub",
              "Ski-in/Ski-out Access",
              "Mountain Views",
            ],
            priceRange: "$2,600-$6,000 per night",
            winterPrice: "$4,500-$6,500+ Nightly | Winter",
            holidayPrice: "$10,000+ Nightly | Christmas & NY",
            isSkiInSkiOut: true,
            isPetFriendly: true,
          },

          {
            id: "timbervue-luxury-ski-in-ski-out-kadenwood",
            name: "TimberVue - Luxury Ski in Ski out - Kadenwood",
            images: [
              "/photos/properties/Timber Haven John Harris/Drone Timber cover snow 2.png",
              "/photos/properties/Timber Haven John Harris/Living timber snow 13.jpg",
              "/photos/properties/Timber Haven John Harris/Gemini_Generated_Image_eogb18eogb18eogb.jpeg",
            ],
            guests: 16,
            bedrooms: 8,
            beds: 11,
            bathrooms: 6.5,
            location: "Kadenwood, Whistler",
            description:
              "Wake up to sweeping mountain views at TimberVue, your private 8-bedroom Kadenwood estate. Enjoy ski-in/ski-out access, a private hot tub, access to Kadenwood's private gondola, and beautifully furnished spaces for gathering or unwinding. Multiple lounges, ping pong, outdoor dining, and a generous three-level layout make it an exceptional Whistler escape for families and friends, with room to come together and space to make the stay your own. A beautiful, brand-new custom wood dining table is the centerpiece of the room. It comfortably seats up to 14 guests in individual dining chairs, so everyone can sit together for a slow breakfast or a long dinner. There's also extra seating at the bar top.",
            features: [
              "Ski-in/Ski-out Access",
              "Private Residents-Only Gondola",
              "Private Hot Tub",
              "Private Sauna",
              "Dining Table Seats 14",
              "Central Air Conditioning",
              "Gas Fireplace",
              "Fire Pit",
              "Ping Pong Table",
              "Outdoor Dining",
              "Multiple Lounge Spaces",
              "Home Office Space",
              "Curated Artwork",
            ],
            highlights: [
              "Main-Floor Primary Suite",
              "Dining table seats 14",
              "Step-Free Mid-Level Access",
              "Ideal for Large Families & Groups",
              "Mountain Views",
              "Exclusive Kadenwood Location",
            ],
            priceRange: "$4000-$9,000+ per night",
            winterPrice: "$6500-$9000+ Nightly | Winter",
            holidayPrice: "$12,000-$16,500 Nightly | Christmas & NY",
            link: "/listings/timbervue-luxury-ski-in-ski-out-kadenwood",
            isSkiInSkiOut: true,
            isPetFriendly: false,
          },

          {
            id: "heron-views-whistler",
            name: "Heron Views | Whistler Village | Stunning Views",
            images: [
              "/photos/properties/3445-Heron-Place/Heron new cover phto snow light.png",
              "/photos/properties/3445-Heron-Place/Heron outside deck snow shot.jpg",
              "/photos/properties/3445-Heron-Place/Hot tub heron cleaned new snow.jpg",
            ],
            guests: 11,
            bedrooms: 5,
            beds: 6,
            bathrooms: 5.5,
            location: "Blueberry Hill, Whistler",
            description:
              "Welcome to Heron Views, a 7,800 sq. ft. traditional log chalet in prestigious Blueberry Hill, with sweeping views across Whistler Golf Course toward Whistler and Blackcomb mountains. Just a 3 to 4 minute drive from the Village and ski lifts, or a scenic walk along the Valley Trail, the home combines privacy with convenience. Enjoy two expansive decks, summer air conditioning, a 14-person hot tub, fire pit, theatre room, wet bar and generous living spaces for families and groups.",
            features: [
              "Blueberry Hill",
              "Mountain Views",
              "Whistler Golf Course Views",
              "Two Expansive Decks",
              "Summer Air Conditioning",
              "14-Person Hot Tub",
              "Fire Pit",
              "Theatre Room",
              "Wet Bar",
            ],
            highlights: [
              "7,800 sq. ft. Traditional Log Chalet",
              "3 to 4 Minute Drive to Village & Lifts",
              "Scenic Valley Trail Access",
              "Whistler & Blackcomb Views",
            ],
            priceRange: "$1,200-$3,500 per night",
            winterPrice: "",
            holidayPrice: "$4,000-$6,800+ Nightly | Christmas & NY",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "falcon-blueberry-drive",
            name: "Falcon | Whistler Village Chalet | Hot tub + Sauna",
            images: [
              FALCON_COVER,
              ...FALCON_PHOTOS.filter((src) => src !== FALCON_COVER),
            ],
            guests: 15,
            bedrooms: 7,
            beds: 9,
            bathrooms: 3.5,
            location: "Blueberry Hill, Whistler",
            description:
              "Welcome to Falcon, a spacious 7-bedroom Whistler chalet in prestigious Blueberry Hill, minutes from Whistler Village and the slopes. Designed for families and groups of up to 15, the home features a large indoor dining table seating 14, mountain views, a wood-burning fireplace, central A/C, outdoor sauna, private hot tub and large deck. Walk the Valley Trail to the Village in about 25 minutes, drive in 3 to 4 minutes, or take the Route 6 bus from a stop, steps away.",
            features: [
              "Hot Tub",
              "Outdoor Barrel Sauna",
              "Central Air Conditioning",
              "Dining Table Seats 14",
              "Mountain Views",
              "Spacious Deck",
              "BBQ",
              "Wood-burning Fireplace",
              "Parking for 4-5 Cars",
              "Route 6 Bus Access",
            ],
            highlights: [
              "7 Spacious Bedrooms",
              "Dining Table Seats 14",
              "Family-Friendly Area",
              "Beautiful Mountain Views",
              "25-Minute Walk to Village",
            ],
            priceRange: "Nightly Price Range: $1,300-$3,500+",
            winterPrice: "$2,000-$3,500+ Nightly | Winter",
            holidayPrice: "$4,000-$7,200+ Nightly | Christmas & NY",
            isPetFriendly: true,
            isSkiInSkiOut: false,
            link: "/listings/falcon-blueberry-drive",
          },

          {
            id: "pinnacle-ridge-23",
            name: "Pinnacle Ridge 23 | Ski-In/Out | Hot Tub | Village",
            images: PINNACLE_RIDGE_23_PHOTOS,
            guests: 14,
            bedrooms: 6,
            beds: 10,
            bathrooms: 5.5,
            location: "Pinnacle Ridge, Whistler Village",
            description:
              "Stay in one of Whistler's best ski-in/ski-out neighbourhoods at Pinnacle Ridge 23, a beautifully renovated 6-bedroom mountain home. Pinnacle Ridge sits slopeside on the main ski run, giving your group exceptional access to Blackcomb Mountain without driving, shuttles or hauling equipment through the Village. After skiing, return home to your private outdoor hot tub, gas fireplace, and spacious living areas. Both Upper Village and the main Whistler Village are walking distance.",
            features: [
              "Slopeside on Blackcomb's Main Ski Run",
              "About a 2-Minute Walk from the Door to Ski",
              "Private Hot Tub",
              "Chef's Kitchen",
              "Dining Table Seats 13+",
              "Central A/C",
              "2 Decks and BBQ",
              "Boot and Glove Dryer",
              "Walk to Upper Village and Whistler Village",
            ],
            highlights: [
              "Blackcomb, Whistler",
              "Slopeside Ski-In/Ski-Out",
              "Private Hot Tub",
              "6 Bedrooms, Sleeps 14",
            ],
            priceRange: "Nightly Price Range: $1,365-$3,675+",
            winterPrice: "$2,100-$3,675+ Nightly | Winter",
            holidayPrice: "$4,200-$7,560+ Nightly | Christmas & NY",
            isPetFriendly: false,
            isSkiInSkiOut: true,
            link: "/listings/pinnacle-ridge-23",
            airbnbLink: PINNACLE_RIDGE_23_AIRBNB_LINK,
          },

          {
            id: "luxury-6-bedroom-blueberry",
            name: "Luxury 6-Bedroom - Whistler Village - Blueberry",
            images: [
              BLUEBERRY_306_COVER,
              ...BLUEBERRY_306_PHOTOS.filter((src) => src !== BLUEBERRY_306_COVER),
            ],
            guests: 12,
            bedrooms: 6,
            beds: 10,
            bathrooms: 3,
            location: "Blueberry Hill, Whistler",
            description:
              "Welcome to this beautifully renovated 6-bedroom retreat in Whistler's peaceful Blueberry Hill neighbourhood. Designed with Restoration Hardware and Rove Concepts furnishings, the home sleeps 12 across 10 beds and offers forest views, premium Puffy mattresses, ski and bike storage, summer A/C, and free EV charging. Whistler Village, the ski lifts and nearby lakes are only a 3 to 4 minute drive away, combining a quiet residential setting with exceptionally convenient access for families and groups.",
            features: [
              "Newly Renovated Bathrooms",
              "Forest Views",
              "Summer Air Conditioning",
              "Luxury Mattresses",
              "EV Charging",
              "Ski & Bike Storage",
              "Brand-new BBQ",
              "High-Speed WiFi",
              "Smart TVs",
            ],
            highlights: [
              "Prestigious Blueberry Hill Location",
              "Newly renovated bathrooms",
              "Restoration Hardware Furnishings",
              "10 Beds for 12 Guests",
              "3 to 4 Min Drive to Village",
            ],
            priceRange: "$750-1800 per night Summer",
            winterPrice: "$1200-2600 Nightly | Winter",
            holidayPrice: "$3500-6000 Nightly | Christmas & NY",
            link: "/listings/luxury-6-bedroom-whistler-village-blueberry",
            airbnbLink: "https://www.airbnb.ca/rooms/1551638001847968788?guests=1&adults=1&s=67&unique_share_id=ff68258e-d89f-4493-8e79-fd85820e6872",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "luxe-5-bed-scandinave-retreat",
            name: "Luxe 5-BED Scandinave Retreat - Walk to Slopes",
            images: [
              SCANDINAVE_COVER,
              SCANDINAVE_PHOTOS[1],
              SCANDINAVE_PHOTOS[2],
            ],
            guests: 8,
            bedrooms: 3,
            beds: 5,
            bathrooms: 3,
            location: "Creekside, Whistler",
            description:
              "An ideal family ski home just 400m (8 min walk) to Whistler Creekside Gondola. Stunning, unobstructed views of the Tantalus Range, Alpha & Nita Lakes. Perfect for 1 large family, 3 couples, or 2 families. This 1,450 sqft, 3-bedroom, 5-bed, architecturally designed home features; vaulted ceilings, a steam shower, kids’ triple bunk room, heated floors, a cozy living area with fireplace, and a kitchen for family dinners. Enjoy 2 free parking spots, A/C, & ski storage!",
            features: [
              "Walk to Creekside Gondola",
              "Heated Floors",
              "Gas Fireplace",
              "Steam Shower",
              "Kids' Triple Bunk Room",
              "Air Conditioning",
              "Private Deck",
              "Secure Ski/Bike Storage"
            ],
            highlights: [
              "8 Min Walk to Gondola",
              "Stunning Mountain Views",
              "Unique 6 Half-Level Design",
              "Family-Friendly Layout"
            ],
            priceRange: "$450-$1200+ per night Summer",
            winterPrice: "$750-$1,600+ Nightly | Winter",
            holidayPrice: "$2300-$3100+ Nightly | Christmas & NY",
            link: "/listings/luxe-5-bed-scandinave-retreat",
            airbnbLink: "https://www.airbnb.ca/rooms/1313847204355627326?guests=1&adults=1&s=67&unique_share_id=507dffd6-1f84-49a3-99eb-d10f493a65a6",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "bluffs-unit-8",
            name: "Bluffs Penthouse - Luxe 3 Bedrooms - Ski in Ski out",
            images: [
              "/photos/properties/Bluffs Unit 8/ChatGPT Image Sep 4, 2026, 04_35_38 PM (8).png",
              "/photos/properties/Bluffs Unit 8/Bluffs 8 drone snow.avif",
              "/photos/properties/Bluffs Unit 8/Hot tub snow bluffs.png",
            ],
            guests: 10,
            bedrooms: 3,
            beds: 7,
            bathrooms: 2,
            location: "Taluswood, Whistler",
            description:
              "Ski Whistler's legendary Dave Murray Downhill, home of the 2010 Winter Olympics, from this 3-bedroom Taluswood retreat. Just a 2 to 3-minute walk to the ski access bridge, then a quick 3 to 4-minute ski to the Creekside Gondola. Sleeps 10 with a King suite, Queen bedroom, four Twin bunk beds and Queen sofa bed. Includes a chef-ready kitchen, Smart TVs, 2 underground parking spots and secure ski/bike storage.",
            features: [
              "True Ski-in/Ski-out",
              "Shared Complex Hot Tub",
              "Gas Fireplace",
              "Chef-Ready Kitchen",
              "Underground Parking (2 stalls)",
              "Ski & Bike Storage",
              "Mountain Views",
              "3 Bedrooms · Sleeps 10",
            ],
            highlights: [
              "Dave Murray Downhill Access",
              "King Suite on Top Floor",
              "Four Twin Bunk Beds",
              "Shared Complex Hot Tub",
            ],
            priceRange: "$450-$1200+ per night Summer",
            winterPrice: "$750-$1,600+ Nightly | Winter",
            holidayPrice: "$2300-$3100+ Nightly | Christmas & NY",
            link: "/listings/bluffs-unit-8-taluswood",
            airbnbLink: BLUFFS_UNIT_8_AIRBNB_LINK,
            isPetFriendly: false,
            isSkiInSkiOut: true,
          },

          {
            id: "woodrun-2-bed",
            name: "Ski-In Ski-Out Penthouse | Pool - Hot Tub - Views",
            images: [
              WOODRUN_2_BED_COVER,
              ...WOODRUN_2_BED_PHOTOS.filter(
                (photo) => photo !== WOODRUN_2_BED_COVER
              ),
            ],
            guests: 7,
            bedrooms: 2,
            beds: 4,
            bathrooms: 2,
            location: "Woodrun, Upper Village, Whistler",
            description:
              "Stay in the Woodrun Penthouse, a renovated luxury ski-in/ski-out retreat on Blackcomb Mountain with exposed log beams, vaulted ceilings, mountain views, a private balcony and gas fireplace. Enjoy Sonos throughout the home, cable TV and high-speed Wi-Fi, plus a shared year-round heated pool, hot tub, gym and sauna. Sleeps 7 with a King bed, Queen/Twin bunk and Queen sofa bed. Includes 2 free underground parking spots, 2 ski lockers, boot dryer, AC, Pack 'n Play and high chair.",
            features: [
              "True Ski-in/Ski-out",
              "Year-Round Pool, Hot Tub, Gym & Sauna",
              "2 Free Underground Parking Spots",
              "2 Ski Lockers & Boot Dryer",
              "Sonos Throughout the Home",
              "Air Conditioning",
              "King Suite with Ensuite",
              "Gas Fireplace",
              "Private Mountain-View Balcony",
            ],
            highlights: [
              "Woodrun Lodge on Blackcomb",
              "Sleeps 7",
              "Walk to Upper Village",
              "Elevator Access",
            ],
            priceRange: "$500-$3,000 per night",
            holidayPrice: "$2,500-$3,750 Nightly | Christmas & NY",
            link: "/listings/woodrun-2-bed",
            airbnbLink: WOODRUN_2_BED_AIRBNB_LINK,
            isPetFriendly: false,
            isSkiInSkiOut: true,
          },

          {
            id: "alpine-escape-ski-in-out-whistler-village",
            name: "Alpine Escape | Ski-In/Out | Whistler Village",
            images: [
              ALPINE_ESCAPE_COVER,
              "/photos/properties/Gables 11 Thi/Gables snow edit 2.jpg",
              "/photos/properties/Gables 11 Thi/Gables snow edit 6.jpg",
            ],
            guests: 8,
            bedrooms: 3,
            bathrooms: 2,
            beds: 5,
            location: "The Gables, Whistler Village",
            description:
              "Stay in one of Whistler's rarest locations, perfectly positioned between Whistler Village and the Upper Village, with ski-in/ski-out access and both gondolas less than a 5-minute walk away. This charming 3-bedroom, 2-bath chalet-style retreat features vaulted ceilings, a wood-burning fireplace, 2 King bedrooms, a bunk room, a spacious dining area and secure underground parking. Ski, dine, shop and enjoy après without needing your car.",
            features: [
              "Ski-in/Ski-out, 150 to 200 metres",
              "Both Gondolas Under 5 Minutes",
              "Between Village and Upper Village",
              "Wood-Burning Fireplace",
              "Dining Table Seats 10",
              "2 King Bedrooms and a Bunk Room",
              "Secure Underground Parking",
              "Valley Trail Beside the Complex",
            ],
            highlights: [
              "The Gables, Fitzsimmons Creek",
              "Sleeps 8",
              "Walk to both mountain bases",
              "Chalet-style townhouse",
            ],
            priceRange: "$575-$3,450 per night",
            holidayPrice: "$2,875-$4,313 Nightly | Christmas & NY",
            link: "/listings/alpine-escape-ski-in-out-whistler-village",
            airbnbLink: ALPINE_ESCAPE_AIRBNB_LINK,
            isPetFriendly: false,
            isSkiInSkiOut: true,
          },

          {
            id: "valhalla-unit-33-village",
            name: "Whistler Village - Private Hot Tub - Walk to Hill",
            images: [
              "/photos/properties/Valhalla Unit 33 Village/Valhalla snow edit 1.jpeg",
              "/photos/properties/Valhalla Unit 33 Village/Valhalla snow edit 2.jpeg",
              "/photos/properties/Valhalla Unit 33 Village/New Valhalla Hot tub.jpg",
            ],
            guests: 8,
            bedrooms: 3,
            bathrooms: 3,
            beds: 5,
            location: "Valhalla, Whistler Village",
            description:
              "Stay in the centre of main Whistler Village at Valhalla, a rare 3-bedroom townhouse with your own private hot tub. Steps from Marketplace, Olympic Plaza and the Village Stroll, you can walk to the ski hill, restaurants, groceries and après without a car.",
            features: [
              "Walk to Whistler Village Gondola",
              "Private Balcony Hot Tub",
              "Gas Fireplace",
              "Fully Equipped Kitchen",
              "Underground Parking",
              "Ski & Bike Storage",
              "In-Suite Laundry",
              "Portable AC (May 15 to Oct 15)",
            ],
            highlights: [
              "Village North, walk to the slopes",
              "Private Hot Tub with Peak Views",
              "Three Bedrooms & Three Bathrooms",
              "Keyless Entry & AceHost Support",
            ],
            priceRange: "$500-$2000 per night",
            winterPrice: "$650-$1,700 Nightly | Winter",
            holidayPrice: "$2,000-$3,000 Nightly | Christmas & NY",
            link: "/listings/valhalla-unit-33-village",
            airbnbLink:
              "https://www.airbnb.ca/rooms/1693450379764005787?guests=1&adults=1&s=67&unique_share_id=bd20bf84-b138-4958-9dc8-9128130a2028",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "whistler-village-penthouse-3-bdr",
            name: "Whistler Village Penthouse - 3 BDR - Walk to Ski",
            images: [
              "/optimized/303-Tyndall-Lodge/new-cover.jpg",
              "/optimized/303-Tyndall-Lodge/01---20260107-A7M4-01-A1_03798.jpg",
              "/optimized/303-Tyndall-Lodge/03---20260107-A7M4-01-A1_03441.jpg"
            ],
            guests: 8,
            bedrooms: 3,
            bathrooms: 2,
            beds: 5,
            location: "Tyndall, Whistler Village",
            description:
              "Penthouse in Tyndall Lodge in the heart of Whistler Village. 3 sleeping areas, 5 beds, loft bunk room, pool and hot tub access, and complimentary underground parking steps from Olympic Plaza.",
            features: [
              "Penthouse Unit",
              "High Ceilings",
              "Fully Equipped Kitchen",
              "Free Underground Parking",
              "Central Village Location",
              "Walk to Gondolas",
              "Loft Bedroom with Bunkbeds",
              "Spacious Living Area"
            ],
            highlights: [
              "Heart of Whistler Village",
              "Short Walk to Gondolas",
              "Penthouse with High Ceilings",
              "Free Underground Parking"
            ],
            priceRange: "$500-1200 per night Summer",
            winterPrice: "$750-1500 Nightly | Winter",
            holidayPrice: "$2500-3500+ Nightly | Christmas & NY",
            link: "/listings/whistler-village-penthouse-3-bdr-walk-to-ski",
            airbnbLink: "https://www.airbnb.ca/rooms/1595039212030139605?guests=1&adults=1&s=67&unique_share_id=dc75c08b-e1ae-46ae-8b17-0587b742fa45",
            isPetFriendly: true,
            isSkiInSkiOut: false,
          },

          {
            id: "whistler-village-penthouse",
            name: "Whistler Village Penthouse 4-Bed - Ski in Ski out",
            images: [
              "/photos/properties/3-Bed PH Whistler Village/snowy-room-blinds-only Hearthstone.png",
              "/photos/properties/3-Bed PH Whistler Village/Hearthstone snow 1.png",
              "/photos/properties/3-Bed PH Whistler Village/Hearthstone Hot tub.png",
            ],
            guests: 7,
            bedrooms: 2,
            bathrooms: 2,
            location: "Hearthstone, Marketplace, Whistler Village",
            description:
              "Experience classic alpine charm in this two-level Whistler Village penthouse at Hearthstone Lodge, just a short walk from the gondolas, with a private balcony hot tub, wood-burning fireplace and complimentary parking.",
            features: [
              "Private Hot Tub",
              "Walk to Gondolas",
              "Air Conditioning",
              "Free Parking",
              "High Ceilings",
              "Log Beams",
              "Wood-Burning Fireplace",
              "Mountain Views",
              "Fully Equipped Kitchen",
            ],
            highlights: [
              "Hearthstone Lodge · Whistler Village",
              "Private Balcony Hot Tub",
              "Steps from Gondolas",
              "Free Parking",
            ],
            priceRange: "$450-$1,700 per night",
            winterPrice: "$650-$1,700 Nightly | Winter",
            holidayPrice: "$2,000-$2,700 Nightly | Christmas & NY",
            link: "/listings/whistler-village-penthouse",
            airbnbLink: "https://www.airbnb.ca/rooms/1471251206220643818?guests=1&adults=1&s=67&unique_share_id=0ec28644-49fa-4b63-9276-7e5f5c6a1153",
            isPetFriendly: false,
            isSkiInSkiOut: true,
          },

          {
            id: "rare-3-bedroom-whistler-village",
            name: "3-BDRM | Whistler Village | Walk to Hill | Hot Tub",
            images: [
              GRANITE_COURT_COVER,
              ...GRANITE_COURT_PHOTOS.filter((src) => src !== GRANITE_COURT_COVER),
            ],
            guests: 8,
            bedrooms: 3,
            bathrooms: 3,
            beds: 4,
            location: "Granite Court, Whistler Village",
            description:
              "A rare Whistler Village chalet with the space and privacy of a home, just steps from restaurants, shops and the mountain. Spread across two levels, this 3-bedroom retreat features oversized wraparound balconies, mountain views, a private hot tub and cozy fireplace. One of its standout features is two guaranteed designated underground parking spaces, exceptionally rare for a central Village property, so groups arriving in multiple vehicles can park with ease and walk almost everywhere. Sleeps 8 across a king in the primary, a queen in bedroom 2, a king in bedroom 3, and a queen pullout sofa in the living room.",
            features: [
              "Private hot tub",
              "2 guaranteed parking stalls",
              "2 king beds",
              "Pack n Play included",
              "City skyline view",
              "Kitchen",
              "Wifi",
              "Dedicated workspace",
              "Free parking garage on premises",
              "TV",
              "Washer",
              "Free dryer in unit",
            ],
            highlights: [],
            priceRange: "$450-1450 per night Summer",
            winterPrice: "$750-1600 Nightly | Winter",
            holidayPrice: "$2000-3400 Nightly | Christmas & NY",
            link: "/listings/rare-3-bedroom-whistler-village-walk-to-hill",
            airbnbLink: "https://www.airbnb.ca/rooms/1565322561889624431?guests=1&adults=1&s=67&unique_share_id=bcb85131-d1b0-4d39-9975-7580fd94a5d9",
            isPetFriendly: false,
            isSkiInSkiOut: true,
          },

          {
            id: "golf-course-views",
            name: "Nicklaus North | 4-Bedroom Chalet | Golf Course Views",
            images: [
              "/photos/properties/Muirfield Golf Course/Muirfield drone snow.png",
              "/photos/properties/Muirfield Golf Course/Muirfield Snow shot.png",
              "/photos/properties/Muirfield Golf Course/44 - 20250820 MM4P 01 0016.jpg",
              "/photos/properties/Muirfield Golf Course/01 - 20250820 A7M4 01 A1_00497-Edit.jpg",
              "/photos/properties/Muirfield Golf Course/03 - 20250820 A7M4 01 A1_00186.jpg",
            ],
            guests: 8,
            bedrooms: 4,
            bathrooms: 3.5,
            beds: 6,
            location: "Nicklaus North, Whistler",
            description:
              "This cozy, standalone chalet sits right on Nicklaus North Golf Course with stunning views of Hole 14. Enjoy a private hot tub, media room, wood-burning fireplace, and chef's kitchen. Just a short drive to Whistler Village and the ski lifts, plus being north of the village helps you skip the city traffic after skiing.",
            features: [
              "Golf Course Views",
              "Private Hot Tub",
              "Media Room",
              "Wood-burning Fireplace",
              "Chef's Kitchen",
              "Parking for 5-6 Cars",
              "Wi-Fi",
              "Heating/Cooling System",
            ],
            highlights: [
              "Directly on Nicklaus North Golf Course",
              "Private Hot Tub",
              "Spacious Family Home",
              "Quick Drive to Village",
            ],
            priceRange: "$750-1500 per night Summer",
            winterPrice: "$1200-2000 Nightly | Winter",
            holidayPrice: "$3500-5000 Nightly | Christmas & NY",
            link: "/listings/golf-course-views-luxury-4-bed-whistler-village",
            airbnbLink: "https://www.airbnb.ca/rooms/1493522257280258231?guests=1&adults=1&s=67&unique_share_id=d98beea7-9f12-4195-8af6-52e4aa1a94cd",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "ravens-nest",
            name: "Raven Nest | Ski-In Ski-Out | Hot Tub | Views",
            images: [
              "/photos/properties/Raven_s Nest 3-Bedroom/20241125 A7M3 01 A1_05349.jpg",
              "/photos/properties/Raven_s Nest 3-Bedroom/20241125 A7M3 01 A1_05358.jpg",
              "/photos/properties/Raven_s Nest 3-Bedroom/20241125 A7M3 01 A1_05364.jpg",
            ],
            guests: 8,
            bedrooms: 4,
            beds: 4,
            bathrooms: 3.5,
            location: "Tantalus, Whistler Village",
            description:
              "Welcome to Raven's Nest, a beautifully renovated Whistler chalet with breathtaking mountain views, 3 King bedrooms and an additional King-bed den. Enjoy ski-in/ski-out access via a short walk to the run, then return to your private hot tub on the upper deck off the living room. A sauna, gas fireplace, premium kitchen and Sonos sound complete the mountain retreat, with Whistler Village close by for dining, shopping and après.",
            features: [
              "Ski-in/Ski-out Access",
              "Mountain Views",
              "Private Hot Tub",
              "Sauna",
              "4 King Beds",
              "Fully Equipped Kitchen",
              "Garage",
              "Fireplace",
              "High-Speed WiFi",
              "Smart TV",
            ],
            priceRange: "$2,000-$3,500 per night",
            winterPrice: "",
            holidayPrice: "$3,000-$4,500 Nightly | Christmas & NY",
            airbnbLink:
              "https://www.airbnb.ca/rooms/1300258964918876012?guests=1&adults=1&s=67&unique_share_id=d7c3a27e-f05e-498b-a7dd-da59b54af9bf",
            isSkiInSkiOut: true,
            isPetFriendly: false,
          },

          {
            id: "snow-pine",
            name: "Snowpine | Walk to Ski | 3 BDR | Private Hot Tub",
            images: [
              "/photos/properties/Snowpine 3-bed Saul/02-2040 Karen Cres-02.jpg",
              "/photos/properties/Snowpine 3-bed Saul/02-2040 Karen Cres-02.jpg",
              "/photos/properties/Snowpine 3-bed Saul/02-2040 Karen Cres-02.jpg",
            ],
            guests: 6,
            bedrooms: 3,
            beds: 3,
            bathrooms: 3.5,
            location: "Creekside Village, Whistler",
            description:
              "A modern 3-bedroom Creekside retreat with private hot tub, fireplace, BBQ and fire pit, just a 5-minute walk from the Creekside Gondola.",
            features: [
              "Private Hot Tub",
              "5-Minute Walk to Gondola",
              "3 Ensuite Bedrooms",
              "Fireplace",
              "Covered Patio & BBQ",
              "Outdoor Fire Pit",
              "Garage with Tesla Charger",
              "Ski Locker at Creekside Base",
            ],
            highlights: [
              "5-Minute Walk to Creekside Gondola",
              "Private Hot Tub",
              "3 Ensuite Bedrooms",
              "Pets Allowed",
            ],
            priceRange: "Monthly Price Range: $10,000-$12,000",
            winterPrice: "90 night minimum",
            holidayPrice: "$30,000 - 3 months | $40,000 - 4 months",
            airbnbLink:
              "https://www.airbnb.ca/rooms/744832560480313027?guests=1&adults=1&s=67&unique_share_id=50412c76-d839-4753-bf56-19310f38a4ef",
            isSkiInSkiOut: false,
            isPetFriendly: true,
          },

          {
            id: "wedge-mountain-lodge-spa",
            name: "Wedge Mountain Lodge & Spa",
            images: [
              "/photos/properties/Wedge Mountain Lodge Spa/Wedge Mountain Lodge & Spa - Exterior 1.jpg",
              "/photos/properties/Wedge Mountain Lodge Spa/Wedge Mountain Lodge & Spa _ Great Room 2.jpg",
              "/photos/properties/Wedge Mountain Lodge Spa/WML Great Room (Looking South).jpg",
            ],
            guests: 26,
            bedrooms: 10,
            bathrooms: 13,
            location: "Wedgewoods, Whistler",
            description:
              "This spectacular mountain lodge in exclusive Stonebridge offers the ultimate in luxury and privacy. With 8,500 sq. ft. of living space, it features a private spa, home theater, and the option for private chef service.",
            features: [
              "Private Spa",
              "Heated Pool",
              "Home Theater",
              "Wine Cellar",
              "Private Chef Available",
              "Multiple Fireplaces",
              "Games Room",
              "Mountain Views",
            ],
            highlights: [
              "Private Spa Facilities",
              "Optional Private Chef",
              "Heated Outdoor Pool",
              "Ultimate Luxury Experience",
            ],
            priceRange: "$8,000-$11,500+ per night",
            winterPrice: "Request for Event & Wedding Venue Whistler Pricing",
            holidayPrice: "Request for Nightly rates",
            contactLink: "/contact",
          },

          {
            id: "whispering-pines",
            name: "The Aspens | On-Hill Ski-In/Out | Hot Tubs | 2 BDR",
            images: [
              "/photos/properties/The Aspens/Aspens drone shot.jpeg",
            ],
            guests: 6,
            bedrooms: 2,
            bathrooms: 2,
            beds: 4,
            location: "Aspens, Upper Village, Whistler",
            description:
              "Ground-floor ski-in/ski-out at The Aspens on Blackcomb Mountain. Sleeps 6 guests across 2 bedrooms, 4 beds and 2 bathrooms, including a living-room pullout sofa. Closest unit to the pool and three hot tubs, with a king primary suite, twin bedroom, patio BBQ and easy walk to Upper Village and Whistler Village.",
            features: [
              "Ski-in/Ski-out Access",
              "Pool & Three Hot Tubs",
              "Ground-Floor Unit",
              "King Primary Suite",
              "Pullout Sofa Bed",
              "Patio & BBQ",
              "Fireplace",
              "Fully Equipped Kitchen",
              "Walk to Whistler Village",
            ],
            highlights: [
              "True Ski-in/Ski-out",
              "Prestigious Horstman Location",
              "Private Hot Tub",
              "Luxury Alpine Design",
            ],
            priceRange: "Nightly Price Range: $350-$1,300",
            winterPrice: "",
            holidayPrice: "",
            isSkiInSkiOut: true,
          },

          {
            id: "marquise-2-bed",
            name: "Marquise 2 Bed | Ski-In/Ski-Out | Whistler Village",
            images: [
              "/photos/properties/Marquise 2-bed/Marquise-15.jpg",
            ],
            guests: 4,
            bedrooms: 1,
            bathrooms: 1,
            location: "Marquise, Upper Village, Whistler",
            description:
              "Main-floor ski-in/ski-out Marquise condo on Blackcomb Mountain with a brand-new Puffy Royal King bed, Queen pullout, fireplace, in-unit washer and dryer, free parking, pool, hot tub and gym. Upper Village is about a 5-minute walk away.",
            features: [
              "Ski-in/Ski-out Access",
              "In-Unit Washer & Dryer",
              "Shared Pool & Hot Tub",
              "Fitness Gym",
              "Main-Floor Unit",
              "Free Parking Included",
              "Gas Fireplace",
              "Fully Equipped Kitchen",
              "Secure Ski Storage",
            ],
            highlights: [
              "True Ski-in/Ski-out",
              "Pool & Hot Tub",
              "Easy Access to Blackcomb Base",
              "Cozy Mountain Retreat",
            ],
            priceRange: "Nightly Price Range: $160-450",
            winterPrice: "",
            holidayPrice: "",
            isPetFriendly: true,
            isSkiInSkiOut: true,
          },

          {
            id: "the-nest",
            name: "The Nest | Ski-In-Out | 5BR | Prime Spot | Hot Tub",
            images: [
              "/photos/properties/Wolverine Crescent/01 - 20251220 A7M4 01 A1_01116-Edit.jpg",
            ],
            guests: 11,
            bedrooms: 5,
            beds: 7,
            bathrooms: 4.5,
            location: "Nordic, Whistler",
            description:
              "Welcome to The Nest, a newly renovated 5-bedroom mountain home in Whistler’s peaceful Nordic neighbourhood, ideally positioned between Creekside and Whistler Village. Enjoy mountain views, beautiful sunsets, spacious living areas, high-end furnishings and a private hot tub after a day on the slopes. Ski access is only a short walk away, with the option to ski back toward the home, while Creekside Village, restaurants, cafés, groceries and the gondola are just a few minutes away by car.",
            features: [
              "Ski-in/ski-out – on a ski run",
              "Kitchen",
              "Wifi",
              "Dedicated workspace",
              "Free parking garage on premises",
              "Private hot tub",
              "Pets allowed",
              "TV",
              "Washer",
              "Free dryer – In unit",
            ],
            highlights: [],
            priceRange: "Monthly Price Range: $18,000-$29,000",
            winterPrice: "Allow stay for 28 days or more",
            holidayPrice: "$29,000 Monthly | Winter",
            link: "/listings/the-nest-ski-in-ski-out",
            isPetFriendly: true,
            isSkiInSkiOut: true,
          },

          {
            id: "ski-in-ski-out-walk-to-lifts-2-bed",
            name: "Le Chamois | Ski-In/Out | 2 Bed | Blackcomb",
            images: [
              "/photos/properties/ski-in-ski-out-walk-to-lifts-2-bed/Le chamois-5.jpg",
            ],
            guests: 4,
            bedrooms: 1,
            bathrooms: 2,
            beds: 2,
            location: "Le Chamois, Upper Village, Whistler",
            description:
              "Le Chamois at the base of Blackcomb Mountain with a 2-minute walk to the gondola and ski-out. King suite, Murphy bedroom, free parking, pool, hot tub and gym.",
            features: [
              "2-Minute Walk to Blackcomb Gondola",
              "King Suite & Murphy Bedroom",
              "Free Underground Parking",
              "Outdoor Pool & Hot Tub",
              "Fitness Gym",
              "Personal Ski Locker",
            ],
            highlights: [],
            priceRange: "Nightly Price Range: $350-$1,200",
            winterPrice: "",
            holidayPrice: "",
            link: "/listings/ski-in-ski-out-walk-to-lifts-2-bed",
            isSkiInSkiOut: true,
            isPetFriendly: false,
          },

          {
            id: "whistler-village-views-luxury-2-5-bedroom",
            name: "Tyndall - Luxury 2 bedroom, Main Whistler Village",
            images: [
              "/photos/properties/whistler-village-views-luxury-2-5-bedroom/Whistler Village Views Cover.jpg",
              "/photos/properties/whistler-village-views-luxury-2-5-bedroom/Gemini_Generated_Image_uyx2lkuyx2lkuyx2 (1).jpeg",
              "/photos/properties/whistler-village-views-luxury-2-5-bedroom/01 - 20250707 A7M3 01 A1_07036.jpg",
              "/photos/properties/whistler-village-views-luxury-2-5-bedroom/02 - 20250707 A7M3 01 A1_07154.jpg",
            ],
            guests: 6,
            bedrooms: 2.5,
            bathrooms: 2,
            beds: 4,
            location: "Tyndall, Whistler Village",
            description:
              "Freshly renovated 2.5-bedroom Tyndall Stone Lodge retreat overlooking Olympic Plaza. King bed in the master, queen bottom bunk and single top bunk in bedroom 2, A/C, in-suite laundry, pool and hot tub, guaranteed underground parking, and walk to gondolas.",
            features: [
              "Olympic Plaza Views",
              "King Bed in the Master",
              "Queen Bottom Bunk, Single on Top",
              "Heart of Whistler Village",
              "Walk to Gondolas",
              "A/C & In-Suite Laundry",
              "Fully Equipped Kitchen",
              "Shared Pool & Hot Tub",
              "Guaranteed Underground Parking",
              "Netflix & High-Speed Wi-Fi",
            ],
            highlights: [
              "Overlooking Olympic Plaza",
              "Freshly Renovated",
              "Guaranteed Parking",
              "Village North Location",
            ],
            priceRange: "Nightly Price Range: $400-$1,150+",
            winterPrice: "$600-$900+ Nightly | Winter",
            holidayPrice: "$900-$1,150+ Nightly | Christmas & NY",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "cozy-lakefront-whistler-condo",
            name: "Cozy Lakefront Whistler Condo | Mountain View",
            images: [
              "/photos/properties/Nick North 2-Bed/02 - 20251006 A7M4 03 A1_03248-Edit-Edit.jpg",
              "/photos/properties/Nick North 2-Bed/03 - 20251006 A7M4 03 A1_03258-Edit.jpg"
            ],
            guests: 7,
            bedrooms: 2,
            bathrooms: 2,
            location: "Nicklaus North, Whistler",
            description:
              "Wake up to Green Lake and mountain views from this stylish top-floor 2BR/2BA retreat at prestigious Nicklaus North. Sleeping 7, the home features high ceilings, a fireplace, full kitchen and 200 sq. ft. patio overlooking the golf course. Table Nineteen is just downstairs, with golf and the Valley Trail outside your door. Whistler Village and the gondolas are a quick drive away from the quieter north side. Includes free underground parking plus ample free outdoor parking.",
            features: [
              "Green Lake, Mountain and Golf Views",
              "Private 200 sq. ft. Patio",
              "Table Nineteen Downstairs",
              "Fireplace",
              "Free Underground Parking",
              "Extra Outdoor Parking",
              "Ultra-High-Speed 300 Mbps Fibre",
              "Portable A/C May 15 to Oct 15",
            ],
            highlights: [
              "On Green Lake at Nicklaus North",
              "Top-floor 1,000 sq. ft.",
              "Table Nineteen downstairs",
              "5 to 7 min drive to Village",
            ],
            priceRange: "$250-800 per night Summer",
            winterPrice: "$500-1300 Nightly | Winter",
            holidayPrice: "$1400-1800 Nightly | Christmas & NY",
            link: "/listings/cozy-lakefront-whistler-condo-mountain-view",
            airbnbLink: "https://www.airbnb.ca/rooms/1305524887656641858?guests=1&adults=1&s=67&unique_share_id=23663c37-e33a-445b-a53c-6f927f30d084",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "scandinavian-mountainside-retreat-pemberton-meadows-50-acres",
            name: "Pemberton Escape | 50 Acres | Wellness & Heli Retreat",
            images: [
              "/photos/properties/scandinavian-mountainside-retreat-pemberton-meadows-50-acres/_KJ14319-Edit-2.jpg",
              "/photos/properties/scandinavian-mountainside-retreat-pemberton-meadows-50-acres/DJI_0195-Edit.jpg",
              "/photos/properties/scandinavian-mountainside-retreat-pemberton-meadows-50-acres/DJI_0096-Edit.jpg",
              "/photos/properties/scandinavian-mountainside-retreat-pemberton-meadows-50-acres/_R001526-Edit.jpg",
            ],
            guests: 10,
            bedrooms: 5,
            bathrooms: 5,
            location: "Pemberton Meadows, Pemberton",
            description:
              "This 5-bed, 5-bath award-winning property was designed with the eye of a leading Japanese architect. Set on 50 acres of private land with breathtaking panoramic views of the Pemberton Valley Mountain Range. Includes private chef and butler service.",
            features: [
              "50 Acres Private Estate",
              "Private Chef & Butler",
              "Mountain Views",
              "Hot Tub",
              "On-site Gym",
              "Log Fireplace",
              "Floor-to-Ceiling Windows",
              "Hiking Trails Access"
            ],
            highlights: [
              "Award-Winning Architecture",
              "Perfect for Wellness Retreats",
              "Heli-Skiing Access",
              "Private Chef Included"
            ],
            priceRange: "Pricing: $30,000-35,000 per event",
            winterPrice: "Availability for Heli & Wellness Retreats coming soon",
            holidayPrice: "Includes 2 Night Accommodation",
          },

          {
            id: "villa-rosabella-mykonos",
            name: "Villa Rosabella | Mykonos",
            images: [
              "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (1).jpg",
              "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (10).jpg",
              "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (11).jpg"
            ],
            guests: 16,
            bedrooms: 8,
            bathrooms: 8,
            priceRange: "€3,500-€5,800 per night",
            location: "Mykonos, Greece",
            description: "Villa Rosabella is a world-class luxury retreat designed for UHNW guests seeking privacy, exclusivity, and unparalleled Aegean views. Perched on a cliffside overlooking the shimmering Aegean, this ultra-private estate seamlessly blends modern luxury with authentic Mykonian elegance, creating the ultimate high-end escape in Mykonos.",
            features: [
              "Private Infinity Pool",
              "Direct Sea Access",
              "Private Gym",
              "Outdoor Dining & BBQ Area",
              "Daily Housekeeping",
              "Wine Cellar",
              "Smart Home System",
              "Concierge Services"
            ],
            highlights: [
              "Unrivaled Sunset Views",
              "Exclusive Private Pathway to Beach",
              "Expansive Outdoor Living Areas",
              "Absolute Privacy & Luxury"
            ],
            link: "/worldwide-listings/villa-rosabella-mykonos",
            isSkiInSkiOut: false,
            isPetFriendly: false,
            country: "greece"
          },

          BEDORA_PLACE,

          {
            id: "vancouver-house-corner",
            name: "Yaletown Tower Suite | Views, Pool + Free Parking",
            images: [
              "/photos/properties/vancouver-house/645adc4aca79d22167763483_Vancouver_House-03.jpg",
              "/photos/properties/vancouver-house/645adc49fb32ea8384334e2e_Vancouver_House-05.jpg",
              "/photos/properties/vancouver-house/645adc48fb32ea2543334d52_Vancouver_House-13.jpg"
            ],
            guests: 4,
            bedrooms: 2,
            beds: 2,
            bathrooms: 2,
            location: "Yaletown, Vancouver, BC",
            description:
              "Stylish tower suite with breathtaking city and mountain views. This bright 800 sq ft, 2-bedroom, 2-bathroom home sits in the centre of Yaletown, an easy walk from BC Place, Rogers Arena, the Seawall, restaurants, shopping, and SkyTrain. Enjoy a huge 200 sq ft patio, king and queen beds, a full kitchen, dedicated workspace, free parking, and access to the building's pool, hot tub, sauna, and gym.",
            features: [
              "City & Mountain Views",
              "200 sq ft Patio",
              "Free Parking",
              "Pool, Hot Tub & Sauna",
              "In-Building Gym",
              "Full Kitchen",
              "Dedicated Workspace",
              "Portable AC",
            ],
            highlights: [
              "Centre of Yaletown",
              "King and Queen Beds",
              "Walk to Seawall & SkyTrain",
              "Building Amenities",
            ],
            priceRange: "$12,000 per month | 3 month minimum",
            link: "/vancouver-listings/vancouver-house-corner-unit-30th-floor",
            airbnbLink:
              "https://www.airbnb.ca/rooms/1010373029610726119?guests=1&adults=1&s=67&unique_share_id=b8edd947-8412-4a7b-9875-2a04633c6616",
          },

          {
            id: "mykonos-crystal-villa",
            name: "Mykonos Crystal Villa | Infinity Pool | Sea Views",
            images: [
              "/photos/properties/Villa Aegean Mykonos Greece/Header5-TRG_5803.jpg",
              "/photos/properties/Villa Aegean Mykonos Greece/Header2-TRG_5590.jpg",
              "/photos/properties/Villa Aegean Mykonos Greece/Header2-TRG_5590.jpg"
            ],
            guests: 10,
            bedrooms: 5,
            bathrooms: 5,
            priceRange: "$2,500-$5,000 per night",
            location: "Agios Lazaros, Mykonos, Greece",
            description: "Perched on a hillside in exclusive Agios Lazaros, Crystal Villa offers breathtaking views of the Aegean Sea and the famous Mykonos sunset. This architectural masterpiece combines traditional Cycladic design with modern luxury.",
            features: [
              "Infinity Pool",
              "Panoramic Sea Views",
              "Private Chef Available",
              "Daily Housekeeping",
              "Concierge Service",
              "Outdoor Dining Areas",
              "Alfresco Lounge",
              "Close to Psarou Beach"
            ],
            highlights: [
              "Stunning Aegean Views",
              "Infinity Pool",
              "Designer Interiors",
              "Close to Top Beaches"
            ],
            link: "/worldwide-listings/mykonos-crystal-villa",
            contactLink: "/contact",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            country: "greece"
          },

          {
            id: "super-yacht-thailand",
            name: "Super Yacht Thailand | Luxury Charter | Full Crew",
            images: [
              "/photos/properties/Yacht Thailand Sea D/Sun Deck WEB-12.jpg",
              "/photos/properties/Yacht Thailand Sea D/Bow WEB-1.jpg",
              "/photos/properties/Yacht Thailand Sea D/Bow WEB-1.jpg"
            ],
            guests: 10,
            bedrooms: 5,
            beds: 8,
            bathrooms: 6,
            priceRange: "Weekly Rate | 170,000 - 210,000 USD",
            location: "Phuket, Thailand",
            description: "Experience the height of luxury aboard our 100-foot super yacht in the stunning waters of Thailand. With a full crew including captain, chef, and stewards, explore the breathtaking islands and beaches of the Andaman Sea in complete comfort.",
            features: [
              "Full Professional Crew",
              "Private Chef",
              "Master Suite",
              "Water Sports Equipment",
              "Alfresco Dining",
              "Jacuzzi",
              "Stabilizers",
              "Air Conditioning Throughout"
            ],
            highlights: [
              "Explore Thailand by Sea",
              "Full Professional Crew",
              "All-Inclusive Experience",
              "Ultimate Luxury Adventure"
            ],
            link: "/worldwide-listings/super-yacht-thailand",
            contactLink: "/contact",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            country: "thailand"
          },

          {
            id: "punta-mita---casa-juntos",
            name: "Punta Mita - Casa Juntos | Beachfront | Full Staff",
            images: [
              "/photos/properties/Punta Mita/242608_2093 copy 2.jpg",
              "/photos/properties/Punta Mita/242608_2031 copy.jpg",
              "/photos/properties/Punta Mita/242608_2031 copy.jpg"
            ],
            guests: 12,
            bedrooms: 6,
            bathrooms: 6.5,
            priceRange: "$3,000-$7,000 per night",
            location: "Punta Mita, Mexico",
            description: "Located within the exclusive Punta Mita resort community, Casa Juntos is a stunning beachfront villa offering panoramic Pacific Ocean views and direct beach access. With full staff including private chef, this luxury retreat provides the ultimate Mexican Riviera experience.",
            features: [
              "Direct Beach Access",
              "Infinity Pool",
              "Full Staff Including Chef",
              "Golf Club Access",
              "Indoor/Outdoor Living",
              "Home Theater",
              "Fully Equipped Gym",
              "Ocean-View Master Suite"
            ],
            highlights: [
              "Private Beachfront",
              "Full Staff with Chef",
              "Exclusive Resort Access",
              "Spectacular Ocean Views"
            ],
            link: "/worldwide-listings/punta-mita---casa-juntos",
            contactLink: "/contact",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            country: "mexico"
          },

          {
            id: "hood-river-luxury-home",
            name: "Hood River Luxury Home",
            images: [
              "/photos/properties/hood-river-luxury-home/Interior 3.jpg",
              "/photos/properties/hood-river-luxury-home/Exterior 1.jpg",
              "/photos/properties/hood-river-luxury-home/Exterior 1.jpg"
            ],
            guests: 10,
            bedrooms: 4,
            bathrooms: 3.5,
            priceRange: "$800-$1,200 per night",
            location: "Hood River, Oregon",
            description: "This luxury home in Hood River, Oregon, offers breathtaking views of the Columbia River Gorge. Features include a private hot tub, sauna, and modern amenities.",
            features: [
              "Private Hot Tub",
              "Sauna",
              "Mountain Views",
              "Modern Amenities",
              "Gourmet Kitchen",
              "Outdoor Deck",
              "High-End Finishes",
              "Fireplace"
            ],
            highlights: [
              "Exclusive Location",
              "Luxury Design",
              "Private Hot Tub",
              "Sauna"
            ],
            link: "/worldwide-listings/hood-river-luxury-home",
            contactLink: "/contact",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            country: "usa"
          },

          {
            id: "luxury-3-bed-stunning-views",
            name: "Marquise Penthouse | Ski-In Ski-Out | Views",
            images: [
              "/photos/properties/Luxury 3-Bed | Stunning Views/04 - 20250707 A7M3 03 A1_07325.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/01 - 20250707 A7M3 03 A1_07650-Edit.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/02 - 20250707 A7M3 02 A1_07212.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/03 - 20250707 A7M3 03 A1_07314.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/05 - 20250707 A7M3 03 A1_07332.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/06 - 20250707 A7M3 03 A1_07340.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/07 - 20250707 A7M3 03 A1_07364.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/08 - 20250707 A7M3 03 A1_07385.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/09 - 20250707 A7M3 03 A1_07408.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/10 - 20250707 A7M3 03 A1_07425.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/11 - 20250707 A7M3 03 A1_07431.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/12 - 20250707 A7M3 03 A1_07440.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/13 - 20250707 A7M3 03 A1_07448.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/14 - 20250707 A7M3 03 A1_07455.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/15 - 20250707 A7M3 03 A1_07467.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/16 - 20250707 A7M3 03 A1_07474.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/17 - 20250707 A7M3 03 A1_07480.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/18 - 20250707 A7M3 03 A1_07489.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/19 - 20250707 A7M3 03 A1_07497.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/20 - 20250707 A7M3 03 A1_07505-Edit.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/21 - 20250707 A7M3 03 A1_07512.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/22 - 20250707 A7M3 03 A1_07519.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/23 - 20250707 A7M3 03 A1_07527.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/24 - 20250707 A7M3 03 A1_07539.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/25 - 20250707 A7M3 03 A1_07544.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/26 - 20250707 A7M3 03 A1_07554.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/27 - 20250707 A7M3 03 A1_07562.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/28 - 20250707 A7M3 03 A1_07571.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/29 - 20250707 A7M3 03 A1_07588.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/30 - 20250707 A7M3 03 A1_07598.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/31 - 20250707 A7M3 03 A1_07627.jpg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/Marquise 507 and 226 ski in ski out.jpeg",
              "/photos/properties/Luxury 3-Bed | Stunning Views/Pool Marquise 1.png",
              "/photos/properties/Luxury 3-Bed | Stunning Views/Pool Marquise 2.png"
            ],
            guests: 6,
            bedrooms: 2,
            bathrooms: 2,
            location: "Marquise, Upper Village, Whistler",
            description:
              "Welcome to Marquise 507, a spacious 2-bedroom, 3-bed penthouse-style retreat on Blackcomb Mountain with excellent ski-in/ski-out access just across the street. Step outside, reach the ski trail within moments, and ski down to the Blackcomb Gondola in minutes. After skiing, enjoy mountain views, a fireplace, full kitchen, A/C, free underground parking, plus access to the heated outdoor pool, glass-domed hot tub, sauna and gym.",
            features: [
              "Ski-In/Ski-Out Across the Street",
              "Fairmont & Mountain Views",
              "Glass-Domed Hot Tub",
              "Heated Pool & Sauna",
              "Fitness Center",
              "Free Underground Parking",
              "Private Patio",
              "Summer A/C",
            ],
            highlights: [
              "Ski-In/Ski-Out on Blackcomb",
              "Marquise Penthouse on Blackcomb",
              "Resort Pool, Hot Tub & Sauna",
              "Free Underground Parking",
            ],
            priceRange: "Nightly Price Range: $400-$1,150+",
            winterPrice: "$650-$1000+ Nightly | Winter",
            holidayPrice: "$1000-$1280+ Nightly | Christmas & NY",
            isPetFriendly: false,
            isSkiInSkiOut: true,
            airbnbLink: "https://www.airbnb.ca/rooms/1461637483646115205?guests=1&adults=1&s=67&unique_share_id=9b6640b9-138d-4627-bea4-cb2155e32c72",
            link: "/listings/luxury-3-bed-stunning-views",
          },

          {
            id: "bluffs-unit-4",
            name: "Bluffs - Luxury 2 Bed Ski in Ski out - Views!",
            images: [
              "/photos/properties/Bluffs Unit 4/6.jpeg",
              "/photos/properties/Bluffs Unit 4/Bluffs 4 living cover snow.jpg",
              "/photos/properties/Bluffs Unit 4/Hot tub.png",
            ],
            guests: 6,
            bedrooms: 2,
            bathrooms: 2,
            beds: 3,
            location: "Taluswood, Whistler",
            description:
              "Ski Whistler's legendary Dave Murray Downhill, home of the 2010 Winter Olympics, from this 2-bedroom Taluswood retreat. A short walk brings you to the ski access bridge, then ski directly down to the Creekside Gondola. Sleeps 6 with a King suite, Queen bedroom and Queen sofa bed, plus a shared hot tub, ski-boot dryer, portable AC from May to November, two underground parking spots and secure ski/bike storage.",
            features: [
              "True Ski-in/Ski-out",
              "Shared complex hot tub",
              "Ski-boot dryer",
              "Chef-Ready Kitchen",
              "Underground Parking (2 stalls)",
              "Outdoor parking available",
              "Mountain Views",
              "Portable AC (May to Nov)",
            ],
            highlights: [
              "Dave Murray Downhill Access",
              "King & Queen Suites",
              "Shared complex hot tub",
              "Ski-boot dryer",
            ],
            priceRange: "$380-950 in summer",
            winterPrice: "$500-1350 in winter",
            holidayPrice: "$1500-2500+ for Christmas/NYE",
            link: "/listings/bluffs-unit-4-taluswood",
            airbnbLink: BLUFFS_AIRBNB_LINK,
            isPetFriendly: false,
            isSkiInSkiOut: true,
          },

          {
            id: "squamish-retreat",
            name: "Squamish Retreat With The Best View!",
            images: [
              "/photos/properties/Squamish/16 - 20251104 A7M4 01 A1_06655.jpg",
              "/photos/properties/Squamish/01 - 20251104 A7M4 01 A1_06919-Edit.jpg",
              "/photos/properties/Squamish/02 - 20251104 MM4P 01 0036-Edit.jpg"
            ],
            guests: 8,
            bedrooms: 3,
            bathrooms: 3,
            location: "Squamish, BC",
            description:
              "Stylish Squamish house with breathtaking views! Your house is a 3000 sqft 3BR/3BA located in the heart of Squamish, BC. Squamish is home to legendary hikes, mountain biking, and skiing with Whistler only a quick 45-min drive away. New-ish house with a ski/mountain bike mud room, sauna, games room, free parking, dedicated workspace and multiple patios looking towards the mountains make the house unique and perfect for a work trip or vacation with family or friends.",
            features: [
              "3000 sqft Living Space",
              "Sauna",
              "Games Room",
              "Mountain Views",
              "Ski/Mountain Bike Storage",
              "Free Parking",
              "Dedicated Workspace",
              "Multiple Patios"
            ],
            highlights: [
              "Breathtaking Mountain Views",
              "Newly Finished Kitchen",
              "High-End Mattresses",
              "Ultra High Speed Fibre Optic WIFI (300mbps)"
            ],
            priceRange: "$500-1500 per night Summer",
            winterPrice: "$500-1500 Nightly | Winter",
            holidayPrice: "$2200-2500+ Nightly | Christmas & NY",
            link: "/listings/squamish-retreat-with-the-best-view",
            airbnbLink: "https://www.airbnb.ca/rooms/1047983607752975484?guests=1&adults=1&s=67&unique_share_id=1e623ba5-133a-4c05-b1c9-4ac721a40a6d",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "eagle-lodge-main-village-condo",
            name: "Eagle Lodge | Main Village Condo | Walk to Lifts | Free Parking",
            images: [
              "/photos/properties/Eagle Lodge 238/Eagle edit 1.png",
              "/photos/properties/Eagle Lodge 238/Eagle Lodge View.jpeg",
              "/photos/properties/Eagle Lodge 238/Eagle edit 2.png",
            ],
            guests: 4,
            bedrooms: 1,
            beds: 2,
            bathrooms: 1,
            location: "Eagle Lodge, Whistler Village",
            description:
              "Stay in the centre of Whistler Village at this renovated 1-bedroom Eagle Lodge condo. Walk about 7 minutes to the gondolas, then unwind in the building's brand-new shared hot tub or gym. King bed, sofa bed, full kitchen, gas fireplace, private balcony and free underground parking.",
            features: [
              "Walk to Gondolas",
              "Main Village Location",
              "Brand-New Shared Hot Tub",
              "Brand-New Shared Gym",
              "King Bedroom",
              "Sofa Bed",
              "Full Kitchen",
              "Gas Fireplace",
              "Private Balcony",
              "In-Suite Laundry",
              "Free Underground Parking",
            ],
            highlights: [
              "Town Plaza on the Village Stroll",
              "7-Minute Walk to Lifts",
              "Brand-New Shared Hot Tub & Gym",
              "One Free Parking Stall",
              "Single-Level Condo",
            ],
            priceRange: "$200-$900 per night",
            airbnbLink:
              "https://www.airbnb.ca/rooms/1776955453586628651?guests=1&adults=1&s=67&unique_share_id=d783b88f-c389-425b-9d1e-371e0ddde809",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "northlands-walk-to-village-slopes-luxury-4-bed",
            name: "Symphony - Walk to village & slopes - Luxury 4-bed",
            images: [
              NORTHLANDS_SYMPHONY_COVER,
              "/photos/properties/Northlands Symphony 29/Symphony snow 5.jpg",
              "/photos/properties/Northlands Symphony 29/Symphony snow 6.jpg",
            ],
            guests: 6,
            bedrooms: 2,
            bathrooms: 3,
            beds: 4,
            location: "Symphony, Whistler Village",
            description:
              "Unique 3-level townhome-style retreat in the Symphony Building with 2 bedrooms, 4 beds, 3 full bathrooms, shared hot tub, private exterior entrance, and free underground parking in Whistler Village.",
            features: [
              "King Primary Bedroom",
              "Private Exterior Entrance",
              "Three-Level Townhome Layout",
              "3 Full Bathrooms",
              "Shared Hot Tub",
              "Free Underground Parking",
              "Fully Equipped Kitchen",
              "Summer Air Conditioning",
              "Walk to Slopes (12–15 min)",
            ],
            highlights: [
              "Symphony Building · Village North",
              "Private Townhome Feel",
              "Fresh St. Market Across Street",
              "Walk to Slopes & Amenities",
            ],
            priceRange: "$500-1200 per night Summer",
            winterPrice: "$750-1500 Nightly | Winter",
            holidayPrice: "$2500-3500+ Nightly | Christmas & NY",
            link: "/listings/northlands-walk-to-village-slopes-luxury-4-bed",
            airbnbLink: "https://www.airbnb.ca/rooms/1566952897757488737?guests=1&adults=1&s=67&unique_share_id=70d8a9c5-be29-49cb-a1de-03c1e0ec667b",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "cascade-lodge-615",
            name: "Cascade Lodge #615 | Premium View",
            images: [
              "/photos/properties/Cascade 615/615 snow 5.png",
              "/photos/properties/Cascade 615/615 snow.png",
              "/photos/properties/Cascade 615/615 snow 2.png",
            ],
            guests: 4,
            bedrooms: 1,
            beds: 2,
            bathrooms: 1,
            location: "Cascade Lodge, Whistler Village",
            description:
              "Sixth-floor Cascade Lodge condo at the gateway to Whistler Village with premium forest and mountain views, private balcony, gas fireplace, full kitchen, in-unit washer and dryer, and shared pool, hot tubs, saunas and fitness room.",
            features: [
              "Premium Forest & Mountain Views",
              "Private Balcony",
              "Gas Fireplace",
              "Full Kitchen",
              "In-Unit Washer & Dryer",
              "Shared Pool & Hot Tubs",
              "Saunas & Fitness Room",
              "Ski Valet in Lobby",
              "Walk to Whistler Village",
            ],
            highlights: [
              "Sixth-Floor Premium Views",
              "Gateway to Whistler Village",
              "Pool & Hot Tub Access",
              "Cozy Mountain Retreat",
            ],
            priceRange: "$250-900 CAD per night",
            winterPrice: "",
            holidayPrice: "",
            link: "/listings/cascade-lodge-615-premium-view",
            airbnbLink:
              "https://www.airbnb.ca/rooms/1151559188640677466?guests=1&adults=1&s=67&unique_share_id=2e3dc34d-7ab2-4698-884c-11838031da54",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "cascade-lodge-514",
            name: "Luxe Mountain View Studio # 514 Cascade Lodge",
            images: [
              "/photos/properties/Cascade 514/514 Snow 3.png",
              "/photos/properties/Cascade 514/514 Snow.png",
              "/photos/properties/Cascade 514/514 Snow 1.png",
            ],
            guests: 4,
            bedrooms: 1,
            beds: 2,
            bathrooms: 1,
            location: "Cascade Lodge, Whistler Village",
            description:
              "Newly renovated luxe mountain-view studio at Cascade Lodge with queen bed, sofa bed, kitchenette, Smart TV, and shared pool, hot tubs, saunas and fitness room at the gateway to Whistler Village.",
            features: [
              "Luxe Mountain Views",
              "Queen Bed & Sofa Bed",
              "Kitchenette",
              "Smart TV",
              "Shared Pool & Hot Tubs",
              "Saunas & Fitness Room",
              "Ski Valet in Lobby",
              "Walk to Whistler Mountain",
            ],
            highlights: [
              "Newly Renovated Studio",
              "Alpine Mountain Views",
              "Gateway to Whistler Village",
              "Pool & Hot Tub Access",
            ],
            priceRange: "$250-850 CAD per night",
            winterPrice: "",
            holidayPrice: "",
            link: "/listings/cascade-lodge-514-luxe-mountain-view-studio",
            airbnbLink:
              "https://www.airbnb.ca/rooms/1698669698880515260?guests=1&adults=1&s=67&unique_share_id=c50ee5ca-2a60-44f8-98a9-dcce220de545",
            isPetFriendly: false,
            isSkiInSkiOut: false,
          },

          {
            id: "greyhawk-2-bedroom-whistler-village",
            name: "Mountain Views | Whistler Village | Hot Tub",
            images: [
              GREYHAWK_COVER,
              ...GREYHAWK_PHOTOS.filter((src) => src !== GREYHAWK_COVER),
            ],
            guests: 8,
            bedrooms: 2,
            beds: 6,
            bathrooms: 2,
            location: "Greyhawk, Blueberry Hill, Whistler",
            description:
              "Soak in Greyhawk's shared hot tub with views of Whistler and Blackcomb, or warm up in the shared sauna after skiing. This 2-bedroom, 2-bathroom Blueberry Hill condo sleeps 8 with a king bed, 4 single bunk beds and a queen pullout sofa. Whistler Village is a short drive or a scenic 25 to 30 minute walk, and the bus stops just outside. A well-stocked kitchen, toiletries, seasonal AC and 1 parking spot are included.",
            features: [
              "Shared Mountain-View Hot Tub",
              "Shared Sauna",
              "King Ensuite Bedroom",
              "4 Single Bunk Beds",
              "Queen Pullout Sofa",
              "Indoor Fireplace",
              "1 Parking Spot Included",
              "Seasonal Air Conditioning",
              "Pets Allowed",
              "Bus Stop Outside",
            ],
            highlights: [
              "Blueberry Hill Location",
              "Sleeps 8 Guests",
              "Hot Tub & Sauna",
              "Walk or Bus to Village",
            ],
            priceRange: "Nightly Price Range: $320-$1,170",
            winterPrice: "",
            holidayPrice: "",
            link: "/listings/greyhawk-2-bedroom-whistler-village",
            airbnbLink:
              "https://www.airbnb.ca/rooms/1829220321861568525?adults=1&s=67&unique_share_id=b16895db-b9c7-4ba1-8d9f-d0e0c861ce0b",
            isPetFriendly: true,
            isSkiInSkiOut: false,
          },

          {
            id: "snowberry-ski-in-blackcomb-benchlands",
            name: "Whistler Village Ski-In Ski-Out Luxury Getaway",
            images: [
              SNOWBERRY_COVER,
              ...SNOWBERRY_PHOTOS.filter((src) => src !== SNOWBERRY_COVER),
            ],
            guests: 4,
            bedrooms: 2,
            beds: 2,
            bathrooms: 2,
            location: "Snowberry, Blackcomb Benchlands, Whistler",
            description:
              "Discover your home away from home in beautiful Whistler! Our cozy 2 bedroom, 2 bathroom home is perfect for your mountain adventure. Enjoy a fully equipped kitchen, comfortable bedrooms, and a warm living area with a wood-burning fireplace. Plus, you'll appreciate the convenience of secure underground parking and a private ground-floor patio.",
            features: [
              "Ski-In Access (Snow Permitting)",
              "Complimentary Village Shuttle",
              "Wood-Burning Fireplace",
              "Private Ground-Floor Patio",
              "Secure Underground Parking",
              "Queen Ensuite Upstairs",
              "King Bedroom on Main",
              "In-Suite Washer and Dryer",
            ],
            highlights: [
              "Blackcomb Benchlands",
              "Sleeps 4 Guests",
              "Ski-In Access",
              "Walk or Shuttle to Village",
            ],
            priceRange: "$380-950 in summer",
            winterPrice: "$500-1350 in winter",
            holidayPrice: "$1500-2500+ for Christmas/NYE",
            link: "/listings/snowberry-ski-in-blackcomb-benchlands",
            airbnbLink:
              "https://www.airbnb.ca/rooms/887631006638330837?adults=1&s=67&unique_share_id=19f1adf9-1c64-44f6-9360-6b5a4ac08ef0",
            isPetFriendly: false,
            isSkiInSkiOut: true,
          },

          {
            id: "hotel-booking-assistance",
            name: "Hotel Booking Assistance & Concierge Services | Four Seasons, Fairmont, The Westin",
            images: [
              "/thumbnails/Four Seasons Resort and Residences Whistler_885.webp",
              "/thumbnails/Fairmont Image.webp",
              "/thumbnails/The-Westin-Resort-And-Spa-small_0006_Westin-Whistler-7-660x440.webp",
            ],
            guests: "2-25+",
            bedrooms: null,
            bathrooms: null,
            location: "Whistler",
            description:
              "Expert hotel booking assistance with exclusive perks and optional concierge services. Access priority reservations, room upgrades, dining credits, and more at no extra cost. Our local partnerships with premium hotels ensure you get the best possible experience.",
            features: [
              "Priority Room Upgrades",
              "Dining Credits",
              "Early/Late Checkout",
              "Included Breakfast",
              "VIP Status",
              "Optional Concierge",
              "Restaurant Reservations",
              "Transportation Services",
            ],
            highlights: [
              "No Extra Cost for Booking",
              "Exclusive Hotel Perks",
              "Optional Premium Concierge",
              "Local Expert Assistance",
            ],
            priceRange: "Subject to request, 5-night minimum stays, 2+ bedrooms",
            holidayPrice: "No charge for booking, only for optional concierge services",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            link: "/listings/hotel-booking-assistance"
          },
        ],
      },
      {
        id: "worldwide",
        title: "Worldwide Properties",
        description:
          "Introducing AceHost Global VIP Concierge Services & Villas We're thrilled to announce that AceHost now offers exclusive VIP concierge services and handpicked luxury properties across the globe. Whether you're dreaming of a beachfront estate, a serene countryside chateau, or a sleek modern villa for a group getaway, our team will source the perfect destination tailored to your vision.\nBelow is a curated selection of homes we currently work with, but our network extends far beyond. If you're planning your next vacation and looking for a large, private villa paired with personalized service, we're here to make it happen.\nThis offering is reserved for our top-tier VIP clients & repeat guests. Inquire today to see if you qualify.",
        properties: [
          BEDORA_PLACE,
          COTSWOLDS_UK,
          {
            id: "santorini-greece-villa-eclipse",
            name: "Santorini Greece - Villa Eclipse",
            images: [
              "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(7 of 25).jpg",
              "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(6 of 25).jpg", 
              "/photos/properties/Santorini-Greece-Villa-Eclipse/VILLA ECLIPSE(16 of 25).jpg"
            ],
            guests: 10,
            bedrooms: 5,
            bathrooms: 5,
            location: "Santorini, Greece",
            description:
              "Villa Eclipse is a luxury private villa in Santorini offering total privacy and breathtaking sea views. Located on a peaceful cliffside on the southwest coast of the island, it promises a tranquil retreat while remaining close to the island's best spots.",
            features: [
              "Private Infinity Pool",
              "Sea Views",
              "Outdoor Jacuzzi",
              "Daily Breakfast",
              "Concierge Services",
              "Air Conditioning",
              "Smart TVs",
              "Five En-suite Bedrooms"
            ],
            highlights: [
              "Breathtaking Sea Views",
              "Private Infinity Pool",
              "Luxury Cycladic Design",
              "Five-Star Services"
            ],
            priceRange: "€1,300-€1,920 per night",
            link: "/worldwide-listings/santorini-greece-villa-eclipse",
            country: "greece"
          },
          {
            id: "villa-oineas-greece-mykonos",
            name: "Villa Oineas - Greece Mykonos",
            images: [
              "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06907.jpg",
              "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS-06621.jpg",
              "/photos/properties/Oineas Villa - Greece Mykonos/VILLA OINEAS - 17.jpg"
            ],
            guests: 12,
            bedrooms: 5,
            bathrooms: 5,
            priceRange: "€1,450-€2,550 per night",
            location: "Mykonos, Greece",
            description: "Villa Oineas is a newly built luxury estate in Santorini, nestled within 32 acres of private vineyards and designed to offer the ultimate blend of elegance, privacy, and premium living. With panoramic views of the island's southern coastline, this exclusive sanctuary is ideal for luxury holidays, destination weddings, and private VIP events.",
            features: [
              "Heated Seawater Infinity Pool",
              "Private Tennis Court",
              "Wine Cellar",
              "Cinema",
              "Daily Maid Service",
              "Concierge Services",
              "Smart TVs",
              "Private Heliport"
            ],
            highlights: [
              "32 Acres Private Estate",
              "Panoramic Sea Views",
              "Perfect for Events",
              "Five-Star Amenities"
            ],
            link: "/worldwide-listings/villa-oineas-greece-mykonos",
            isSkiInSkiOut: false,
            isPetFriendly: false,
            country: "greece"
          },
          {
            id: "helios-estate-mykonos",
            name: "Helios Estate - Mykonos",
            images: [
              "/photos/properties/Helios Estate - Mykonos/01.jpg",
              "/photos/properties/Helios Estate - Mykonos/02.jpg",
              "/photos/properties/Helios Estate - Mykonos/03.jpg"
            ],
            guests: 16,
            bedrooms: 8,
            bathrooms: 9,
            priceRange: "€15,000-€26,000 per night",
            location: "Mykonos, Greece",
            description: "Helios Estate is a magnificent luxury property perched on a hillside in one of Mykonos' most exclusive areas. With 8 luxurious bedrooms, 9 bathrooms, two swimming pools, expansive outdoor living spaces, and breathtaking panoramic views of the Aegean Sea, this exceptional estate offers an unparalleled retreat for the most discerning travelers.",
            features: [
              "Two Infinity Swimming Pools",
              "Private Tennis Court",
              "Fitness Center",
              "Spa & Wellness Area",
              "Cinema Room",
              "Wine Cellar",
              "Private Chef Available",
              "Concierge Services"
            ],
            highlights: [
              "Panoramic Sea Views",
              "Entertainment Areas",
              "Luxury Accommodations",
              "Premium Location"
            ],
            link: "/worldwide-listings/helios-estate-mykonos",
            isSkiInSkiOut: false,
            isPetFriendly: false,
            country: "greece"
          },
          {
            id: "villa-rosabella-mykonos",
            name: "Villa Rosabella | Mykonos",
            images: [
              "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (1).jpg",
              "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (10).jpg",
              "/photos/properties/Villa Rosabella Mykonos/Villa Rosabella (11).jpg"
            ],
            guests: 16,
            bedrooms: 8,
            bathrooms: 8,
            priceRange: "€3,500-€5,800 per night",
            location: "Mykonos, Greece",
            description: "Villa Rosabella is a world-class luxury retreat designed for UHNW guests seeking privacy, exclusivity, and unparalleled Aegean views. Perched on a cliffside overlooking the shimmering Aegean, this ultra-private estate seamlessly blends modern luxury with authentic Mykonian elegance, creating the ultimate high-end escape in Mykonos.",
            features: [
              "Private Infinity Pool",
              "Direct Sea Access",
              "Private Gym",
              "Outdoor Dining & BBQ Area",
              "Daily Housekeeping",
              "Wine Cellar",
              "Smart Home System",
              "Concierge Services"
            ],
            highlights: [
              "Unrivaled Sunset Views",
              "Exclusive Private Pathway to Beach",
              "Expansive Outdoor Living Areas",
              "Absolute Privacy & Luxury"
            ],
            link: "/worldwide-listings/villa-rosabella-mykonos",
            isSkiInSkiOut: false,
            isPetFriendly: false,
            country: "greece"
          },
          {
            id: "mykonos-crystal-villa",
            name: "Mykonos Crystal Villa | Infinity Pool | Sea Views",
            images: [
              "/photos/properties/Villa Aegean Mykonos Greece/Header5-TRG_5803.jpg",
              "/photos/properties/Villa Aegean Mykonos Greece/Header2-TRG_5590.jpg",
              "/photos/properties/Villa Aegean Mykonos Greece/Header2-TRG_5590.jpg"
            ],
            guests: 10,
            bedrooms: 5,
            bathrooms: 5,
            priceRange: "$2,500-$5,000 per night",
            location: "Agios Lazaros, Mykonos, Greece",
            description: "Perched on a hillside in exclusive Agios Lazaros, Crystal Villa offers breathtaking views of the Aegean Sea and the famous Mykonos sunset. This architectural masterpiece combines traditional Cycladic design with modern luxury.",
            features: [
              "Infinity Pool",
              "Panoramic Sea Views",
              "Private Chef Available",
              "Daily Housekeeping",
              "Concierge Service",
              "Outdoor Dining Areas",
              "Alfresco Lounge",
              "Close to Psarou Beach"
            ],
            highlights: [
              "Stunning Aegean Views",
              "Infinity Pool",
              "Designer Interiors",
              "Close to Top Beaches"
            ],
            link: "/worldwide-listings/mykonos-crystal-villa",
            contactLink: "/contact",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            country: "greece"
          },
          {
            id: "super-yacht-thailand",
            name: "Super Yacht Thailand | Luxury Charter | Full Crew",
            images: [
              "/photos/properties/Yacht Thailand Sea D/Sun Deck WEB-12.jpg",
              "/photos/properties/Yacht Thailand Sea D/Bow WEB-1.jpg",
              "/photos/properties/Yacht Thailand Sea D/Bow WEB-1.jpg"
            ],
            guests: 10,
            bedrooms: 5,
            beds: 8,
            bathrooms: 6,
            priceRange: "Weekly Rate | 170,000 - 210,000 USD",
            location: "Phuket, Thailand",
            description: "Experience the height of luxury aboard our 100-foot super yacht in the stunning waters of Thailand. With a full crew including captain, chef, and stewards, explore the breathtaking islands and beaches of the Andaman Sea in complete comfort.",
            features: [
              "Full Professional Crew",
              "Private Chef",
              "Master Suite",
              "Water Sports Equipment",
              "Alfresco Dining",
              "Jacuzzi",
              "Stabilizers",
              "Air Conditioning Throughout"
            ],
            highlights: [
              "Explore Thailand by Sea",
              "Full Professional Crew",
              "All-Inclusive Experience",
              "Ultimate Luxury Adventure"
            ],
            link: "/worldwide-listings/super-yacht-thailand",
            contactLink: "/contact",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            country: "thailand"
          },
          {
            id: "punta-mita---casa-juntos",
            name: "Punta Mita - Casa Juntos | Beachfront | Full Staff",
            images: [
              "/photos/properties/Punta Mita/242608_2093 copy 2.jpg",
              "/photos/properties/Punta Mita/242608_2031 copy.jpg",
              "/photos/properties/Punta Mita/242608_2031 copy.jpg"
            ],
            guests: 12,
            bedrooms: 6,
            bathrooms: 6.5,
            priceRange: "$3,000-$7,000 per night",
            location: "Punta Mita, Mexico",
            description: "Located within the exclusive Punta Mita resort community, Casa Juntos is a stunning beachfront villa offering panoramic Pacific Ocean views and direct beach access. With full staff including private chef, this luxury retreat provides the ultimate Mexican Riviera experience.",
            features: [
              "Direct Beach Access",
              "Infinity Pool",
              "Full Staff Including Chef",
              "Golf Club Access",
              "Indoor/Outdoor Living",
              "Home Theater",
              "Fully Equipped Gym",
              "Ocean-View Master Suite"
            ],
            highlights: [
              "Private Beachfront",
              "Full Staff with Chef",
              "Exclusive Resort Access",
              "Spectacular Ocean Views"
            ],
            link: "/worldwide-listings/punta-mita---casa-juntos",
            contactLink: "/contact",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            country: "mexico"
          },
          {
            id: "hood-river-luxury-home",
            name: "Hood River Luxury Home",
            images: [
              "/photos/properties/hood-river-luxury-home/Interior 3.jpg",
              "/photos/properties/hood-river-luxury-home/Exterior 1.jpg",
              "/photos/properties/hood-river-luxury-home/Exterior 1.jpg"
            ],
            guests: 10,
            bedrooms: 4,
            bathrooms: 3.5,
            priceRange: "$800-$1,200 per night",
            location: "Hood River, Oregon",
            description: "This luxury home in Hood River, Oregon, offers breathtaking views of the Columbia River Gorge. Features include a private hot tub, sauna, and modern amenities.",
            features: [
              "Private Hot Tub",
              "Sauna",
              "Mountain Views",
              "Modern Amenities",
              "Gourmet Kitchen",
              "Outdoor Deck",
              "High-End Finishes",
              "Fireplace"
            ],
            highlights: [
              "Exclusive Location",
              "Luxury Design",
              "Private Hot Tub",
              "Sauna"
            ],
            link: "/worldwide-listings/hood-river-luxury-home",
            contactLink: "/contact",
            isPetFriendly: false,
            isSkiInSkiOut: false,
            country: "usa"
          },
        ],
      },
    ];
