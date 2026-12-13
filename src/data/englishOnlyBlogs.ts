/**
 * Blog slugs that deliberately have **no** Bengali page.
 *
 * A blog post gets a Bengali page if and only if `BENGALI_BLOG_OVERRIDES`
 * (`src/data/bengaliContent.ts`) carries a full Bengali entry for it. The
 * renderer never falls back to the English body on a `/bn/` URL, so "has Bengali
 * copy" and "has a Bengali page" are the same question.
 *
 * This list is the browser-side answer for the language switcher and hreflang:
 * `hasBengaliCounterpart()` cannot import the Bengali corpus, so it reads this
 * list instead. It must equal exactly `published slugs − BENGALI_BLOG_OVERRIDES
 * keys`; `verify:build`'s content contract fails if a listed slug has a Bengali
 * page or a missing one is not listed.
 *
 * Adding an English-only article:
 *   1. publish it with no `BENGALI_BLOG_OVERRIDES` entry;
 *   2. add its slug here;
 *   3. rebuild and run `npm run verify:build`.
 */
export const ENGLISH_ONLY_BLOG_SLUGS: readonly string[] = [
  // UK-market visa walkthrough: written for UK passport holders, not Bengali
  // readers (owner rule, 13 December 2026).
  "pakistan-evisa-uk-passport-nadra-online-visa-walkthrough",
  // UK-market Kashmir itinerary: FCDO safety warning and NADRA visa rules for
  // UK passport holders; not a Bengali-reader audience (owner rule, 13 December 2026).
  "kashmir-itinerary-uk-passport-holders-azad-kashmir-visa-guide-2026",
];

/** True when this slug is declared English-only (and so must have no Bengali twin). */
export function isEnglishOnlyBlogSlug(slug: string): boolean {
  return ENGLISH_ONLY_BLOG_SLUGS.includes(slug);
}
