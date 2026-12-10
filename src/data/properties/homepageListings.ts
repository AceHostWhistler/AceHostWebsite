import { isHiddenFromBlogs } from "@/data/blog/hiddenFromBlogs";
import {
  CONDO_IDS,
  TOWNHOME_IDS,
  isWhistlerAreaLocation,
  propertyCategories,
  type PropertyFeature,
} from "./catalog";
import { getPropertyListingPath } from "./listingPath";

/** Card shape used by the homepage property grid. */
export interface HomepageListing {
  id: string;
  name: string;
  image: string;
  guests: number | string;
  bedrooms: number | null;
  beds?: number | null;
  bathrooms: number | null;
  priceRange?: string;
  winterPrice?: string;
  holidayPrice?: string;
  /** Neighbourhood or building label shown on property cards. */
  location: string;
  /** Filter bucket for homepage tabs (`whistler` vs worldwide). */
  locationFilter: string;
  link: string;
  airbnbLink?: string;
  contactLink?: string;
  isPetFriendly?: boolean;
  isSkiInSkiOut?: boolean;
}

/** Homepage display order, ids must exist in the property catalog. */
export const HOMEPAGE_PROPERTY_ORDER: readonly string[] = [
  "luxury-ski-in-ski-out-7-bedroom-kadenwood",
  "chalet-la-forja",
  "timbervue-luxury-ski-in-ski-out-kadenwood",
  "two-cedars",
  "panoramic-estate",
  "slopeside-villa",
  "heron-views-whistler",
  "falcon-blueberry-drive",
  "pinnacle-ridge-23",
  "luxury-6-bedroom-blueberry",
  "luxe-5-bed-scandinave-retreat",
  "bluffs-unit-8",
  "woodrun-2-bed",
  "alpine-escape-ski-in-out-whistler-village",
  "valhalla-unit-33-village",
  "whistler-village-penthouse-3-bdr",
  "whistler-village-penthouse",
  "rare-3-bedroom-whistler-village",
  "golf-course-views",
  "scandinavian-mountainside-retreat-pemberton-meadows-50-acres",
  "ravens-nest",
  "the-nest",
  "snow-pine",
  "wedge-mountain-lodge-spa",
  "whispering-pines",
  "marquise-2-bed",
  "ski-in-ski-out-walk-to-lifts-2-bed",
  "whistler-village-views-luxury-2-5-bedroom",
  "luxury-3-bed-stunning-views",
  "bedora-place",
  "cotswolds-uk-soho-farm-house",
  "santorini-greece-villa-eclipse",
  "villa-oineas-greece-mykonos",
  "helios-estate-mykonos",
  "villa-rosabella-mykonos",
  "super-yacht-thailand",
  "mykonos-crystal-villa",
  "punta-mita---casa-juntos",
  "cozy-lakefront-whistler-condo",
  "hood-river-luxury-home",
  "vancouver-house-corner",
  "bluffs-unit-4",
  "squamish-retreat",
  "eagle-lodge-main-village-condo",
  "northlands-walk-to-village-slopes-luxury-4-bed",
  "cascade-lodge-615",
  "cascade-lodge-514",
  "greyhawk-2-bedroom-whistler-village",
  "snowberry-ski-in-blackcomb-benchlands",
  "hotel-booking-assistance",
];

/** Sort property cards to match homepage / properties page display order. */
export function sortPropertiesByDisplayOrder<T extends { id: string }>(
  properties: T[]
): T[] {
  const orderIndex = new Map(
    HOMEPAGE_PROPERTY_ORDER.map((id, index) => [id, index])
  );
  return [...properties].sort((a, b) => {
    const aIndex = orderIndex.get(a.id) ?? Number.MAX_SAFE_INTEGER;
    const bIndex = orderIndex.get(b.id) ?? Number.MAX_SAFE_INTEGER;
    return aIndex - bIndex;
  });
}

function getCatalogPropertyMap(): Map<string, PropertyFeature> {
  const map = new Map<string, PropertyFeature>();
  for (const category of propertyCategories) {
    for (const property of category.properties) {
      if (!map.has(property.id)) {
        map.set(property.id, property);
      }
    }
  }
  return map;
}

function toHomepageListing(property: PropertyFeature): HomepageListing {
  return {
    id: property.id,
    name: property.name,
    image: property.images[0] ?? "",
    guests: property.guests,
    bedrooms: property.bedrooms,
    beds: property.beds ?? undefined,
    bathrooms: property.bathrooms,
    priceRange: property.priceRange,
    winterPrice: property.winterPrice,
    holidayPrice: property.holidayPrice,
    location: property.location,
    locationFilter: isWhistlerAreaLocation(property.location)
      ? "whistler"
      : property.location,
    link: getPropertyListingPath(property),
    airbnbLink: property.airbnbLink,
    contactLink: property.contactLink,
    isPetFriendly: property.isPetFriendly,
    isSkiInSkiOut: property.isSkiInSkiOut,
  };
}

/** Homepage property cards derived from the shared catalog. */
export function getHomepageListings(): HomepageListing[] {
  const byId = getCatalogPropertyMap();
  return HOMEPAGE_PROPERTY_ORDER.flatMap((id) => {
    const property = byId.get(id);
    if (!property) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`Homepage property id not found in catalog: ${id}`);
      }
      return [];
    }
    return [toHomepageListing(property)];
  });
}

/** Whistler condos and townhomes shown on the properties page, in display order. */
export function getWhistlerCondoAndTownhomeProperties(): PropertyFeature[] {
  const byId = getCatalogPropertyMap();
  const ids = new Set([...TOWNHOME_IDS, ...CONDO_IDS]);
  const properties = [...ids]
    .map((id) => byId.get(id))
    .filter((property): property is PropertyFeature => {
      if (!property) return false;
      return isWhistlerAreaLocation(property.location);
    });
  return sortPropertiesByDisplayOrder(properties);
}

/** Same as the properties-page condo list, minus homes that should not appear in blogs. */
export function getWhistlerCondoAndTownhomePropertiesForBlogs(): PropertyFeature[] {
  return getWhistlerCondoAndTownhomeProperties().filter(
    (property) => !isHiddenFromBlogs(property)
  );
}
