export const PROPERTY_CATEGORY_FILTERS = [
  { id: "all", label: "All Properties" },
  { id: "whistler", label: "Whistler All Properties" },
  { id: "homes", label: "Whistler Homes" },
  { id: "townhomes", label: "Whistler Townhomes" },
  { id: "condos", label: "Whistler Condos" },
  { id: "pets", label: "Whistler Pet Friendly" },
  { id: "skiinout", label: "Whistler Ski in Ski out" },
  { id: "worldwide", label: "Worldwide" },
] as const;

export type PropertyCategoryFilterId =
  (typeof PROPERTY_CATEGORY_FILTERS)[number]["id"];

export const PROPERTY_OPTIONS_ID = "property-options";

export function propertyCategoryHref(
  id: PropertyCategoryFilterId,
  options?: { scrollToOptions?: boolean }
) {
  const path = `/properties?category=${id}`;
  return options?.scrollToOptions ? `${path}#${PROPERTY_OPTIONS_ID}` : path;
}
