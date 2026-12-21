/**
 * Writeup content for each listing page, keyed by slug. Server-only: the
 * listing page loads it in getStaticProps and passes the one home's writeup
 * as props, so the browser never downloads the others. Mirrors the
 * details/<slug>.tsx components in index.ts.
 */
import type { ListingWriteupContent } from "@/components/listingWriteup";
import w_alpine_escape_ski_in_out_whistler_village from "./writeups/alpine-escape-ski-in-out-whistler-village";
import w_bluffs_unit_4_taluswood from "./writeups/bluffs-unit-4-taluswood";
import w_bluffs_unit_8_taluswood from "./writeups/bluffs-unit-8-taluswood";
import w_cascade_lodge_514_luxe_mountain_view_studio from "./writeups/cascade-lodge-514-luxe-mountain-view-studio";
import w_cascade_lodge_615_premium_view from "./writeups/cascade-lodge-615-premium-view";
import w_cedarhof_kadenwood from "./writeups/cedarhof-kadenwood";
import w_chalet_la_forja_kadenwood from "./writeups/chalet-la-forja-kadenwood";
import w_cozy_lakefront_whistler_condo_mountain_view from "./writeups/cozy-lakefront-whistler-condo-mountain-view";
import w_dream_log_chalet_5_bedroom_4_bath_creekside from "./writeups/dream-log-chalet-5-bedroom-4-bath-creekside";
import w_eagle_lodge_main_village_condo from "./writeups/eagle-lodge-main-village-condo";
import w_falcon_blueberry_drive from "./writeups/falcon-blueberry-drive";
import w_golf_course_views_luxury_4_bed_whistler_village from "./writeups/golf-course-views-luxury-4-bed-whistler-village";
import w_greyhawk_2_bedroom_whistler_village from "./writeups/greyhawk-2-bedroom-whistler-village";
import w_heron_views_whistler_village from "./writeups/heron-views-whistler-village";
import w_hygge_chalet from "./writeups/hygge-chalet";
import w_luxe_5_bed_scandinave_retreat from "./writeups/luxe-5-bed-scandinave-retreat";
import w_luxe_cozy_3_bed_whistler_village from "./writeups/luxe-cozy-3-bed-whistler-village";
import w_luxury_3_bed_stunning_views from "./writeups/luxury-3-bed-stunning-views";
import w_luxury_6_bedroom_whistler_village_blueberry from "./writeups/luxury-6-bedroom-whistler-village-blueberry";
import w_luxury_ski_in_ski_out_7_bedroom_kadenwood from "./writeups/luxury-ski-in-ski-out-7-bedroom-kadenwood";
import w_marquise_2_bed_ski_in_ski_out from "./writeups/marquise-2-bed-ski-in-ski-out";
import w_northlands_walk_to_village_slopes_luxury_4_bed from "./writeups/northlands-walk-to-village-slopes-luxury-4-bed";
import w_panoramic_estate_kadenwood from "./writeups/panoramic-estate-kadenwood";
import w_pinnacle_ridge_23 from "./writeups/pinnacle-ridge-23";
import w_rare_3_bedroom_whistler_village_walk_to_hill from "./writeups/rare-3-bedroom-whistler-village-walk-to-hill";
import w_ravens_nest_ski_in_ski_out_views from "./writeups/ravens-nest-ski-in-ski-out-views";
import w_scandinavian_mountainside_retreat_pemberton_meadows_50_acres from "./writeups/scandinavian-mountainside-retreat-pemberton-meadows-50-acres";
import w_ski_in_ski_out_walk_to_lifts_2_bed from "./writeups/ski-in-ski-out-walk-to-lifts-2-bed";
import w_slopeside_villa_kadenwood from "./writeups/slopeside-villa-kadenwood";
import w_snow_pine from "./writeups/snow-pine";
import w_snowberry_ski_in_blackcomb_benchlands from "./writeups/snowberry-ski-in-blackcomb-benchlands";
import w_squamish_retreat_with_the_best_view from "./writeups/squamish-retreat-with-the-best-view";
import w_the_nest_ski_in_ski_out from "./writeups/the-nest-ski-in-ski-out";
import w_timbervue_luxury_ski_in_ski_out_kadenwood from "./writeups/timbervue-luxury-ski-in-ski-out-kadenwood";
import w_two_cedars_kadenwood from "./writeups/two-cedars-kadenwood";
import w_valhalla_unit_33_village from "./writeups/valhalla-unit-33-village";
import w_wedge_mountain_lodge_spa from "./writeups/wedge-mountain-lodge-spa";
import w_whispering_pines_ski_in_ski_out from "./writeups/whispering-pines-ski-in-ski-out";
import w_whistler_village_penthouse from "./writeups/whistler-village-penthouse";
import w_whistler_village_penthouse_3_bdr_walk_to_ski from "./writeups/whistler-village-penthouse-3-bdr-walk-to-ski";
import w_whistler_village_views_luxury_2_5_bedroom from "./writeups/whistler-village-views-luxury-2-5-bedroom";
import w_woodrun_2_bed from "./writeups/woodrun-2-bed";

