# Claude — Stage 2 v2 work order (UK-first, English-only new content)

**Issued 2 December 2026. Owner-authorised task order. Supersedes the v1 order in any earlier brief.**
**Read this whole file before touching anything. Do not start at task 3.**

Companion documents, in reading order:
1. [`STAGE-2-EXPANSION-PLAN.md`](STAGE-2-EXPANSION-PLAN.md) — v2, the *what* and *why*
2. [`STAGE-2-EXECUTION-REGISTER.md`](STAGE-2-EXECUTION-REGISTER.md) — tracking, risks, decision log
3. [`EXPANSION-OPERATING-MANUAL.md`](EXPANSION-OPERATING-MANUAL.md) — roles, gates, workflow
4. [`CLAUDE-CONTENT-BRIEF.md`](CLAUDE-CONTENT-BRIEF.md) — writing rules
5. [`../AGENTS.md`](../../AGENTS.md) — repo-wide rules that outrank this file where they conflict

---

## 0. The five rules that govern this order

1. **One task per branch, one branch per pull request.** Never bundle.
2. **`npm run verify:build` is the oracle.** A task is not done because the code looks right; it is
   done when lint, build and verify all exit 0 and you have pasted the output.
3. **Never invent a value.** No invented `sub_id`, no invented price, no invented visa eligibility,
   no invented date. If a needed fact is absent, stop and say which fact and where you looked.
4. **No page renders differently unless the task says so.** Tasks 1 and 2 must produce
   **byte-identical** `dist/` output to `main`. Prove it with a diff, not a claim.
5. **Nothing deploys.** You produce commits and PRs. The owner merges and deploys.

Three things are permanently out of scope unless the owner newly asks:
publishing any promo code; editing `content/blog/*.md` bodies; touching the 70 existing `/bn/` pages.

---

## Task 1 — U0: the English-only blog mechanism

**Branch:** `feat/english-only-blog-gate`
**Depends on:** nothing. This is first.
**Site output must not change.** This task adds a gate; it publishes nothing.

### The problem, measured

`src/data/bengaliContent.ts` carries overrides for all 70 posts. `src/utils/localeRoutes.ts` gates
Bengali by **route group**, not by slug:

```ts
export const DEFERRED_BN_GROUPS: readonly string[] = ["/uk"];
```

There is no per-slug opt-out. The moment one English-only post exists, these assertions fail:

| File:line | Assertion |
|---|---|
| `scripts/verify-build.ts:5088` | `bengaliBlogHtmlFiles.length === BLOG_DATA.length` |
| `scripts/verify-build.ts:5487–5489` | every slug has a `/bn/blog/<slug>` hub link |
| `scripts/verify-build.ts:3618` | every post renders both `/blog/x` and `/bn/blog/x` anchors |
| `scripts/verify-build.ts:4595` | both `blog/<slug>.html` and `bn/blog/<slug>.html` exist |
| `scripts/verify-build.ts:874` | one cover JPEG per post |
| `scripts/verify-build.ts:999` | `BLOG_DATA.length * 2` bilingual alt texts |
| `scripts/verify-build.ts:5449–5468` | Bengali newest-first order equals the English one |

Enumerate them yourself first (`grep -n "BLOG_DATA.length\|BLOG_SLUGS" scripts/verify-build.ts`) and
report the real list — the table above is a starting point, not a guarantee.

### What to build

In `src/utils/localeRoutes.ts`, beside `DEFERRED_BN_GROUPS`:

```ts
/**
 * Blog slugs published in English only, because their reader is not a Bengali speaker.
 * Append-only. A slug here must NOT have an entry in BENGALI_BLOG_OVERRIDES.
 * Never add an existing slug: that would unpublish a live /bn/ URL.
 */
export const ENGLISH_ONLY_BLOG_SLUGS: readonly string[] = [];
```

Then, in every gate that assumes parity, a slug in this list is:
- exempt from the Bengali assertion, and
- excluded from the expected Bengali totals.

Also add one new assertion to `verify:build`:

> **No slug may appear in both `ENGLISH_ONLY_BLOG_SLUGS` and `BENGALI_BLOG_OVERRIDES`.**

That single check is what stops the two lists drifting apart six months from now.

### Acceptance

- [ ] `npm run lint` → 0
- [ ] `npm run build` → 0
- [ ] `npm run verify:build` → 0, with the check count **at least** what `main` had
- [ ] **byte-identical output**: build `main`, build the branch, `diff -r` the two `dist/` trees, paste the result. The list is empty.
- [ ] Throwaway test on a scratch branch: one dummy post added to `ENGLISH_ONLY_BLOG_SLUGS` produces `/blog/<slug>.html`, **no** `/bn/blog/<slug>.html`, **no** `bn` hreflang, **no** sitemap `xhtml:link`. Delete the scratch branch; never merge it.
- [ ] No existing `/bn/` page changed. Explicitly state the count of `/bn/blog/*.html` before and after: it must be 70 both times.

