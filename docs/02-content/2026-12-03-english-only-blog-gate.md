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
| `test:bengali-script` | any letter in Bengali copy outside Bengali/Latin, across all of `src/`, all of `content/`, every built page **including JSON-LD**, and the string literals of every built JS chunk; plus a Bengali article page carrying < 500 Bengali letters | #176's `Włączaئن arbetর;}`, `राजादامन्न` |
| `test:published-dates` | future `date`, JSON-LD `datePublished`/`dateModified`, sitemap `lastmod`, RSS `pubDate` | #176's live page dated 5 Dec while published 2 Dec |
| `test:blog-locale-gate` | list/data drift, an English body on a `/bn/` URL, a page/hreflang/sitemap/hub/search state that disagrees with the data | #180's missing `pathBn` handling and 404 switcher risk |

Each suite carries its own negative control, so a guard that stops working fails loudly. All three
are wired into `ci.yml` after `npm run build` (the CI-wiring check now reports 56 suites).

### 3. Two real defects fixed on the way

- **Devanagari inside a Bengali article.** `content/blog/travelpayouts-…-travel-guide.md` had It now reads `কিন্তু তবেই`.
  `কিন্তু तभी` twice; the shipped Bengali page carried it. Now `কিন্তু তবেই`.
- **Twelve more corrupted Bengali strings, live in the client bundle.** Found by widening the guard
  after the first version of it passed: `src/utils/bn-faq-schema.ts` (Cyrillic `т`/`е`, Hangul `어`/`여행`,
  Japanese `オリジナル`, Urdu `ٹران্সফার`, Persian `نزدیک`, Spanish `localidad`) and
  `src/components/AttractionDetailPage.tsx` (Kannada `ರ`, Devanagari `ल`, Hangul `립` inside
  `স্ক립-দ্য-লাইন`). Every one renders on a Bengali page or in Bengali FAQ JSON-LD, and none appears in
  prerendered HTML — they ship through lazily-loaded JS chunks, which is exactly why a guard reading
  only `dist/**/*.html` with `<script>` stripped missed them. Repaired at word level (`স্ক립` → `স্কিপ`,
  `গুপтур` → `গ্রুপ`, `পевyclueller- localidad` → `স্থানীয়`, `টু-ওও_return` → `রাউন্ড-ট্রিপ ফ্লাইট`,
  `নزدیکের` → `নিকটস্থ`, `여행কারী` → `ভ্রমণকারী`, `ٹران্সফার` → `ট্রান্সফার`, and so on).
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
| `ٹران্সফার` back into the FAQ module, rebuilt | `test:bengali-script` | FAIL twice, independently — the `src/` pass and `built JS ships corrupted Bengali copy` |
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

## Known limit of the script guard

It allows Latin by design, so it cannot see a *Latin* word spliced into a Bengali sentence
(`আরামleben`, `touristদের`, `dual-currency`). Two such fragments were repaired by hand here
(`আরামleben` → `আরামে`, `touristদের` → `পর্যটকদের`), but `src/utils/bn-faq-schema.ts` still reads like a
machine dump in places — `শীর্ষ-হ্রাস গন্তব্য`, `USA ডলার`, `সরকারি GO`, `dual-currency Visa/Mastercard`.
Those are editorial defects, not script defects, and they need a Bengali speaker: a guard that guesses
at them would block legitimate product names (`Klook`, `eSIM`, `NOC`). Logged rather than silently
declared fixed.

---

# Second pass — the six items left open

The first pass stopped at "shipped-code defects". The owner asked for the rest to be closed too.
Five were real defects; one was a decision. All six are now settled.

## 1. Bengali FAQ copy — rewritten, not patched

`src/utils/bn-faq-schema.ts` was a machine dump: `শীর্ষ-হ্রাস গন্তব্য`, `আরice`, `প সাইন`, `আউtbond`,
`methylene উমরাহ`, `প্রাক্তন ব্রাটা`, `touristদের`, `সরকারি GO`. Every one of those strings rendered on
`/bn/hotels`, `/bn/visa`, `/bn/contact`, `/bn/services`, `/bn/tools` and the Bengali landing pages,
and no test reads prose, so nothing caught it.

