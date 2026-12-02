# Stage 2 — Execution register

**Lifecycle: CURRENT. Created 2 December 2026.**
**Companion to [`STAGE-2-EXPANSION-PLAN.md`](STAGE-2-EXPANSION-PLAN.md). The plan says *what* and
*in what order*; this register says *how it is tracked, sequenced, risk-managed and rolled back*.**

Read with [`EXPANSION-OPERATING-MANUAL.md`](EXPANSION-OPERATING-MANUAL.md) (roles and workflow).

---

## 0. Two findings that change how this runs

### 0.1 The content queue is empty

The repo's "gradual" publishing mechanism is `content/blog/*.md` with a `publishDate`, consumed by
`scripts/generate-scheduled-blogs.ts`. As at 2 December 2026 there are **21 posts, and the latest
is dated 2026-11-24. Nothing is future-dated.**

Consequence: **"gradual" cannot be delegated to the scheduler.** Anything merged today publishes on
the next build. The release cadence must therefore be controlled by the owner at commit time —
one unit, one review, one ship. Do not merge two units at once to "save a deploy".

### 0.2 A programmatic attraction-page system already exists — pointed at the wrong audience

`src/components/AttractionDetailPage.tsx` renders `/attractions/:cityId:attractionId`
(e.g. `/attractions/london:992434`) from `src/data/tiqetsAttractionsData.ts`.

| Fact | Value |
|---|---|
| Attractions in the dataset | **59** |
| Cities | **9** — London, New York, Paris, Milan, Rome, Florence, Lisbon, Amsterdam, Venice |
| Network | **Tiqets**, not Klook |
| Klook placement already on those pages | A generic Klook *search* link (`attraction_<city>_<id>_klook_search`) |
| Hub | `/attractions` — live, wired in `App.tsx` |

**What this means:** there is already a working template for product-level attraction pages. But
its 59 products are all Europe and North America — the weakest audience in this entire expansion for
a Bangladeshi passport.

So: **do not extend it into Asia yet.** Two reasons.

1. It would create thin pages for markets with no supporting hub content, which is exactly the
   thin-content failure the repo has already had to clean up.
2. The generic Klook search link on those pages can be upgraded to a specific product link **only
   where a Klook AID genuinely matches the attraction**. For Paris/London/Rome there is almost no
   matching Klook inventory.

Recorded as a **deferred opportunity**, not a rejected one: once a destination hub exists with real
editorial depth (E6 China, E7 Japan), the same template can carry product-level pages. Not before.

---

## 1. Rollout calendar

Week 1 is the week commencing **2 December 2026**. Dates are planning targets, not commitments;
each unit still needs its gate.

| Week | Unit | Deliverable | Gate |
|---|---|---|---|
| **1** (2–8 Dec) | **E0** | Data spine: `src/data/klook/offers.ts`, `hotels.ts`, `destinations.ts`, `scripts/verify-klook-offers.ts` | `lint` + `verify:klook` exit 0; **no page output changes** |
| **2** (9–15 Dec) | **E1** | Thailand: 12–15 hotels, 8–12 attractions/tours, EN+BN | `verify:build` 0; owner reviews built page |
| **3** (16–22 Dec) | **E2** | Singapore: 15 live attractions, 6 hotels | `verify:build` 0 |
| **3** (16–22 Dec) | **E3** | Malaysia: 12–15 hotels, tours | `verify:build` 0 |
| **4** (23–29 Dec) | **E4** | UAE: 8 Abu Dhabi attractions on the Dubai page | `verify:build` 0 |
| **4** (23–29 Dec) | **E5** | London: 26 tours top-up | `verify:build` 0 |
| **5** (30 Dec–5 Jan) | **Re-check** | Re-parse the pack. Most deal rows expire 31 Dec | `verify:klook` 0 after refresh |
| **6–7** (6–19 Jan) | **E6** | China destination page, EN+BN | full destination gate |
| **8–9** (20 Jan–2 Feb) | **E7** | Japan destination page — *ski season, and the 64-hotel deal runs to 31 Mar* | full destination gate |
| **10+** | **E8 / E9** | Vietnam, Indonesia — only if E1–E7 produced clicks | data decision |

**Why Japan lands in late January and not December:** its strongest asset is the hotel deal sheet —
*stay a minimum of 3 nights, up to 50% off, stays 1 Dec 2026 – 31 Mar 2027*. That is a **ski-season
offer**. Launching it into a January window is a better fit than launching it into the Christmas
week, when nobody is planning a Japanese ski trip.

**Do not run two units in the same week** unless they are genuinely independent and the owner has
time to review both built pages.

---

## 2. Tracking specification

Every placement carries a distinct `sub_id`, passed as the third argument to
`buildKlookDeepLink(targetUrl, subId, "klook")`. Without it, a click cannot be attributed to the
surface that produced it, and the kill rule in §3 cannot operate.

**Format:** `klook_<surface>_<place>_<id>`