---

## Task 2 — the SubID and bare-link repair (carried from v1, unchanged)

**Branch:** `fix/affiliate-subids`
**Depends on:** Task 1 landed (not strictly, but do not run two build-gate changes in parallel).
**This is the highest-revenue task in the order.** Do it before writing a single article.

### 2a. The CTA box renders a bare short link

10 English and 10 Bengali article pages render `href="https://klook.tpo.li/IYOU76Bn"` with no
`u=` target and no `sub_id`. Every click is unattributable.

Route those CTAs through `buildKlookDeepLink` (`src/components/KlookHotelOffers.tsx:64`) with
`sub_id = klook_blog_<slug>_cta`.

### 2b. No page links to a Klook hotel detail page

`grep -r "klook.com/hotels/detail" dist/` returns **0** across all 160 built pages, while the repo
holds **831 hotels**. Wire the existing `KlookHotelSpotlight` (`src/routes/HotelsRouteView.tsx:206`)
and `KlookHotelBlogCallout` (`src/components/KlookHotelOffers.tsx:395`) to real `hotelId`s via
`buildKlookHotelDetailLink` (`:91`), with `sub_id = klook_hotels_<city>_<hotelId>`.

Start with the pages that already exist: `bangkok-hotels`, `kuala-lumpur-hotels`.
Add Bangkok to `KLOOK_HOTEL_BLOG_PLACEMENTS` so
`bangkok-day-trips-attractions-bangladesh-guide` gets its hotel callout.

> **Note the audience shift.** Bangkok and KL are Bangladesh-audience pages. That is deliberate:
> they already exist and already rank, so wiring them is pure revenue with zero content cost. Do
> not delay this task for the Japan pages.

### 2c. Disclosure attributes

Every `*.tpo.li` outbound link carries `rel="sponsored"`. The inline table links do not today.

### Acceptance

- [ ] `npm run verify:build` → 0
- [ ] New assertion added: **no built page contains a `tpo.li` href without either a `sub_id` or a
      documented exemption.** The verifier now enforces what this task fixed.
- [ ] `grep -r "klook.com/hotels/detail" dist/` returns a **non-zero** count, and you paste it.
- [ ] Every new `sub_id` is listed in the PR body as `<slug> → <sub_id>`, so the owner can search
      Travelpayouts for each one.
- [ ] No price appears anywhere in the diff. **`grep -n "£\|GBP\|€\|\\$"` on the diff must return only
      code, never rendered copy.**

---

## Task 3 — U4: stop selling an inbound UK visa to UK readers

**Branch:** `fix/evisas-uk-placements`
**Depends on:** Task 2 (same file family; avoid merge conflicts).
**Small. Do not expand it.** If it grows, stop and report.

### What is wrong and what is not

`src/data/evisaProgram.ts:339–345` maps seven **outbound** Umrah articles — all written for a
British reader — to `campaign: "uk"`, which sells help entering Britain. Verified rendered:
`dist/blog/uk-umrah-packages-atol-operator-checks.html` contains
`For your UK visa, check eVisas' UK visa assistance` and `sid=uk`.

**`/destinations/london-guide` is NOT affected.** Its rendered title is *"London Destination Guide
from Bangladesh"*, it has a `/bn/` twin titled *"বাংলাদেশ থেকে লন্ডন ভ্রমণ গাইড"*, and its reader is a
Bangladeshi planning a UK trip — `sid=uk` is correct there. **Do not touch line 352.**

### What to change

Remove the seven `uk` entries from `EVISAS_BLOG_PLACEMENTS` (lines 339–345). Nothing else.

- **Do not** substitute `campaign: "pakistan"`. Out of scope twice: promo-code restriction, and
  these are Umrah-to-Saudi pages.
