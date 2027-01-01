/**
 * Shared image metadata for optimized responsive site photography.
 *
 * EVERY optimized photo must have an entry here: `getResponsiveImageDimensions`
 * throws without one, and a throw inside a client-rendered route view takes the
 * whole page down with it (this is how /contact and /bn/contact went blank —
 * the hero was added without its height). verify-build.ts scans src/ and
 * scripts/ for `-640/-960/-1200.webp|avif` references and fails when a name is
 * missing, so the next photo cannot ship without one.
 */
export const RESPONSIVE_IMAGE_HEIGHTS: Readonly<Record<string, number>> = {
  "home_visa_checklist": 900,
  "home_application_help": 675,
  "home_trip_budget": 789,
  "home_flights_gate": 800,
  "cheap_flights_dhaka_20261227": 675,
  "halal_china_japan_asia_20261227": 675,
  "travel_affiliate_experiment_20261227": 675,
  "travel_offers_checklist_20261227": 675,
  "dual_currency_card_bangladesh_20261227": 675,
  "pakistan_evisa_islamabad_20261227": 675,
  "evisa_service_review_20261227": 675,
  "uae_golden_visa_20261227": 675,
  "nepal_thailand_first_trip_20261227": 675,
  "coxs_bazar_guide_20261227": 675,
  "kathmandu_coxs_bazar_route_20261227": 675,
  "airport_codes_directory_20261227": 675,
  "chattogram_dubai_flights_20261227": 675,
  "travel_creator_resources_20261227": 675,
  "bangkok_halal_food_20261227": 675,
  "bangkok_day_trips_20261227": 675,
  "dubai_umrah_combo_20261227": 675,
  "abu_dhabi_corniche_20261227": 675,
  "passport_travel_history_20261227": 675,
  "travel_stories_income_20261227": 675,
  "uk_saudi_route_20261227": 675,
  "uk_dhaka_diaspora_20261227": 675,
  "uk_umrah_visa_routes_20261227": 675,
  "uk_brp_documents_20261227": 675,
  "about_hero_concourse_20261117": 670,
  "about_mid_desk_20261117": 896,
  "airport_departure_board_delay_claim_1790520824658": 670,
  "destination_dubai_hero_20261101": 670,
  "destination_italy_hero_20261101": 670,
  "destination_london_hero_20261101": 670,
  "destination_malaysia_hero_20261101": 670,
  "destination_maldives_hero_20261101": 670,
  "destination_nepal_hero_20261101": 670,
  "destination_new_york_hero_20261101": 670,
  "destination_kashmir_hero_20261119": 670,
  "destination_japan_fuji": 670,
  "destination_egypt_pyramids_20270101": 670,
  "destination_paris_hero_20261101": 670,
  "destination_singapore_hero_20261101": 670,
  "destination_thailand_hero_20261101": 670,
  "ayutthaya_wat_phra_si_sanphet_chedis_1791427300000": 1054,
  "bangkok_destination_1781544149435": 655,
  "bangkok_medical_hospital_lobby_1790520775439": 670,
  "bangkok_wat_arun_chao_phraya_1790486821534": 670,
  "bangladesh_epassport_biometric_desk_1790520813052": 670,
  "bdt_travel_concierge_voucher_1790486777146": 670,
  "blog_editorial_hero_banner_1790429994056": 670,
  "chefchaouen_blue_fountain_alley_1791427400000": 1063,
  "clouds_boat_hero_1781438671378": 670,
  "contact_support_desk_agent_1791600000000": 670,
  "coxs_bazar_sunrise_1781620718331": 670,
  "airport_apron_unbranded_20261227": 675,
  "dhaka_kolkata_benapole_border_train_1791500000000": 670,
  "dubai_destination_1781544180311": 655,
  "dubai_skyline_burj_twilight_1790485747967": 670,
  "flights_heathrow_b747_takeoff_20261101": 670,
  "haramain_bullet_train_1790484312808": 896,
  "hotel_guide_guest_room_20261101": 670,
  "hotel_directory_hero_20261112": 498,
  "hotels_london_marylebone_exterior_20261101": 1200,
  "havana_gran_teatro_classic_cars_1791427200000": 1072,
  "ihram_preparation_set_1790484426740": 896,
  "islamic_banking_card_makkah_1790486749439": 670,
  "jeddah_airport_terminal_1790484400414": 896,
  "kl_destination_1781544164707": 655,
  "kuala_lumpur_petronas_twilight_1790486835902": 670,
  "madinah_courtyard_umbrellas_1790484340720": 896,
  "madinah_green_dome_1790484369923": 896,
  "makkah_halal_cuisine_1790484456326": 896,
  "maldives_destination_1790387286896": 896,
  "masjid_nabawi_arches_1790484388265": 896,
  "mina_hajj_tents_1790484325661": 896,
  "mina_tent_city_arafah_dawn_1791000100000": 670,
  "tawaf_mataf_kaaba_circuits_1791000000000": 670,
  "nepal_destination_1781544132297": 655,
  "paris_louvre_london_landmarks_1790485782111": 670,
  "pos_card_terminal_currency_1790486792551": 670,
  "putrajaya_pink_mosque_malaysia_1790485770212": 670,
  "quba_mosque_taif_ziyarah_1790485732985": 670,
  "ramadan_makkah_night_1790484415220": 896,
  "rfcd_foreign_currency_banking_1790486762760": 670,
  "saudi_stopover_aircraft_1790484351784": 896,
  "sheikh_zayed_grand_mosque_1790485758750": 670,
  "singapore_destination_1790387270177": 896,
  "singapore_mrt_gardens_bay_1790520762227": 670,
  "sri_lanka_nine_arch_train_1790520800518": 670,
  "travel_esim_smartphone_insurance_1790520786938": 670,
  "traveller_phone_street_ugc_1792483200000": 675,
  "umrah_makkah_haram_guide_1790430007679": 896,
  "makkah_walking_time_20261108": 800,
  "sector_tiers_clockwise_20261108": 800,
  "madinah_plaza_sides_20261108": 800,
  "shuttle_terminal_evening_20261108": 800,
  "haramain_platform_20261108": 800,
  "family_room_access_20261108": 800,
  "hotel_cluster_pillar_20261108": 800,
  "uk_umrah_hajj_guide_20261112": 800,
  "uk_umrah_esim_20261229": 800,
  "umrah_family_young_children_20261231": 800,
  "airalo_vs_stc_makkah_esim_20261230": 800,
  "uk_umrah_packages_atol_20261112": 800,
  "madinah_first_uk_20261118": 800,
  "ramadan_umrah_uk_20261117": 800,
  "hajj_2027_uk_20261116": 800,
  "uk_saudi_flights_20261114": 800,
  "uk_umrah_visa_20261114": 800,
  "uk_hub_hero_20261214": 675,
  "nusuk_gate_permit_20261108": 800,
  "uk_umrah_nusuk_permit_20261231": 800,
  "ural_hero_bg_1781543111624": 670,
  "visa_changi_immigration_20261101": 670,
  "visa_directory_hero_20261112": 500,
  "partners_hero_20261117": 675,
  "visas_hero_20261117": 675,
  "zamzam_ajwa_dates_1790484440926": 896,
  "uae_blue_visa_environment_20261227": 800,
  "uae_green_visa_freelancer_20261227": 800,
  "uae_retirement_jobseeker_20261227": 800,
};

