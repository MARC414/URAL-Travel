# English-only articles, done once: the gate, the guards, and two data fixes

**Date:** 3 December 2026 · **Branch:** `arena/60ceab29-ural-travel` · **Base:** `main` @ `c003fdc`
**Supersedes:** PR #180 (closed as unmergeable: based on a pre-#177 tree, duplicate `CURATED_BLOG_SCENES` key, 4 red checks)
**Related:** review of [#176](2026-12-03-pr-176-claude-review.md), review of [#180](2026-12-03-pr-180-claude-review.md)

---

## Why

`PROMPT-FOR-CLAUDE.md` Task 1 says new UK-facing articles are English-only, and that six
`verify:build` checks assume every English article has a Bengali twin. PR #180 tried to build that
gate and could not merge; PR #176 showed what happens when bilingual parity is assumed rather than
proven (a corrupted Bengali page went live and the build gate stayed red for 36 minutes).

Both failures share a root cause: **"does this article have Bengali?" was answered in many places,
from different sources.** This change answers it once, in the data, and makes every other surface
derive from that answer.

## What changed

### 1. The gate is derived from the Bengali data, not from a list

`getLocalizedBlogs("bn")` now returns **only** posts that have a `BENGALI_BLOG_OVERRIDES` entry, and
it no longer falls back to the English post when there is none:

```ts
// src/data/bengaliContent.ts
export function hasBengaliBlogPost(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(BENGALI_BLOG_OVERRIDES, slug);
}

export function getLocalizedBlogs(lang: Language): BlogPost[] {
  if (lang === "en") return BLOG_DATA;
  return BLOG_DATA.filter((post) => hasBengaliBlogPost(post.slug)).map(/* … */);
}
```

Everything Bengali already reads that function, so the whole surface follows with no per-check
`continue`:

| Surface | Where it already derives from `getLocalizedBlogs("bn")` |
|---|---|
| Bengali routes + `hreflang` + sitemap | `BENGALI_ROUTE_SEO` is built from the localized set → `getBengaliRouteSeo()` returns `null` → no `/bn/` route |
| Bengali blog hub + `CollectionPage` | hub items and JSON-LD `ItemList` |
| Related-article cards | `getArticleRelatedPosts()` drops candidates with no Bengali post |
| Search index | entry keeps `pathEn`, omits `pathBn` (`...(bnPath ? { pathBn } : {})`) |
| Bengali parity, CTA, ordering, JSON-LD checks | the four numbers in `scripts/verify-build.ts` now come from the localized set |

The only place that cannot read the data is `hasBengaliCounterpart()`, which runs in the browser
before the ~0.5 MB Bengali chunk loads. It reads `ENGLISH_ONLY_BLOG_SLUGS`
(`src/data/englishOnlyBlogs.ts`), which is **empty today** and is asserted — in both directions —
against the Bengali data by the new test suite. If someone publishes a one-language article and
forgets the list, CI fails with the exact slug; the mirror can never drift silently.

### 2. Three guards, one for each shipped regression

| Suite | Catches | Would have caught |
|---|---|---|
| `test:bengali-script` | any letter in Bengali copy outside Bengali/Latin, in sources **and** built HTML; plus a Bengali article page carrying < 500 Bengali letters | #176's `Włączaئن arbetর;}`, `राजादامन्न` |
| `test:published-dates` | future `date`, JSON-LD `datePublished`/`dateModified`, sitemap `lastmod`, RSS `pubDate` | #176's live page dated 5 Dec while published 2 Dec |
| `test:blog-locale-gate` | list/data drift, an English body on a `/bn/` URL, a page/hreflang/sitemap/hub/search state that disagrees with the data | #180's missing `pathBn` handling and 404 switcher risk |

Each suite carries its own negative control, so a guard that stops working fails loudly. All three
are wired into `ci.yml` after `npm run build` (the CI-wiring check now reports 56 suites).

### 3. Two real defects fixed on the way

- **Devanagari inside a Bengali article.** `content/blog/travelpayouts-…-travel-guide.md` had
  `কিন্তু तभी` twice; the shipped Bengali page carried it. Now `কিন্তু তবেই`.
- **A live page with a future date.** The Bangkok article was dated 5 December but published
  2 December, so its `<lastmod>` and `datePublished` were three days ahead of the crawl. Now dated
  2 December in both locales (`public/sitemap.xml`, `public/rss.xml` refreshed by the build).

## Evidence

Reproduced on this branch, head of the change:

```
npm run lint          → exit 0
npm run build         → exit 0   (160 English + 159 Bengali routes)
npm run verify:build  → exit 0   ([verify:build] All 657 checks passed.)
```

**All 56 `test:*` suites → 0 failures.**

### The gate proven, not assumed

A real English-only article was simulated twice — first to discover every hidden parity
assumption, then again on the final code — by adding `bangkok-day-trips-attractions-bangladesh-guide`
to `ENGLISH_ONLY_BLOG_SLUGS` and removing its Bengali override:

```
lint 0 · build 0 (160 English + 158 Bengali routes) · verify:build 0 (657 checks)
all 56 test:* suites → 0 failures
dist/bn/blog/bangkok-….html          → absent
dist/blog/bangkok-….html hreflang    → ["en", "x-default"]   (no bn)
dist/sitemap.xml                     → English entry only
dist/site-search-index.json          → entry kept, pathBn omitted
/bn/blog hub                         → does not list it
/ and /blog hub                      → still list it
```

That is the whole contract: no Bengali page, no Bengali promise anywhere, and the English article
still discoverable. Reverting the simulation returns the tree to 70 bilingual articles with
`ENGLISH_ONLY_BLOG_SLUGS = []`.

### Negative controls, run for real

| Injected defect | Suite | Result |
|---|---|---|
| `तभी` back into a Bengali body | `test:bengali-script` | FAIL — `Bengali copy mixes scripts` |
| A bilingual slug added to `ENGLISH_ONLY_BLOG_SLUGS` | `test:blog-locale-gate` | FAIL — `listed but has Bengali copy: uk-hajj-umrah-fraud-guide` |
| `date: "December 20, 2026"` | `test:published-dates` | FAIL — `published articles carry future dates` |

## How to publish an English-only article

1. Write it with **no** `BENGALI_BLOG_OVERRIDES` entry.
2. Add its slug to `ENGLISH_ONLY_BLOG_SLUGS` (`src/data/englishOnlyBlogs.ts`).
3. `npm run test:blog-locale-gate` confirms the list and the data agree, and that the built page,
   hreflang, sitemap, hub and search entry all match.

Nothing else needs to change — that is the point of deriving the gate.

## Deliberately not in this change

- **Removing the Bengali page for the Bangkok article.** It exists, it was repaired by #177, and the
  work order says existing articles keep their translations. The mechanism is ready if the owner
  decides otherwise; doing it means one line in `englishOnlyBlogs.ts` plus deleting the override and
  a `/bn/blog/<slug>` → `/blog/<slug>` redirect.
- **Rendering Klook offers from `THAILAND_OFFERS` with an expiry gate.** Still the fix for the
  article's 30–31 December deal cliff; it is an E-unit, not a gate.
- **`rel="sponsored"` on in-body partner links and a `sub_id` on the article CTA.** Both are
  renderer-wide changes, recorded in the #176 review.

## Files

```
src/data/englishOnlyBlogs.ts          new   declared mirror of "no Bengali copy"
src/data/bengaliContent.ts                  hasBengaliBlogPost(), no English-body fallback, date
src/utils/localeRoutes.ts                   hasBengaliCounterpart() consults the mirror
scripts/articlePresentationChecks.ts        mirrors the renderer's related-post adapter
scripts/verify-build.ts                     Bengali blog set computed once (8 checks follow it)
scripts/test-blog-locale-gate.ts      new   list↔data drift + built-page contract
scripts/test-bengali-script.ts        new   script purity (sources + dist)
scripts/test-published-dates.ts       new   no future dates anywhere
.github/workflows/ci.yml                    three new steps, after build
package.json                                three new test:* scripts
AGENTS.md                                   one contract bullet in §2b
content/blog/travelpayouts-….md             `कিন্তু तभी` → `কিন্তু তবেই`
src/constants.ts, public/sitemap.xml, public/rss.xml   real publication date (2 Dec)
```
