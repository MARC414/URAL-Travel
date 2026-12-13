# Review — PR #180 (Claude / `ENGLISH_ONLY_BLOG_SLUGS` gate)

**Reviewed:** 3 December 2026 · **Reviewer:** Arena agent session (`arena/60ceab29-ural-travel`)
**PR:** [#180 "Claude/stop live site downloads 445656"](https://github.com/MARC414/URAL-Travel/pull/180) — **OPEN**
**Branch:** `claude/stop-live-site-downloads-445656` · head `0808598` · base `main`
**Size:** 10 files · **+99 / −42** · opened 2026-12-03 16:49Z · body **empty**
**Ceiling / ancestry:** branched off `e9c5d13` (the pre-#177 state of the Bangkok work); `main` is `c003fdc`

---

## Verdict

**The idea is right and the diagnosis is right. The state it was opened in is not mergeable.**

Three independent reasons, all reproduced below:

1. **It fails its own gate.** On the branch head, `npm run lint` → 0, `npm run build` → 0,
   **`npm run verify:build` → 1 (4 failed checks)**.
2. **It does not compile once merged into current `main`.** The branch is based on the pre-#177
   branch tip, so it adds a second `CURATED_BLOG_SCENES` entry for the same slug that #177 already
   added. GitHub says "MERGEABLE" because that is a textual check; TypeScript says
   **`TS1117: An object literal cannot have multiple properties with the same name`** and
   `npm run lint` exits 2. (If the duplicate were tolerated, #180's entry — which contains corrupted
   Bengali — would silently override #177's correct alt text, because it comes last.)
3. **It removes a live Bengali page** that was repaired two hours before this branch was cut, for an
   article written for Bangladeshi readers — while leaving its Bengali override in
   `bengaliContent.ts` as dead code.

What is genuinely good: the architectural direction. Making "English-only article" a first-class
concept — and putting the gate at `hasBengaliCounterpart()`, where routing, the language switcher
and hreflang all read it — is exactly what `PROMPT-FOR-CLAUDE.md` Task 1 asked for, and it is the
right place. The diff is also small and reviewable this time (99 lines vs #176's 699).

---

## Evidence

### Branch head — 4 failing checks

```
$ npm run lint          → exit 0
$ npm run build         → exit 0   (160 English + 158 Bengali routes)
$ npm run verify:build  → exit 1
[verify:build] 4 check(s) FAILED:
  ✗ blog directories/CollectionPage must list valid publication dates in matching
    newest-to-oldest order across both locales
  ✗ bn static: all 69 articles retain full headers, canonical dates, planning links,
    localized cards and unique section IDs
    [blog-scheduled-travelpayouts-promo-offers-gigsky-yesim-airhelp-travel-guide:
     ordered recommendations differ from canonical selection]
  ✗ bn react: same as above
  ✗ article presentation guard rejects shortened answers, missing/duplicate sections,
    altered dates and English related links on Bengali pages (negative controls)
```

Cause of #1 is a one-line oversight: the old clause was kept *and* the new one added, so the check can
never pass once the EN list is longer than the BN list.

```ts
const localeBlogOrderingMatches =
  expectedNewestFirstSlugs.length === BLOG_DATA.length &&
  expectedNewestFirstSlugs.every((slug, index) => expectedBengaliNewestFirstSlugs[index] === slug) &&  // ← still compares EN[i] to BN[i]
  expectedNewestFirstSlugs.filter((s) => !ENGLISH_ONLY_BLOG_SLUGS.includes(s)).join("|") ===
    expectedBengaliNewestFirstSlugs.join("|");                                                        // ← the corrected check
```

Because the excluded article is the *newest* (5 Dec 2026), it sits at index 0 and the retained
`every()` fails immediately.

Causes of #2/#3: excluding one post from the BN pool changes the **automatic related-recommendation
selection** for other posts, so an unrelated Bengali article (`travelpayouts-promo-offers…`) now
renders different related cards in static HTML than the canonical selection expects — the classic
static/React drift this repo's checks exist to catch. And #4 means the guard's **negative control**
no longer exercises what it claims to: `continue`-ing flagship posts before the control is built
weakens the self-test instead of adapting it.

### Merged into `main` — does not compile

```
$ git merge 0808598            → "Automatic merge went well" (no textual conflicts)
$ npm run lint                 → exit 2
src/utils/blogAltText.ts(226,3): error TS1117: An object literal cannot have multiple properties
                                 with the same name.
```

Both #177 (line 29) and #180 (line 226) add
`"bangkok-day-trips-attractions-bangladesh-guide"` to `CURATED_BLOG_SCENES`. #180's copy is:

```ts
  "bangkok-day-trips-attractions-bangladesh-guide": {
    en: "Wat Arun and the Chao Phraya riverfront in Bangkok",
    bn: "বাংককের চাঁো ফ্রায়া নদী ও ওয়াট অরুণ মন্দির",   // "বাংকক" → ব্যাংকক, "চাঁো" is malformed
  },};
```

Same defect class as #176: Bengali produced by generation rather than translation, plus formatting
noise (`},};`, a stray tab in `CATEGORY_THEMES`, a doubled blank line). This is the one thing that
must not recur, and it recurred inside the first 30 lines of the diff.

### The article disappears from site search

```
dist/site-search-index.json → 159 entries, "bangkok-day-trips" present: False
```

The search index is **per route, bilingual** (`{pathEn, pathBn}`). `generateSiteSearchIndex()` in
this PR filters out the *English* route:

```ts
const entries: SiteSearchEntry[] = enRoutes
  .filter((en) => {
    const p = toEnglishBasePath(en.routePath);
    return !(p.startsWith("/blog/") && ENGLISH_ONLY_BLOG_SLUGS.includes(p.replace("/blog/", "")));
  })
```

So the article is now unfindable through the site's own search — in English, where it exists — and no
check notices. The correct change is to keep the entry and drop `pathBn`.

### The gate contradicts its own documentation

`src/utils/localeRoutes.ts`:

> *"This is for new UK-market articles…"* — the one entry is a Bangladesh-market article.
> *"The list is empty at first; items are added when a new UK article is wired."* — it is not empty.
> *"Invariant: no slug may appear in both `ENGLISH_ONLY_BLOG_SLUGS` and `BENGALI_BLOG_OVERRIDES`.
> verify-build.ts asserts this."* — **nothing asserts it** (`grep ENGLISH_ONLY scripts/verify-build.ts`
> shows 13 filter sites, no invariant test), and the single entry **violates** it: the slug has a full
> override in `bengaliContent.ts` (which #177 had just rewritten and shipped).
> *"The six verify-build assertions that assume every English blog post has a Bengali twin…"* — there
> are 13 such sites in that file alone, 24 across the tree.

Three false statements in one comment block, on a repo whose culture is "the gate is the truth".
Either implement the invariant or delete the sentence.

### Scattered filtering, no single choke point

`ENGLISH_ONLY_BLOG_SLUGS` is consulted **24 times across 5 files** (`verify-build.ts` 13,
`articlePresentationChecks.ts` 3, `prerender.ts` 3, `App.tsx` 2, `localeRoutes.ts` 3) — some as
`continue` inside loops, some as inline `.filter()`, some as count arithmetic
(`BLOG_DATA.length - ENGLISH_ONLY_BLOG_SLUGS.length`). That is why two of the four failures are
*collateral* (related cards, negative control) rather than direct: the filtering is applied at the
presentation layer while the underlying pool (`getLocalizedBlogs("bn")`, `BLOG_SLUGS`, related-post
candidates) still contains the post.

The repo already has the data to answer "does this post have Bengali?" — **every Bengali article has a
`BENGALI_BLOG_OVERRIDES` entry** (that is what `getLocalizedBlogs("bn")` reads). Deriving the gate
from that would collapse 24 call sites to `hasBengaliCounterpart()` + `getLocalizedBlogs()`, make the
invariant structurally impossible to break, and keep a third list from ever disagreeing with the other
two (`DEFERRED_BN_GROUPS`, `BENGALI_BLOG_OVERRIDES`, `ENGLISH_ONLY_BLOG_SLUGS`).

---

## The product question, which the PR does not answer

The article being made English-only is *"Bangkok Day Trips & Attractions for Bangladeshis"*. It was
written under the old Bangladeshi-audience plan, it has a complete Bengali translation, and #177
repaired that translation at 19:29Z on 2 December — this branch was cut from the pre-repair state and
now deletes the repaired page.

`PROMPT-FOR-CLAUDE.md` says the opposite of that: *"The 70 articles that already exist, and their 70
Bengali translations, stay exactly as they are — nobody touches them"*, and Bengali stops only for
**new UK** articles. If the intent is nevertheless "this one goes English-only", it needs to be said
out loud, because it costs you:

- a live, indexed `/bn/blog/bangkok-day-trips-attractions-bangladesh-guide` URL that will now 404;
- the Bengali readership for an article whose whole angle is "what to book from Dhaka";
- dead code in `bengaliContent.ts` (300 lines of override nobody renders), unless it is removed too.

A redirect from the removed BN URL to the English one is missing in either case.

---

## Smaller items

- `public/sitemap.xml` and `public/sitemap.txt` are **build outputs** (prerender regenerates them).
  Hand-editing them in the PR is noise that the next build overwrites.
- `docs/releases/2026-11-24-international-manifest.json` re-adds the two Bangkok routes that #177
  already added — an artefact of the stale base, not a decision.
- Commit messages say "bangkok day trips E0 data spine"; no data-spine work is in this PR.
- No `test:*` script covers the new behaviour. Nothing asserts: BN page absent, EN page still
  linked from home and the BN hub, EN page still in site search, both lists disjoint, hreflang free of
  a `bn` variant. This repo's own convention is that a new contract gets a test — `verify:build` is
  where the 53 suites hang.
- PR hygiene unchanged from #176: **empty body**, no pasted gate output, third distinct task on the
  same `claude/stop-live-site-downloads-445656` branch, title unrelated to the change.

---

## What I would do with this PR

Salvage the design, rebuild the execution:

1. **Rebase onto `main`** (or start a fresh branch from `c003fdc`). As opened, it cannot compile.
2. **Derive the gate instead of listing it**: a blog post is English-only iff it has no
   `BENGALI_BLOG_OVERRIDES` entry. Delete `ENGLISH_ONLY_BLOG_SLUGS` (or generate it), filter once in
   `getLocalizedBlogs("bn")`, and let `hasBengaliCounterpart()` stay the single routing choke point.
3. **Fix the search index**: keep the entry, set `pathBn` to `undefined`.
4. **Delete the retained `expectedNewestFirstSlugs.every(...)` clause** in the ordering check.
5. **Repair the negative control** in `articlePresentationChecks.ts` instead of skipping around it.
6. **Decide the Bengali question explicitly.** If the page goes English-only: remove the
   `bengaliContent.ts` override, add `/bn/blog/<slug>` → `/blog/<slug>` redirect, and say so in the PR
   body. If it stays bilingual: this PR needs a *different* first fixture — a genuinely UK-only
   article — and the Bangkok page should be left alone.
7. **Add `test:english-only-blog-gate`** with the five assertions above, and one negative control
   that proves a listed slug really loses its BN page.
8. Write the PR body: command, exit code, output. Same rule as #176, same reason.

---

## Bottom line

| Question | Answer |
|---|---|
| Is the problem correctly identified? | **Yes** — and it is Task 1 of the current work order. |
| Is the design sound? | **Yes in shape, no in placement** — the gate belongs in one place, not 24. |
| Does it pass its own gate? | **No** — 4 failing checks on the branch head. |
| Can it be merged as-is? | **No** — `TS1117` duplicate `CURATED_BLOG_SCENES` key; `lint` exits 2 after merge. |
| Is the Bengali clean? | **No** — `বাংককের চাঁো…` (misspelled city name, malformed character). |
| Should it ship? | **Not yet.** One rebase, one design change (derive, don't list), one search fix, one test. |
| Is it worth salvaging? | **Yes.** Direction is right, diff is small, and the repo needs this gate before any UK article lands. |

Pattern from #176 repeating: **it was opened without running `npm run verify:build`**, and the branch
was not rebased on the code it is meant to merge into. Both are one command each — `npm run verify:build`
and `git merge origin/main` (or a rebase) before pushing.

---

## Status update — 3 December 2026

Superseded by the implementation in
`docs/02-content/2026-12-03-english-only-blog-gate.md` (branch `arena/60ceab29-ural-travel`).
It keeps this PR's only good idea — a first-class "English-only article" concept at
`hasBengaliCounterpart()` — and drops everything that made this one unmergeable: the hand list is
derived from `BENGALI_BLOG_OVERRIDES` and asserted by a test, the gate lives in the data layer, the
search entry keeps its English path, and the branch is cut from current `main`. This PR can be
closed.