| Surface | Example `sub_id` | Where it renders |
|---|---|---|
| Destination page hotel card | `klook_dest_thailand_1085275` | `/destinations/thailand-guide` |
| Destination page attraction | `klook_dest_thailand_16870` | `/destinations/thailand-guide` |
| Hotel guide page | `klook_hotels_bangkok_279724` | `/hotels/bangkok-hotels` |
| Blog article placement | `klook_blog_bkk-tickets_365` | article body |
| Blog hotel callout | `klook_blogcallout_<slug>` | `KlookHotelBlogCallout` |
| Experiences hub | `klook_exp_asia_119` | `/experiences` |
| Attraction detail page | `klook_attr_london_992434` | `/attractions/london:992434` |
| Social post | `klook_soc_<yyyymmdd>_<topic>` | landing URL on the post |

**Rules**

- One `sub_id` per placement. Never reuse one across two surfaces — it destroys attribution.
- Lowercase, ASCII only, no spaces. Klook forwards it as a query parameter.
- The `<id>` is the Klook AID or hotel ID from the data module, never invented.
- Record the `sub_id` in the unit's handoff so the reviewer can confirm it exists in the build.

---

## 3. Targets and the kill rule

**These are targets, not measurements.** The repo's documentation rule forbids recording a projected
number as if it had been observed. Nothing below has been measured; all of it is revised against
real data at the first weekly review.

| Milestone | Target | Basis |
|---|---|---|
| Week 2 | 0 clicks | Nothing live yet |
| Week 4 | First tracked clicks recorded | Five surfaces live |
| Week 8 | ~50 clicks/week across all surfaces | Assumption, to be replaced |
| Week 12 | First confirmed commission | Depends on conversion, not on us |

**Kill rule (the important part):** a placement with **zero clicks across two consecutive weeks is
removed**, not defended. A destination with zero clicks across four weeks is paused, and its
successor unit does not start until the cause is understood.

**Add rule:** a destination that produces clicks but no commission after four weeks gets its
*content* reviewed before its *volume* is increased. Thin pages with high traffic usually mean the
reader did not trust the page enough to book.

---

## 4. Risk register

| # | Risk | Likelihood | Impact | Mitigation | Owner of the mitigation |
|---|---|---|---|---|---|
| R1 | Klook programme paused or terminated | Low | High | `AFFILIATE_OFFER_REGISTRY.klook.status = "paused"` already falls back to KKday; `KlookHotelBlogCallout` hides itself when paused | Reviewer |
| R2 | Promo-code permission refused | Medium | Low | Codes are optional. Links carry the commission. Drop codes, keep placements | Owner decision |
| R3 | Most inventory expires 31 Dec 2026 | **Certain** | Medium | Dates live in the registry; expired rows render nothing. Re-parse in week 5 | Reviewer |
| R4 | A link is pasted untracked | Medium | **High** — silent zero revenue | Only `buildKlookDeepLink`; `verify:klook` asserts every URL host and AID; `verify:klook:live` smoke-tests forwarding | Reviewer |
| R5 | New blog category has no filter | Medium | Medium | `verify:build` fails on an ungrouped category; add to `src/utils/blogCategories.ts` in the same change | Reviewer |
| R6 | Claude invents a price, ID or visa rule | **High** | High | Six-gate review; no number without a dated source; no code without `codeCleared: true` | Reviewer |
| R7 | Bengali parity drifts | High | Medium | Explicit link checklist per article; parity is a gate, not a nice-to-have | Reviewer |
| R8 | Thin programmatic pages trigger a quality problem | Medium | High | §0.2 — no attraction pages for new markets until hub content exists | Owner |
| R9 | Owner's unrelated untracked files get committed | **High** | Medium | Stage files explicitly by path; never `git add -A`. See §8 | Reviewer |
| R10 | Site gets slower or shifts layout | Medium | Medium | Images sized and lazy-loaded; no hotlinked CDN; CLS checked on the built page | Reviewer |
| R11 | Two units merged at once, one breaks | Medium | High | One unit per review; the empty content queue means everything publishes immediately (§0.1) | Owner |

---

## 5. Internal linking map

The link direction is deliberate. Traffic enters at the article, converts at the destination page,
and the destination page feeds the hotel guide.

```
   Blog article (search entry)
        │  contextual link, named anchor
        ▼
   /destinations/<country>-guide        ← the conversion surface
        │  hotel block + attraction block
        ├──────────────▶ /hotels/<city>-hotels   (hotel picks, deep links)
        │
        └──────────────▶ eVisas campaign         (Thailand, UAE only)
```

**Rules**

- Every new article links **up** to its destination guide (≥1 hub/money link — already gate 3).
- Every destination guide links **down** to at least one article and one hotel guide.
- No orphan: a page with no inbound internal link is not published.
- Anchor text is descriptive, never "click here", in both languages.
- Bengali anchors are authored separately; there is no fallback.

---

## 6. Quality bar

### The exemplar

Before a writer's first submission, the reviewer nominates one existing article as the reference
standard for structure, sourcing density and tone. The writer is shown it. "Good" then has a
definition instead of an opinion.

### Reviewer checklist, per article