export const listingWriteups: Record<string, ListingWriteupContent> = {
  "alpine-escape-ski-in-out-whistler-village": w_alpine_escape_ski_in_out_whistler_village,
  "bluffs-unit-4-taluswood": w_bluffs_unit_4_taluswood,
  "bluffs-unit-8-taluswood": w_bluffs_unit_8_taluswood,
  "cascade-lodge-514-luxe-mountain-view-studio": w_cascade_lodge_514_luxe_mountain_view_studio,
  "cascade-lodge-615-premium-view": w_cascade_lodge_615_premium_view,
  "cedarhof-kadenwood": w_cedarhof_kadenwood,
  "chalet-la-forja-kadenwood": w_chalet_la_forja_kadenwood,
  "cozy-lakefront-whistler-condo-mountain-view": w_cozy_lakefront_whistler_condo_mountain_view,
  "dream-log-chalet-5-bedroom-4-bath-creekside": w_dream_log_chalet_5_bedroom_4_bath_creekside,
  "eagle-lodge-main-village-condo": w_eagle_lodge_main_village_condo,
  "falcon-blueberry-drive": w_falcon_blueberry_drive,
  "golf-course-views-luxury-4-bed-whistler-village": w_golf_course_views_luxury_4_bed_whistler_village,
  "greyhawk-2-bedroom-whistler-village": w_greyhawk_2_bedroom_whistler_village,
  "heron-views-whistler-village": w_heron_views_whistler_village,
  "hygge-chalet": w_hygge_chalet,
  "luxe-5-bed-scandinave-retreat": w_luxe_5_bed_scandinave_retreat,
  "luxe-cozy-3-bed-whistler-village": w_luxe_cozy_3_bed_whistler_village,
  "luxury-3-bed-stunning-views": w_luxury_3_bed_stunning_views,
  "luxury-6-bedroom-whistler-village-blueberry": w_luxury_6_bedroom_whistler_village_blueberry,
  "luxury-ski-in-ski-out-7-bedroom-kadenwood": w_luxury_ski_in_ski_out_7_bedroom_kadenwood,
  "marquise-2-bed-ski-in-ski-out": w_marquise_2_bed_ski_in_ski_out,
  "northlands-walk-to-village-slopes-luxury-4-bed": w_northlands_walk_to_village_slopes_luxury_4_bed,
  "panoramic-estate-kadenwood": w_panoramic_estate_kadenwood,
  "pinnacle-ridge-23": w_pinnacle_ridge_23,
  "rare-3-bedroom-whistler-village-walk-to-hill": w_rare_3_bedroom_whistler_village_walk_to_hill,
  "ravens-nest-ski-in-ski-out-views": w_ravens_nest_ski_in_ski_out_views,
  "scandinavian-mountainside-retreat-pemberton-meadows-50-acres": w_scandinavian_mountainside_retreat_pemberton_meadows_50_acres,
  "ski-in-ski-out-walk-to-lifts-2-bed": w_ski_in_ski_out_walk_to_lifts_2_bed,
  "slopeside-villa-kadenwood": w_slopeside_villa_kadenwood,
  "snow-pine": w_snow_pine,
  "snowberry-ski-in-blackcomb-benchlands": w_snowberry_ski_in_blackcomb_benchlands,
  "squamish-retreat-with-the-best-view": w_squamish_retreat_with_the_best_view,
  "the-nest-ski-in-ski-out": w_the_nest_ski_in_ski_out,
  "timbervue-luxury-ski-in-ski-out-kadenwood": w_timbervue_luxury_ski_in_ski_out_kadenwood,
  "two-cedars-kadenwood": w_two_cedars_kadenwood,
  "valhalla-unit-33-village": w_valhalla_unit_33_village,
  "wedge-mountain-lodge-spa": w_wedge_mountain_lodge_spa,
  "whispering-pines-ski-in-ski-out": w_whispering_pines_ski_in_ski_out,
  "whistler-village-penthouse": w_whistler_village_penthouse,
  "whistler-village-penthouse-3-bdr-walk-to-ski": w_whistler_village_penthouse_3_bdr_walk_to_ski,
  "whistler-village-views-luxury-2-5-bedroom": w_whistler_village_views_luxury_2_5_bedroom,
  "woodrun-2-bed": w_woodrun_2_bed,
};