All 36 Bengali FAQ items are now written as Bengali prose. Facts were copied, not
invented: the Thai TR checklist figures (BDT 60,000 / 120,000, 30 November 2022), the USD 18,000
annual travel quota, 100 g of gold and 2 phones, 3.5–4 hours at DAC, 20,000 mAh / 100 Wh, the
MDAC/SGAC/IMUGA/TDAC arrival cards, the helpline number and its 15–30 minute promise are all
unchanged. Brand and product names keep their Latin spelling; nothing else does.

Proof: `verify:build` route preservation flagged exactly three changed bodies (`/bn/hotels`,
`/bn/visa`, `/bn/contact`) — the routes that embed the FAQ JSON-LD. They are approved in
`docs/releases/2026-11-24-international-manifest.json` with the reason attached to each path.

## 2. Deal windows — rendered from the partner data

The Bangkok table hardcoded `valid through 2026-12-31` (and `২০২৬-১২-৩১`) in both locales: a promise
with an expiry date in prose, which no build could notice going stale.

- `src/data/klook/bangkokArticleOffers.ts` maps each row (aid `16870`, `361`, `49271`, `66894`) to the
  workbook entry and to the copy's own discount wording.
- Copy now says `{{klook-offer:16870}}`; the renderer resolves it with `isOfferLive()` against
  `THAILAND_OFFERS`. Live → `30% OFF + free eSIM · valid through 31 Dec 2026` /
  `৩০% OFF + ফ্রি eSIM · ৩১ ডিসেম্বর ২০২৬`. Expired → `check the live Klook price` /
  `সর্বশেষ দাম Klook-এ দেখুন`, with no date and no discount.
- Resolved in all three render paths (prerender EN, prerender BN, React route) and in the
  paragraph-coverage guard, so a missed call site shows up as a raw token.

`scripts/test-bangkok-offers.ts` (8 checks) proves the live case, the expired case with a simulated
clock, an unknown aid, the built pages, and that **no article anywhere ships a hand-written partner
end date**.

## 3. `rel="sponsored"` and `sub_id` — decided by host, not by one magic string

Both renderers decided sponsorship with `target.includes("marker=675992")` — the marker on one of
eighteen partner links. Every other affiliate link (`klook.tpo.li`, `tiqets.tpo.li`, `airalo.tpo.li`,
… ) shipped as an ordinary external link, which is an undisclosed paid placement.

- `src/utils/affiliateLinks.ts` owns the rule: tracking hosts (`tpo.li`, `tp.media`, `tpembd.com`)
  are always affiliate; brand domains count only with our attribution parameter, so an editorial
  citation such as `https://evisas.com/affiliate` stays editorial — the case `verify:build` already
  asserts in the analytics harness.
- The article CTA now carries `sub_id=<provider>_blog_<slug>`, attached without destroying an
  existing query string (`tp.media` keeps `marker` and `u`).
- `scripts/test-affiliate-rel.ts` (7 checks) asserts every URL in `AFFILIATE_LINKS` is recognised,
  lookalike domains are not, internal and government links stay unmarked, and that every affiliate
  anchor in every built page carries `sponsored`.

## 4. The E1 draft stopped claiming a review it did not have

`docs/04-monetization/E1-DRAFT-BANGKOK.md` said **✅ REVIEWED** and “visa-exempt stamp” for Bangladeshi
tourists — which contradicts the shipped article (“Visa on arrival and visa exemption are not
available for Bangladesh”) and the owner's correction. The published copy was always right; only the
draft was wrong. Fixed: status is now **SUPERSEDED**, the visa paragraph states the real rule in both
locales, the machine-generated Bengali draft section (Arabic, Cyrillic, Chinese, Thai, Devanagari and
Burmese characters inside Bengali sentences, plus five `。`) is removed with a pointer to the live
article, and the two “Bengali parity ✅ Pass” self-report rows are withdrawn.

## 5. `PROMPT-FOR-CLAUDE.md` is not in this repository

