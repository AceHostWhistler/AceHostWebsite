/**
 * Listing metadata only (titles, SEO, header counts, fallback photos): no
 * writeups or page components. Code that runs in the browser (social share
 * tags, property cards, blog cards) reads listings from here so a page does
 * not ship every home's copy in its JavaScript. Keep in step with index.ts:
 * the listing pages fail the build if a slug is missing here.
 */
import cascade_lodge_514_luxe_mountain_view_studioMeta from "./meta/cascade-lodge-514-luxe-mountain-view-studio";
import cascade_lodge_615_premium_viewMeta from "./meta/cascade-lodge-615-premium-view";
import alpine_escape_ski_in_out_whistler_villageMeta from "./meta/alpine-escape-ski-in-out-whistler-village";
import bluffs_unit_4_taluswoodMeta from "./meta/bluffs-unit-4-taluswood";
import bluffs_unit_8_taluswoodMeta from "./meta/bluffs-unit-8-taluswood";
import cedarhof_kadenwoodMeta from "./meta/cedarhof-kadenwood";
import chalet_la_forja_kadenwoodMeta from "./meta/chalet-la-forja-kadenwood";
import cozy_lakefront_whistler_condo_mountain_viewMeta from "./meta/cozy-lakefront-whistler-condo-mountain-view";
import dream_log_chalet_5_bedroom_4_bath_creeksideMeta from "./meta/dream-log-chalet-5-bedroom-4-bath-creekside";
import eagle_lodge_main_village_condoMeta from "./meta/eagle-lodge-main-village-condo";
import falcon_blueberry_driveMeta from "./meta/falcon-blueberry-drive";
import golf_course_views_luxury_4_bed_whistler_villageMeta from "./meta/golf-course-views-luxury-4-bed-whistler-village";
import greyhawk_2_bedroom_whistler_villageMeta from "./meta/greyhawk-2-bedroom-whistler-village";
import heron_views_whistler_villageMeta from "./meta/heron-views-whistler-village";
import hygge_chaletMeta from "./meta/hygge-chalet";
import luxe_5_bed_scandinave_retreatMeta from "./meta/luxe-5-bed-scandinave-retreat";
import luxe_cozy_3_bed_whistler_villageMeta from "./meta/luxe-cozy-3-bed-whistler-village";
import luxury_3_bed_stunning_viewsMeta from "./meta/luxury-3-bed-stunning-views";
import luxury_6_bedroom_whistler_village_blueberryMeta from "./meta/luxury-6-bedroom-whistler-village-blueberry";
import luxury_ski_in_ski_out_7_bedroom_kadenwoodMeta from "./meta/luxury-ski-in-ski-out-7-bedroom-kadenwood";
import marquise_2_bed_ski_in_ski_outMeta from "./meta/marquise-2-bed-ski-in-ski-out";
import northlands_walk_to_village_slopes_luxury_4_bedMeta from "./meta/northlands-walk-to-village-slopes-luxury-4-bed";
import panoramic_estate_kadenwoodMeta from "./meta/panoramic-estate-kadenwood";
import pinnacle_ridge_23Meta from "./meta/pinnacle-ridge-23";
import rare_3_bedroom_whistler_village_walk_to_hillMeta from "./meta/rare-3-bedroom-whistler-village-walk-to-hill";
import ravens_nest_ski_in_ski_out_viewsMeta from "./meta/ravens-nest-ski-in-ski-out-views";
import scandinavian_mountainside_retreat_pemberton_meadows_50_acresMeta from "./meta/scandinavian-mountainside-retreat-pemberton-meadows-50-acres";
import ski_in_ski_out_walk_to_lifts_2_bedMeta from "./meta/ski-in-ski-out-walk-to-lifts-2-bed";
import slopeside_villa_kadenwoodMeta from "./meta/slopeside-villa-kadenwood";
import snow_pineMeta from "./meta/snow-pine";
import snowberry_ski_in_blackcomb_benchlandsMeta from "./meta/snowberry-ski-in-blackcomb-benchlands";
import squamish_retreat_with_the_best_viewMeta from "./meta/squamish-retreat-with-the-best-view";
import the_nest_ski_in_ski_outMeta from "./meta/the-nest-ski-in-ski-out";
import timbervue_luxury_ski_in_ski_out_kadenwoodMeta from "./meta/timbervue-luxury-ski-in-ski-out-kadenwood";
import two_cedars_kadenwoodMeta from "./meta/two-cedars-kadenwood";
import valhalla_unit_33_villageMeta from "./meta/valhalla-unit-33-village";
import wedge_mountain_lodge_spaMeta from "./meta/wedge-mountain-lodge-spa";
import whispering_pines_ski_in_ski_outMeta from "./meta/whispering-pines-ski-in-ski-out";
import woodrun_2_bedMeta from "./meta/woodrun-2-bed";
import whistler_village_penthouseMeta from "./meta/whistler-village-penthouse";
import whistler_village_penthouse_3_bdr_walk_to_skiMeta from "./meta/whistler-village-penthouse-3-bdr-walk-to-ski";
import whistler_village_views_luxury_2_5_bedroomMeta from "./meta/whistler-village-views-luxury-2-5-bedroom";