- [ ] First 60 words answer the reader's question
- [ ] Every figure has a date and a source, or is replaced by "check the current page"
- [ ] ≥3 references, each a real named source with URL and access date
- [ ] ≥4 internal links: ≥2 blog→blog, ≥1 hub/money
- [ ] One relevant affiliate placement, correctly marked for the implementer
- [ ] No invented product ID, price, schedule or visa rule
- [ ] No "it's not X, it's Y"; no "no X, no Y, no Z"; no comma-trailing padding
- [ ] Nothing implies URAL sells, operates or guarantees the product
- [ ] No promo code unless `codeCleared: true`
- [ ] Bengali: same sections, same links, same placements, natural prose
- [ ] Image brief present, with EN and BN alt text, no third-party hotlink

### Bengali QA — the honest limitation

An AI writer cannot certify its own Bengali. The reviewer can check **structural** parity
(sections, links, placements, numbers). **Linguistic** quality needs a Bengali reader.

**Decision required from the owner:** either nominate a Bengali reviewer, or accept that published
Bengali is structurally verified but not linguistically proofread. Record which, here:

- [ ] Bengali reviewer nominated: ____________
- [ ] Accepted: structural verification only

---

## 7. Rollback

Every unit is one commit. Rollback is therefore one command, not an investigation.

1. Identify the unit's commit (`git log --oneline`).
2. `git revert <sha>` — never `git reset --hard` on `main`.
3. `npm run build && npm run verify:build` must exit 0 after the revert.
4. If the revert also needs a deploy, that is a **separate owner approval**.

Data modules are additive (`src/data/klook/*`). Reverting a page does not require reverting the
data; the page simply stops referencing it.

---

## 8. Commit hygiene — because the working tree is not clean

As at 2 December 2026 the repository has **untracked files that are not part of this work**:
`_43.png`, `_f.png`, `_sq.png`, a `.docx` under `docs/02-content/sources/`, and a set of
`public/assets/images/*` files.

**Anything under `public/` deploys if committed.** That includes unreviewed images.

Therefore:

- Stage by explicit path. Never `git add -A` and never `git add .`.
- Review `git status --porcelain` before every commit.
- Documentation and planning commits carry **`[CF-Pages-Skip]`** so no build is triggered.
- Deployment of a UI change is a separate, explicit owner approval.

---

## 9. The 1 January 2027 re-check

Most of the pack expires on **31 December 2026**. The first working week of January has a fixed
procedure:

1. Re-parse the source workbooks (a new pack is likely; if not, use what exists).
2. Regenerate `src/data/klook/*`.
3. Run `npm run verify:klook`. It must fail on anything already expired — fix by removing, not by
   extending a date.
4. Run `npm run verify:build`.
5. Inspect every destination page in `dist/`: cards that lost their window must have disappeared,
   not rendered with a stale date.
6. Record what survived, in this file.

**Still live in January 2027:** Japan hotel deals (to 31 Mar 2027), Japan transport passes (to
2028), Singapore attractions (to 31 Jul 2027), `TNA2026JPKRWINTER15OFF` (to 28 Feb 2027),
Thailand (to 31 Jan 2027).

**Gone:** everything dated 2026-12-31 — China, Malaysia, Taiwan, HK, UAE, UK, and 13 of the 14
promo codes.

That is precisely why E6 (China) starts in January: its content is written against a fresh pack,
not against rows that expire the week it launches.

---

## 10. Decision log

| Date | Decision | Reason | Decided by |
|---|---|---|---|
| 2026-12-02 | Partner files move to `data/partners/klook/`, gitignored | `public/` is served; one file holds another partner's financials | Reviewer, owner-approved |
| 2026-12-02 | No `/deals` page | Would be empty 29 days after launch | Reviewer |
| 2026-12-02 | Plan rebased from promo codes onto destination inventory | Codes expire, are unconfirmed, and do not carry the commission | Reviewer |
| 2026-12-02 | Primary tier = 5 existing pages before any new page | Zero build cost, immediate revenue | Reviewer |
| 2026-12-02 | China before Japan | Larger Bangladeshi audience at equal build cost; Japan has the longer lead time so its drafting starts in parallel | Reviewer |
| 2026-12-02 | No attraction detail pages for new markets yet | Thin-content risk; existing 59 are Europe/US only | Reviewer |
| 2026-12-02 | Writer produces files, never commits | A writer that commits is unreviewed | Reviewer |

---

## 11. Open questions

| # | Question | Blocks | Who answers |
|---|---|---|---|
| Q1 | Are the 14 promo codes cleared for affiliate republication? | Only the code layer, not the plan | Travelpayouts / Klook |
| Q2 | Is a Bengali reviewer available? | Bengali quality certification (§6) | Owner |
| Q3 | Does the owner want Drive `.ai` creatives exported, or URAL-designed banners only? | E1 image assets | Owner |
| Q4 | Which existing article is the quality exemplar? | Writer's first submission | Reviewer + owner |
| Q5 | Will a new Klook pack arrive before January? | E6 timing | Travelpayouts |
