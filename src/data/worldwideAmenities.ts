/** Amenity highlights for standalone worldwide / vancouver listing pages */
export const worldwideListingAmenities: Record<string, string[]> = {
  "mykonos-crystal-villa": [
    "Private luxury estate",
    "Infinity pool",
    "Sea views",
    "10 bedrooms",
    "5 minutes from Mykonos Town",
    "Traditional Cycladic architecture",
  ],
  "bedora-place": [
    "West Vancouver ocean views",
    "5 bedrooms, 10 guests",
    "Games room with pool table",
    "Indoor and outdoor fireplaces",
    "Steam shower",
    "Garage parking",
  ],
  "cotswolds-uk-soho-farm-house": [
    "4 minutes from Soho Farmhouse",
    "Outdoor heated pool",
    "Private tennis court",
    "Air conditioning",
    "Hot tub, sauna & cold plunge",
    "Pets welcome (max 2 dogs)",
    "Main house + separate suite",
  ],
  "helios-estate-mykonos": [
    "Helios Estate Mykonos",
    "Luxury villa",
    "Sea views",
    "Private estate",
    "Ideal for large groups",
  ],
  "hood-river-luxury-home": [
    "Columbia River Gorge",
    "Luxury home",
    "Mountain & river views",
    "Premium finishes",
    "Pacific Northwest escape",
  ],
  "punta-mita---casa-juntos": [
    "Punta Mita resort",
    "Ocean views",
    "Luxury villa",
    "Beach club access",
    "Private staffed estate",
  ],
  "santorini-greece-villa-eclipse": [
    "Santorini caldera views",
    "Infinity pool",
    "5 bedrooms",
    "Private chef available",
    "Multiple terraces",
    "Five-star services",
  ],
  "super-yacht-thailand": [
    "130-ft motor yacht",
    "8-member crew",
    "VIP cabins & suites",
    "Water toys & wake boats",
    "Gym & main salon",
    "Thailand & SE Asia cruising",
  ],
  "villa-oineas-greece-mykonos": [
    "Mykonos vineyard estate",
    "Heated infinity pool",
    "Tennis court",
    "Total privacy",
    "Panoramic views",
    "Five-star services",
  ],
  "villa-rosabella-mykonos": [
    "Mykonos luxury villa",
    "Sea views",
    "Private pool",
    "Estate grounds",
    "Ideal for groups",
  ],
  "vancouver-house-corner-unit-30th-floor": [
    "Yaletown tower suite",
    "City and mountain views",
    "200 sq ft patio",
    "Pool, hot tub, sauna, and gym",
    "Free parking",
    "Walk to Seawall and SkyTrain",
  ],
};

export function getWorldwideAmenities(pageKey: string): string[] {
  return worldwideListingAmenities[pageKey] ?? [];
}