import type { ListingData } from "./types";
import { filterListingPhotos } from "@/lib/listingPhotoFilter";

export const listingMetas: Record<string, ListingData> = {
  "alpine-escape-ski-in-out-whistler-village": alpine_escape_ski_in_out_whistler_villageMeta,
  "bluffs-unit-4-taluswood": bluffs_unit_4_taluswoodMeta,
  "bluffs-unit-8-taluswood": bluffs_unit_8_taluswoodMeta,
  "cascade-lodge-514-luxe-mountain-view-studio": cascade_lodge_514_luxe_mountain_view_studioMeta,
  "cascade-lodge-615-premium-view": cascade_lodge_615_premium_viewMeta,
  "cedarhof-kadenwood": cedarhof_kadenwoodMeta,
  "chalet-la-forja-kadenwood": chalet_la_forja_kadenwoodMeta,
  "cozy-lakefront-whistler-condo-mountain-view": cozy_lakefront_whistler_condo_mountain_viewMeta,
  "dream-log-chalet-5-bedroom-4-bath-creekside": dream_log_chalet_5_bedroom_4_bath_creeksideMeta,
  "eagle-lodge-main-village-condo": eagle_lodge_main_village_condoMeta,
  "falcon-blueberry-drive": falcon_blueberry_driveMeta,
  "golf-course-views-luxury-4-bed-whistler-village": golf_course_views_luxury_4_bed_whistler_villageMeta,
  "greyhawk-2-bedroom-whistler-village": greyhawk_2_bedroom_whistler_villageMeta,
  "heron-views-whistler-village": heron_views_whistler_villageMeta,
  "hygge-chalet": hygge_chaletMeta,
  "luxe-5-bed-scandinave-retreat": luxe_5_bed_scandinave_retreatMeta,
  "luxe-cozy-3-bed-whistler-village": luxe_cozy_3_bed_whistler_villageMeta,
  "luxury-3-bed-stunning-views": luxury_3_bed_stunning_viewsMeta,
  "luxury-6-bedroom-whistler-village-blueberry": luxury_6_bedroom_whistler_village_blueberryMeta,
  "luxury-ski-in-ski-out-7-bedroom-kadenwood": luxury_ski_in_ski_out_7_bedroom_kadenwoodMeta,
  "marquise-2-bed-ski-in-ski-out": marquise_2_bed_ski_in_ski_outMeta,
  "northlands-walk-to-village-slopes-luxury-4-bed": northlands_walk_to_village_slopes_luxury_4_bedMeta,
  "panoramic-estate-kadenwood": panoramic_estate_kadenwoodMeta,
  "pinnacle-ridge-23": pinnacle_ridge_23Meta,
  "rare-3-bedroom-whistler-village-walk-to-hill": rare_3_bedroom_whistler_village_walk_to_hillMeta,
  "ravens-nest-ski-in-ski-out-views": ravens_nest_ski_in_ski_out_viewsMeta,
  "scandinavian-mountainside-retreat-pemberton-meadows-50-acres": scandinavian_mountainside_retreat_pemberton_meadows_50_acresMeta,
  "ski-in-ski-out-walk-to-lifts-2-bed": ski_in_ski_out_walk_to_lifts_2_bedMeta,
  "slopeside-villa-kadenwood": slopeside_villa_kadenwoodMeta,
  "snow-pine": snow_pineMeta,
  "snowberry-ski-in-blackcomb-benchlands": snowberry_ski_in_blackcomb_benchlandsMeta,
  "squamish-retreat-with-the-best-view": squamish_retreat_with_the_best_viewMeta,
  "the-nest-ski-in-ski-out": the_nest_ski_in_ski_outMeta,
  "timbervue-luxury-ski-in-ski-out-kadenwood": timbervue_luxury_ski_in_ski_out_kadenwoodMeta,
  "two-cedars-kadenwood": two_cedars_kadenwoodMeta,
  "valhalla-unit-33-village": valhalla_unit_33_villageMeta,
  "wedge-mountain-lodge-spa": wedge_mountain_lodge_spaMeta,
  "whispering-pines-ski-in-ski-out": whispering_pines_ski_in_ski_outMeta,
  "whistler-village-penthouse": whistler_village_penthouseMeta,
  "whistler-village-penthouse-3-bdr-walk-to-ski": whistler_village_penthouse_3_bdr_walk_to_skiMeta,
  "whistler-village-views-luxury-2-5-bedroom": whistler_village_views_luxury_2_5_bedroomMeta,
  "woodrun-2-bed": woodrun_2_bedMeta,
};

/** A listing's metadata with its photo list cleaned like getListing() does. */
export function getListingMeta(slug: string): ListingData | undefined {
  const meta = listingMetas[slug];
  if (!meta) return undefined;
  return { ...meta, photos: filterListingPhotos(meta.photos) };
}
