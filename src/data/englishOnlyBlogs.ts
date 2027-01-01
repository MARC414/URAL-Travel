/**
 * Blog slugs that deliberately have **no** Bengali page.
 *
 * A blog post gets a Bengali page if and only if `BENGALI_BLOG_OVERRIDES`
 * (`src/data/bengaliContent.ts`) carries a full Bengali entry for it: title,
 * summary, body and links. The renderer never falls back to the English body on
 * a `/bn/` URL, so "has Bengali copy" and "has a Bengali page" are the same
 * question, asked in one place.
 *
 * That makes this list a *prediction*, not a second source of truth. It exists
 * only because `hasBengaliCounterpart()` runs in the browser before any Bengali
 * data has been loaded, and importing the whole Bengali corpus into
 * `localeRoutes.ts` would pull ~0.5 MB of copy into the initial bundle. The list
 * must therefore equal exactly `published slugs − BENGALI_BLOG_OVERRIDES keys`;
 * `npm run test:blog-locale-gate` computes that difference and fails with the
 * missing or extra slugs, so drift cannot merge.
 *
 * Adding an English-only article:
 *   1. publish it with no `BENGALI_BLOG_OVERRIDES` entry;
 *   2. add its slug here;
 *   3. `npm run test:blog-locale-gate` confirms the two agree.
 *
 * The empty array is a valid state: every published post currently has Bengali
 * copy, so nothing is excluded from `/bn/`.
 */
export const ENGLISH_ONLY_BLOG_SLUGS: readonly string[] = [
  // UK-market connectivity decision: carrier roaming versus a data eSIM, and how
  // a UK number survives it. It cites Apple and the partner's own plan page, and
  // its audience is a UK reader with a UK carrier — the Bengali cluster's
  // eSIM guidance belongs with the Bangladesh-facing Hajj posts (owner ruling,
  // 29 December 2026).
  "uk-umrah-esim-keep-uk-number-saudi-data",
  // UK-market permit walkthrough: Nusuk registration, Masar bookings and the
  // 30-day entry window for UK travellers. Written for UK passport holders;
  // the Bengali cluster keeps its own Hajj/Umrah guidance.
  "uk-umrah-nusuk-permit-booking-2026-27",
  // UK-market visa walkthrough: ETA, e-visa and electronic visa waiver for
  // British citizen passports, citing FCDO entry requirements. English-only per
  // the owner's 19 December 2026 decision (doc 17 row 28); the Bengali page was
  // removed, not translated.
  "uk-passport-umrah-visa-eta-evisa-waiver-step-by-step",
  // UK-market family experience guide: based on one family's recent trip with a
  // five-year-old; English-only for the UK Umrah cluster (owner request, 29 December 2026).
  "umrah-with-young-children-family-trip-notes",
  "mount-fuji-lake-kawaguchiko-day-tour-from-tokyo",
  "uk-muslim-travellers-halal-china-japan-guide",
  // UK-market visa walkthrough: written for UK passport holders, not Bengali
  // readers (owner rule, 13 December 2026).
  "pakistan-evisa-uk-passport-nadra-online-visa-walkthrough",
  // UK-market Kashmir itinerary: FCDO safety warning and NADRA visa rules for
  // UK passport holders; not a Bengali-reader audience (owner rule, 13 December 2026).
  "kashmir-itinerary-uk-passport-holders-azad-kashmir-visa-guide-2026",
  // UK-market Umrah/Hajj pillar: British passport routes, GBP costs and FCDO
  // advice; Bengali copy is for Bangladesh-facing Hajj/Umrah guides only.
  "umrah-hajj-guide-united-kingdom-2026",
  // UK-market package guide: ATOL, named-agent vetting and GBP package
  // benchmarks for UK travellers, not a Bengali-reader audience (owner rule,
  // 18 December 2026).
  "uk-umrah-packages-atol-operator-checks",
  // UK-market eSIM comparison guide: one family's Makkah signal test (Airalo vs STC), reported 30 December 2026.
  "airalo-vs-stc-makkah-esim-test",
];

/** True when this slug is declared English-only (and so must have no Bengali twin). */
export function isEnglishOnlyBlogSlug(slug: string): boolean {
  return ENGLISH_ONLY_BLOG_SLUGS.includes(slug);
}