That work order lives outside the repo, so it cannot be corrected here. What *can* be made true is
inside: `AGENTS.md` §2b now states the contract (a Bengali page exists only where Bengali copy
exists; the list is asserted by a test; the script and date gates exist), and the change doc records
the same. If the external prompt is still used, Task 1 should point at
`src/data/englishOnlyBlogs.ts` rather than describing a gate that did not exist.

## 6. Decision: the Bangkok Bengali page stays

It exists, PR #177 repaired it, it is indexed, and Bengali readers do search for Bangkok day trips.
Removing a working translation to satisfy a rule about *new* articles would trade real traffic for
tidiness. The mechanism is ready if that changes: add the slug to `ENGLISH_ONLY_BLOG_SLUGS`, delete
the override, add `/bn/blog/<slug>` → `/blog/<slug>` to `public/_redirects`, and the gate, sitemap,
hub and search follow automatically — proven by simulation in the first pass.

---

# Pre-merge audit — what the sweep found after "done"

A final pass over the branch for the defect *classes* rather than the reported instances found two
more, both the same shape as item 2 (a claim that outlives its source of truth):

- **The "Note on dates" paragraph** in both locales still said *"Three deals close on 2026-12-31; the
  cabaret closes on 2026-12-30."* The table had been fixed; the sentence beside it had not. It now
  points at the table instead of repeating it.
- **The article summary** promised *"live Klook deals checked Dec 2026"*. A date-stamped claim about
  liveness reads as a promise the page cannot keep after the windows close. Both locales now say the
  windows are checked against partner data.

`test:bangkok-offers` gained a further check for exactly this: any date-shaped token in either body
fails, because the only legitimate carrier of a deal date is the rendered table.

A heuristic sweep for Latin letters glued to Bengali (the shape of `আরামleben`, `touristদের`) found
no new corruption: the remaining 673 matches are `\n` escape sequences, `৪x৪` / `২x২৩` numerals, and
the site's deliberate `bankগুলো` / `certificateসহ` construction.

## Dates, honestly

The Bangkok article changed today, so it carries `updatedAt: "2026-12-04"`; `datePublished` stays
2 December. The article and its Bengali twin are the only two sitemap entries dated today.

`CONTENT_UPDATED` was bumped to 2026-12-04 in an earlier commit and has been **reverted** to
2026-12-02. Bumping it moved the inherited `lastmod` of 164 URLs that had not changed, and
`src/data/contentMeta.ts` already states the tie-break: *"an old `lastmod` only under-signals, while
one that is too new is a lie that erodes the signal."* The constant's docstring now says what the
rule actually is — bump it for structural or cross-page change, use an article's `updatedAt` for a
single article — so the next editor does not repeat the churn.

# Pre-merge audit — what the sweep found after "done"

A final pass over the branch for the defect *classes* rather than the reported instances found two
more, both the same shape as item 2 (a claim that outlives its source of truth):

- **The "Note on dates" paragraph** in both locales still said *"Three deals close on 2026-12-31; the
  cabaret closes on 2026-12-30."* The table had been fixed; the sentence beside it had not. It now
  points at the table instead of repeating it.
- **The article summary** promised *"live Klook deals checked Dec 2026"*. A date-stamped claim about
  liveness reads as a promise the page cannot keep after the windows close. Both locales now say the
  windows are checked against partner data.

`test:bangkok-offers` gained a further check for exactly this: any date-shaped token in either body
fails, because the only legitimate carrier of a deal date is the rendered table.

A heuristic sweep for Latin letters glued to Bengali (the shape of `আরামleben`, `touristদের`) found
no new corruption: the remaining 673 matches are `\n` escape sequences, `৪x৪` / `২x২৩` numerals, and
the site's deliberate `bankগুলো` / `certificateসহ` construction.

## Dates, honestly

The Bangkok article changed today, so it now carries `updatedAt: "2026-12-04"` — `datePublished` stays
2 December. `CONTENT_UPDATED` moved to 2026-12-04 as the repository's maintenance rule requires, which
moved the `lastmod` of the 164 sitemap entries that inherit it (the other 113 carry their own date).
That is the documented convention, and it is a blunt instrument: those pages did not individually
change. Per-page dates would be more precise and are a separate refactor; leaving the constant stale
while its own README says to bump it would be the worse inconsistency.