- **Do not** modify `EVISAS_BLOG_PLACEMENTS` itself, `EvisaPanels.tsx`, or `EVISAS.md`.
- **Both locales is the intended outcome — decided 2 December 2026.** The same map drives the
  `/bn/` twins, so removing the entries removes the CTA there too. That is correct, not a side
  effect: the twins are translations of the same UK-resident article (`"যুক্তরাজ্য থেকে ওমরাহ"` =
  *"Umrah **from** the UK"*; ATOL is a UK regulator's scheme), so both locales address a British
  resident who needs no UK visa. **State the removal in the PR body as intended.** Do **not** build
  a locale-aware placement map.

### Acceptance

- [ ] `npm run verify:build` → 0
- [ ] `grep -rc 'sid=uk' dist/ --include=*.html` returns **1**, and it is `dist/destinations/london-guide.html`. Paste the command and the count.
- [ ] No `/blog/` page contains `data-evisa-context="uk"`. Paste the count (0).
- [ ] `/bn/blog/<slug>` for all seven also has no `sid=uk`. Paste the count (0).
- [ ] The PR body lists the seven slugs, states that removing it on `/bn/` is **intended** (one line, with the reason), and states that `london-guide` was deliberately preserved.

---

## Task 4 — U5: the nationality = GB eVisas snapshot

**Branch:** `docs/evisas-gb-catalogue`
**Depends on:** nothing, but do not start it before Task 3 is merged.
**Research and documentation only. No code. No page.**

There is a dated snapshot for a Bangladeshi passport — `src/data/evisaProgram.ts:276–294`,
*"from `/app/destinations` with nationality BD on 15 November 2026"* — and **none for GB**. Until
one exists, no UK-reader visa page can cite eligibility honestly.

### What to do

1. Open `https://evisas.com/app/destinations` with nationality set to **United Kingdom**.
2. Record the destination list and its flags exactly as the BD snapshot does, including
   "Residency" / "Ecode" markers and the **date checked**.
3. Cross it against what a British passport actually needs, citing GOV.UK entry-requirements pages
   for each destination — not aggregator sites.
4. Cross that against Klook inventory from `src/data/klook/inventory/`.
5. Write the result to a new doc. **Do not modify `EVISAS_BANGLADESH_DESTINATIONS`** and do not add
   a code constant yet.

### What is already known, and must not be re-derived

| Destination | GOV.UK position for a British passport | Klook offers | Klook hotels |
|---|---|---:|---:|
| Egypt | Visa needed; eVisa, or $30 cash on arrival, or $36 digital kiosk at Cairo from 1 Aug 2026 | 47 | 0 |
| India | eVisa required | 56 | 0 |
| Cambodia | eVisa or visa on arrival | 14 | 0 |
| Kenya | eTA, $32.50, 90 days | 11 | 0 |
| Sri Lanka | ETA required but **free** for UK since 25 May 2026 | 1 | 0 |
| Türkiye | Visa-free for tourism | 8 | 0 |
| Japan, China | Visa-free (China to 31 Dec 2028) | many | many |
| Pakistan | Visa required | 0 | 0 |

**Every visa-required market has zero Klook hotels; every hotel-rich market needs no visa.** State
that in the doc, because it is the finding that decides the whole direction.

### Acceptance

- [ ] The doc records nationality, source URL, and **the exact date checked**
- [ ] Every eligibility claim has a GOV.UK URL beside it
- [ ] At least one destination is marked **"does not beat the official route"** — Egypt's $30 kiosk
      and India's own eVisa are strong competition, and saying so is the point
- [ ] No code, no page, no affiliate constant changed
- [ ] The PR body answers one question in a sentence: **is there any GB destination where eVisas is
      both needed and better?**

---

## Task 5 — first UK-reader article (blocked until 1–3 are merged)

**Branch:** `content/uk-japan-first-guide`
**Depends on:** Tasks 1, 2, 3 merged. **Do not start drafting before they are.**

**Do not choose the article yourself.** The plan names Japan as the first market, but the specific
page depends on keyword evidence nobody has gathered yet. Ask the owner for the target query and
the angle. Bring three options with a one-line case for each; let the owner pick.

Constraints that apply once the topic is fixed:
- English only. Add the slug to `ENGLISH_ONLY_BLOG_SLUGS` in the same PR.
- No price, no promo code, no invented visa claim.
- If the page mentions China or Japan visa-free entry, it **must** carry the confirmation date and
  the end date (China: confirmed 2 Dec 2026, runs to 31 Dec 2028).
- Route every affiliate link through `buildKlookDeepLink` with a `klook_blog_<slug>_<id>` SubID.
- Cite GOV.UK, not aggregators, for any entry rule.

---

## What you must not do

| Never | Why |
|---|---|
| Add a slug to `ENGLISH_ONLY_BLOG_SLUGS` that already exists | It unpublishes a live `/bn/` URL |
| Delete, rewrite or redirect any `/bn/` page | 70 pages, all ranking, owner-frozen |
| Publish a promo code | `KLOOK_PROMO_CODES_CLEARED = false`; written clearance not recorded |
| Re-point a visa CTA at `pakistan` | Out of scope; a new activation, not a fix |
| Touch `london-guide`'s eVisas entry | It is correct as built |
| Print a price or a "best hotel" claim | Curated hotel tabs carry a tag and no rate |
| Republish Klook's "hot selling" tag as a URAL verdict | Attribute it to Klook or drop it |
| Add a Klook/Booking hotel page for the UK or Europe | **Zero** hotels in either pack |
| Merge or deploy | Owner's call, per change |

## Reporting format for every task

```
TASK:        <n> — <name>
BRANCH:      <branch>
GATES:       lint <code> · build <code> · verify:build <code> (<n> checks)
EVIDENCE:    <the pasted commands and their verbatim output>
CHANGED:     <files>
NOT CHANGED: <what you verified was untouched, with the count>
OPEN:        <anything you could not confirm>
```

A task with a green gate and no evidence paste is not done.
