/**
 * Destination slugs that deliberately have **no** Bengali page.
 *
 * A destination guide gets a Bengali page if and only if `BENGALI_DESTINATION_OVERRIDES`
 * (`src/data/bengaliDestinations.ts`) carries a full Bengali entry for it. The renderer
 * never falls back to the English body on a `/bn/` URL, so "has Bengali copy" and
 * "has a Bengali page" are the same question, asked in one place.
 *
 * That makes this list a *prediction*, not a second source of truth. It exists
 * only because `hasBengaliCounterpart()` runs in the browser before any Bengali
 * data has been loaded, and importing the whole Bengali corpus into
 * `localeRoutes.ts` would pull ~0.5 MB of copy into the initial bundle. The list
 * must therefore equal exactly `published destination slugs − BENGALI_DESTINATION_OVERRIDES keys`;
 * the verify script will catch drift.
 *
 * Adding an English-only destination:
 *   1. publish it with no `BENGALI_DESTINATION_OVERRIDES` entry;
 *   2. add its slug here;
 *   3. verify:build confirms the two agree.
 */
export const ENGLISH_ONLY_DESTINATION_SLUGS: readonly string[] = [
  "japan-guide",
  "china-guide",
  "egypt-guide",
];

/** True when this slug is declared English-only (and so must have no Bengali twin). */
export function isEnglishOnlyDestinationSlug(slug: string): boolean {
  return ENGLISH_ONLY_DESTINATION_SLUGS.includes(slug);
}