const RESPONSIVE_IMAGE_WIDTH = 1200;

/**
 * The responsive breakpoints generated by scripts/optimize-images-production.sh.
 * 960w was added because the old 640/1200 pair left a gap exactly where most
 * traffic sits: a DPR-2 phone (390 CSS px → ~780 device px) and any tablet both
 * resolved to the 1200w file. With 960w in the set they download ~35% fewer
 * bytes for the same perceived quality.
 */
export const RESPONSIVE_IMAGE_BREAKPOINTS = [640, 960, 1200] as const;

/**
 * Build the `srcset`/`imagesrcset` value for a `-1200.webp` URL across every
 * generated breakpoint. Single source of truth: used by React (`getResponsiveImageProps`)
 * AND by scripts/prerender.ts when it rewrites the LCP `<link rel="preload">`
 * of all ~155 prerendered routes. Adding a breakpoint here updates both, which
 * is the whole point — the 2026-10 Google Fonts incident happened because one
 * copy of a value drifted from another.
 *
 * NOTE: index.html carries a hand-written copy of this string for the SPA
 * shell (static HTML cannot import TS). Keep it in sync; verify-build.ts
 * asserts that all three agree.
 */
export function buildResponsiveSrcSet(
  src1200: string,
  ext: "webp" | "avif" = "webp",
): string {
  return RESPONSIVE_IMAGE_BREAKPOINTS.map(
    (w) => `${src1200.replace(/-1200\.webp$/, `-${w}.${ext}`)} ${w}w`,
  ).join(", ");
}

export interface ResponsiveImageProps {
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
}

/**
 * Normalise a photo URL to its 1200px canonical form and look up the intrinsic
 * dimensions used for `width`/`height` (which is what reserves space before the
 * image loads). Shared by `getResponsiveImageProps` and the `<ResponsiveImage>`
 * component so the dimension table has exactly one reader.
 */
export function getResponsiveImageDimensions(source: string): {
  src: string;
  width: number;
  height: number;
} {
  const src = source.replace(/-640\.webp$/, "-1200.webp");
  const baseName = src.split("/").pop()?.replace(/-1200\.webp$/, "") ?? "";
  const height = RESPONSIVE_IMAGE_HEIGHTS[baseName];
  if (!height) {
    throw new Error(`Missing intrinsic dimensions for optimized image: ${baseName}`);
  }

  return { src, width: RESPONSIVE_IMAGE_WIDTH, height };
}

/**
 * Return matching 640px/960px/1200px WebP sources and the 1200px file's
 * intrinsic dimensions. Keeping width and height in markup reserves the
 * correct space before the image loads; callers choose loading/fetch-priority
 * per context.
 *
 * Since the AVIF rollout this is the WebP-only path used by non-React callers
 * (scripts/prerender.ts builds the LCP preload from it) and by tests. React
 * call sites use `<ResponsiveImage>` in src/components/ResponsiveImage.tsx,
 * which wraps both formats in a <picture>. Do not add new call sites here.
 */
export function getResponsiveImageProps(
  source: string,
  sizes = "100vw",
): ResponsiveImageProps {
  const { src, width, height } = getResponsiveImageDimensions(source);

  return {
    src,
    srcSet: buildResponsiveSrcSet(src),
    sizes,
    width,
    height,
  };
}
