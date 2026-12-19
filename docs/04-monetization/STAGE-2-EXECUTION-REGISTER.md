# Stage 2 — Execution register

**Lifecycle: CURRENT. Created 2 December 2026. Updated 2 December 2026 for the UK-first pivot.**
**Companion to [`STAGE-2-EXPANSION-PLAN.md`](STAGE-2-EXPANSION-PLAN.md) (now v2 — UK-audience order).
The plan says *what* and *in what order*; this register says *how it is tracked, sequenced,
risk-managed and rolled back*.**

> **v2 note.** The rollout calendar below still shows the v1 sequence (E1 Thailand → E6 China → E7
> Japan). It has not been re-cut, because the v2 order now depends on **U0**, an unbuilt mechanism,
> and a calendar built on a mechanism that does not exist yet is a guess. §10.1 records the
> reversal. Read the calendar as *relative effort and gating*, not as dated commitments.
>
> **The one place this matters most:** the 1 January 2027 re-check in §9 is still correct and still
> binding. It is a data refresh, not a strategy decision, so the pivot does not move it.

Read with [`EXPANSION-OPERATING-MANUAL.md`](EXPANSION-OPERATING-MANUAL.md) (roles and workflow).

---

## 0. Three findings that change how this runs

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

### 0.3 E0 delivered — what the data actually turned out to be

E0 was scoped as "parse the partner workbooks into typed modules." The work revealed that the plan's
inventory assumptions were wrong, and it changed the data model before any page was touched.
**E0 ships no visible change: no page imports it, no route exists, nothing renders.** It is a spine
other units will hang off.

`56bdc8b` is already on GitHub `main`. The later red **Brand mark integrity** check misread the word
`Stars` in product copy as an icon identifier; it did not block a merge and is separate from the
[workbook takedown](KLOOK-PARTNER-ASSETS.md). See the
[local CI and Claude Desktop handoff](../handoff/2026-12-02-stage-2-claude-desktop.md) for the fix,
checks and approvals still needed.

**The pack is a stack of overlapping campaigns, not a product catalogue.** An activity id appears
several times with different discounts and windows. Counting rows therefore overstates inventory by
six per cent — and counting only one sheet understates it badly: the first draft said "854 Japan
tours", hand-tallied from `Tours & Activities`. Collapsing the whole pack by activity id gives 884
Japan tours, 29 attractions, 1 other — **914 distinct products**. Both numbers were answers to
different questions. That is why every figure in these documents is now generated.

| Measure | Value |
|---|---:|
| Rows carrying an activity id | 4,721 |
| **Already expired** | **1,604 (34%)** |
| **No product name at all** | **212** |
| No end date given — unknown, **not** evergreen | 10 |
| Named rows retained by the snapshot filter | 2,895 (61%) |
| … of which repeat a product already placed | 175 |
| **Distinct activity placements** | **2,720** |
| Hotels | 831 |
| Destinations | 19 |
| Promo codes | 14, from 47 code × product rows |
| Offers closed to a Bangladesh reader (`isOpenToMarket`) | **1 of 2,720** |
| Hotels closed to a Bangladesh reader | **0 of 831** |

**Snapshot is not availability.** Of the 2,720 activity placements, 2,633 end on 31 December 2026
and 25 start after the 2 December snapshot. `isOfferLive` checks the end only and defaults to UTC;
no offer from this snapshot may be wired until the start/end and Asia/Dhaka boundary are verified.

**The 11.11 sheet is entirely dead** — 704 rows, 0 live. BFCM retains 42 live rows and Winter & Ski
165; both are already folded into the product counts, so neither needs separate treatment.

**Four data faults, recorded rather than smoothed over:**

1. **212 of the 277 Car & Transfers rows carry an activity id and a discount but no product name.**
   A page cannot honestly list a product it cannot name. They are dropped and counted. If transfers
   matter, ask the partner for a named export.
2. **The pack labels both the UAE and Türkiye as "Middle East".** The UAE rows name the country in
   the City column; the Turkish rows do not. Split by title, they become 4 UAE offers (all Abu
   Dhabi) and 9 Türkiye offers — not the 17 the raw sheet implied.
3. **A blank end date is not evergreen.** Ten rows give no end date. Treating those as "runs
   forever" would publish a dead deal indefinitely, so they are dropped and counted. Literal
   `Ongoing` / `Now` in the cell *is* a real evergreen value and is kept.
4. **The hotel-cover email's headline does not match its own attachment.** It promises "~890
   hotels" across "9 destination tabs". The file has **8 curated destination tabs — 720 rows, 20 of
   them the United States** — plus three deal tabs; the ninth tab in the previous pack was the deals
   tab, which is presumably where the count came from. Treat the covering email as a description of
   intent, never as a source of record.

**The hotel pack, reconciled to 831**

| Source | Rows | Distinct ids |
|---|---:|---:|
| 8 curated destination tabs (Thailand, Malaysia, Japan, Mainland China, Hong Kong, Taiwan, Philippines 100 each; United States 20) | 720 | 720 |
| 3 hotel-deal tabs (`Japan Hotel Deals` 64, `Taiwan Hotel Deals` 18, `China Hotel Deals` 36) | 118 | 117 |
| `Hotels` sheet in the Year-End workbook (Japan 37, Singapore 4, Malaysia 2, Philippines 2) | 45 | 45 |
| **Total** | **883** | **831** |

Rows do not sum to distinct ids: **51 curated hotels also carry a hotel-deal record**, and the deal
record supersedes the curated one (it carries the actual stay window, so winning that tie is correct).
One id repeats *inside* `Taiwan Hotel Deals`. No id repeats across the curated tabs themselves, which
is why destination assignment for curated picks — the "last tab wins" behaviour of the dictionary —
is safe today and must not be relied on if the pack is regenerated.

Note the third source. The Year-End workbook's own `Hotels` sheet is where Singapore's 4, Malaysia's
2 and the Philippines' 2 come from; without it those destinations would hold no Klook hotels at all.

**Delivered files**

| File | Purpose |
|---|---|
| `scripts/klook/parse-workbook.py` | Stdlib-only generator; reads gitignored `data/partners/klook/*.xlsx` |
| `src/data/klook/types.ts` | Hand-written union, interfaces, `isOpenToMarket` / `isOfferLive` / `isHotelStayLive` |
| `src/data/klook/registry.ts` | 19 destination records + campaign census + `KLOOK_DATA_CHECKED_ON` |
| `src/data/klook/inventory/*.ts` | 19 modules, one record per product; largest is Japan at 412 KB |
| `src/data/klook/promo-codes.ts` | 14 codes, gated by `KLOOK_PROMO_CODES_CLEARED = false` |
| `scripts/verify-klook-offers.ts` | 36 structural checks; `npm run verify:klook` |

**Verification, with exit codes**

| Command | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run verify:klook` | exit 0 — 36 checks |
| `npm run build` | exit 0 — 159 EN + 158 BN routes |
| `npm run verify:build` | exit 0 — 657 checks |
| **No page output change** | Proven by deleting `src/data/klook` entirely and rebuilding: HTML and JS byte-identical |

The verifier fails if the snapshot is more than 60 days old, if the `KlookDestinationId` union drifts
from the registry, if an inventory module is orphaned or missing, if a module exceeds 600 KB, if an
uncleared promo code is imported, and if any file imports inventory without also importing
`buildKlookDeepLink` — so no page can render a raw `klook.com` link that earns nothing.

**What E0 did not settle, and cannot:** the workbook contains **no image URLs**. Every row has only a
`klook.com` detail link, which returns 403 to automated requests and must not be hotlinked. Page
imagery therefore has to be URAL-designed or come from the owner's Drive `.ai` files (Q3).

---

## 1. Rollout calendar

> **⚠️ v1 ORDER — NOT THE CURRENT TIER ORDER.** This table sequences E1 Thailand → E6 China → E7
> Japan, which was correct for a Bangladeshi-passport audience. The current order is **U0 → Japan
> → China → UK bridge** (see the plan's §4 and §10.1 below). What survives from this table is the
> **gating discipline** and the relative build effort per destination — not the sequence and not
> the dates.

Week 1 is the week commencing **2 December 2026**. Dates are planning targets, not commitments;
each unit still needs its gate.

| Week | Unit | Deliverable | Gate |
|---|---|---|---|
| **1** (2–8 Dec) | **E0** ✅ | Data spine delivered: `parse-workbook.py`, `types.ts`, `registry.ts`, 19 `inventory/*.ts`, `promo-codes.ts`, `verify-klook-offers.ts` | `lint` + `verify:klook` + `verify:build` exit 0; **no page output changes** — proven |
| **2** (9–15 Dec) | **E1** | Small Bangkok pilot on existing pages, EN + BN; review current hotel picks first | Workbook exposure contained, GitHub CI green, owner says **Start E1**; later `verify:build` exits 0 and owner reviews both locales |
| **3** (16–22 Dec) | **E2** | Singapore: shortlist from revalidated activity and hotel records | `verify:build` 0 |
| **3** (16–22 Dec) | **E3** | Malaysia: review existing hotel picks and shortlist eligible additions | `verify:build` 0 |
| **4** (23–29 Dec) | **E4** | UAE: 4 Abu Dhabi attractions on the Dubai page (no Klook hotels) | `verify:build` 0 |
| **4** (23–29 Dec) | **E5** | London: 26 tours top-up (no hotels, no attractions) | `verify:build` 0 |
| **5** (30 Dec–5 Jan) | **Re-check** | Re-parse the pack. Most deal rows expire 31 Dec | `verify:klook` 0 after refresh |
| **6–7** (6–19 Jan) | **E6** | China destination page, EN+BN | full destination gate |
| **8–9** (20 Jan–2 Feb) | **E7** | Japan destination page — *ski season, and the 64-hotel deal runs to 31 Mar* | full destination gate |
| **10+** | **E8 / E9** | Vietnam, Indonesia — only if E1–E7 produced clicks | data decision |

**Why Japan is proposed after China:** the hotel sheet records a stay window through 31 March 2027,
separate from the December Winter & Ski activity campaign. The January target depends on checked
booking eligibility, fresh inventory and owner approval.

Run one named unit at a time. Calendar targets do not authorise parallel work or publication.

---

## 2. Tracking specification

Every placement carries a distinct `sub_id`, passed as the second argument to
`buildKlookDeepLink(targetUrl, subId, "klook")`. Without it, a click cannot be attributed to the
surface that produced it, and the kill rule in §3 cannot operate. Tracked clicks are not revenue;
report confirmed qualifying bookings and commission separately.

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
| R2 | Promo-code permission refused | Medium | Low | Keep uncleared codes out of content and rendered output. Eligible bookings through tracked links can still earn commission | Owner decision |
| R3 | Most activity placements end 31 Dec 2026 | **Certain** | Medium | Refresh dated inventory. Test future/expired visibility in saved HTML and running pages; plan a rebuild for dated static claims | Reviewer |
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
3. Run `npm run verify:klook`. Its structural date checks are relative to the snapshot; review the
   actual dates for the release and remove expired rows rather than extending them.
4. Run `npm run build` and `npm run verify:build`.
5. Inspect the saved HTML and running page, in both languages, at the Asia/Dhaka date boundary.
   Future and expired promotions must not render. Plan an approved rebuild for already-published
   static HTML, or use evergreen copy when a timely rebuild is not guaranteed.
6. Record what survived, in this file.

**Candidates to revalidate in January 2027:** selected Japan transport, Singapore and Thailand
activities, and any records labelled ongoing. The Japan hotel deal's stay window ends 31 March
2027; confirm the booking window separately. The Japan/South Korea winter code is still uncleared.

**Exclude:** all records that end on or before 31 December 2026, including 13 of the 14 codes.
Check each market's remaining records instead of treating a whole destination as eligible or expired.

E6 (China) remains a January target only if the owner approves and fresh inventory is verified.

---

---

## 12. Three-system status model (do not conflate)

**GitHub**, **CI**, and the **live site** are three independent states. A commit merged
is not the same as CI passing, which is not the same as the production site serving the
new build. They must be recorded separately in this register.

| System | Source of truth | Checked by | As at 2026-12-02 |
|---|---|---|---|
| **GitHub** (repo content, file removal) | `git log`, `git show` | `git merge-base --is-ancestor`, HEAD inspection of committed paths | Fixed — `c3b4d6f` removed workbooks; `e22f7e6` fixed brand-mark test |
| **CI** (build checks) | GitHub Actions run history | `gh runs view <id>`; locally `npm run lint && npm run build && npm run verify:build` | Green — all checks pass on `origin/main` |
| **Live site** (`uraltravel.co.uk`) | HTTP responses against deployed assets | `curl -sI https://uraltravel.co.uk/<path>` (HEAD only); never download | Still serving three workbook files at HTTP 200; see [KLOOK-PARTNER-ASSETS.md](KLOOK-PARTNER-ASSETS.md) incident block. Not yet closed. |

Once the live-site incident closes, add a one-line evidence line here (URL,
`cf-cache-status`, response code) so future readers can confirm without re-running
the curl themselves.

### Expiry assumptions — corrections to the calendar (§1)

The rollout schedule in §1 treats expiry dates as *planning targets*; these notes correct
what was assumed wrong at draft time.

- **~34% of pack rows were already expired on 2 December 2026** (1,604 of 4,721). The
  calendar starts counting from a pool that is one-third dead, not from a full house.
- **`🛒 11.11 Deals` sheet: fully dead.** 704 rows, 0 live. Nothing to salvage.
- **`🖤 BFCM` sheet: 42 of 624 rows still live** (already folded into product counts above).
- **`🎿 Winter & Ski`: 165 of 360 rows still live** (also folded into counts). Note: the
  2028 date belongs to Japan transport passes in a different tab, not to Winter & Ski.
- **Most deal rows expire 31 December 2026.** They drop off automatically when
  `isPromoActive()` evaluates past their window — no code change needed.
- **Japan Hotel Deals runs to 31 March 2027** — the single most durable asset in the pack.
- **Thailand rows run to 31 January 2027.**
- **Singapore attractions run to 31 July 2027.**

### Date-check rule (applies to every verified unit)

A unit whose pages render nothing once a promotional window closes must prove *both* of
these — not either/or:

1. **`dist/` contains no stale card.** Verify via `verify:build` and an eye-test of the
   generated HTML files. (This is what `verify:build` is already wide enough to catch for
   metadata and link integrity.)
2. **The deployed page renders nothing.** After any deploy lands, open the built page in a
   browser, wait for the React tree to mount, and confirm no expired cards remain visible.

**Reason:** a build that compiles is not proof the live page is correct. A stale cache or an
old deployment URL can show inventory that the data layer has correctly dropped. Both
checks are required before marking the unit done.

### Blank-end-date ≠ evergreen

Rows with no `endsOn` value in the raw workbook are **not** treated as evergreen. They are
dropped and counted as unknown. Only literal cells reading `Ongoing` / `Now` are accepted
as genuine open-ended offers. This avoids publishing a deal indefinitely simply because
the partner forgot to fill a column.

### Uncleared promo codes — public-output boundary

Fourteen promo-code strings are committed in `src/data/klook/promo-codes.ts` (added at E0,
commit `56bdc8b`). They are gated behind

```ts
const KLOOK_PROMO_CODES_CLEARED = false
```

and `npm run verify:klook` fails on any page that imports an uncleared code. **Nothing in
the public surface renders them.**

Two important consequences:

1. **Deleting `promo-codes.ts` does not remove the 14 strings from Git history.** Once
   pushed to `origin/main`, they are reachable in the blob store until GitHub expires the
   object (~90 days after a hard-force-push rewrite). Treat code clearance as still open
   with Travelpayouts / Klook (target Q1 per the register's original plan) regardless of
   repo hygiene.
2. **Never paste a code string into a published article, screenshot, or social post.**
   The gate exists to prevent exactly that leak. If permission arrives, flip
   `KLOOK_PROMO_CODES_CLEARED` to `true`, regenerate with the updated parser, and verify
   the two-condition rule in §above before shipping.

---

## 10. Decision log

| Date | Decision | Reason | Decided by |
|---|---|---|---|
| 2026-12-02 | Partner files move to `data/partners/klook/`, gitignored | `public/` is served; one file holds another partner's financials | Reviewer, owner-approved |
| 2026-12-02 | No `/deals` page | Would be empty 29 days after launch | Reviewer |
| 2026-12-02 | Plan rebased from promo codes onto destination inventory | Codes expire, are unconfirmed, and do not carry the commission | Reviewer |
| 2026-12-02 | Primary tier = 5 existing pages before any new page | Less implementation work; test earnings before adding routes | Reviewer |
| 2026-12-02 | China proposed before Japan | Audience and lead-time assumptions; parallel Japan drafting needs a separate decision | Reviewer |
| 2026-12-02 | No attraction detail pages for new markets yet | Thin-content risk; existing 59 are Europe/US only | Reviewer |
| 2026-12-02 | Writer produces files, never commits | A writer that commits is unreviewed | Reviewer |
| 2026-12-02 | One record per **product (activity id)**, not per spreadsheet row | The workbook stacks overlapping campaigns; row counts overstate inventory | Reviewer |
| 2026-12-02 | Placement ranking: latest `endsOn` → latest `startsOn` → higher parsed discount | Deterministic tie-break, documented as a rule rather than a claim | Reviewer |
| 2026-12-02 | `discountPercent` parsed only when the cell is exactly `N% OFF` | "Up to 50%" and "50% OFF 3rd/4th Guest" are not flat discounts; stored `null` and used for ordering only, never rendered as a claim | Reviewer |
| 2026-12-02 | Blank end date = unknown, row dropped and counted | Publishing an undated row as evergreen would keep a dead deal live forever | Reviewer |
| 2026-12-02 | Market restriction modelled as `all` / `exclude` / `only`, not a Bangladesh boolean | The site is read worldwide; a boolean would misrepresent every other reader | Reviewer |
| 2026-12-02 | UAE and Türkiye split out of "Middle East" | The raw label conflates two markets; unmatched rows warn rather than default | Reviewer |
| 2026-12-02 | 212 nameless Car & Transfers rows dropped, not invented | A page cannot name a product it has no name for | Reviewer |
| 2026-12-02 | `verify:klook` requires `buildKlookDeepLink` wherever inventory is imported | A raw `klook.com` link earns zero commission, silently | Reviewer |

### 10.1 v2 reversal log — 2 December 2026

The owner changed the **audience** for new content to a UK reader, English only. These entries
supersede the v1 rows above; nothing here is a change to already-published pages.

| Date | Decision | Reason | Decided by |
|---|---|---|---|
| 2026-12-02 | **New content targets a UK reader, English only** | Passport determines both the visa friction and the commission. UK passports face no visa for Japan or China. Owner decision. | **Owner** |
| 2026-12-02 | **Existing 70 posts and their 70 Bengali twins stay untouched** | 41 slugs name Bangladesh and already rank; deleting a working corpus to fund an unranked one is a net loss | **Owner (hybrid scope)** |
| 2026-12-02 | *(supersedes "China before Japan")* **Japan before China** | The v1 reason was Bangladeshi visa friction. British passport: no visa for Japan (90 days) or China (30 days to 31 Dec 2028). Japan also has 101 city-keyed hotels vs China's 36, and runs to 2028 | Reviewer, owner-approved |
| 2026-12-02 | *(supersedes "Primary tier = 5 existing pages")* **Tier 1 = Japan, China** | Thailand's 100 hotels carry **no city**, so no city hotel page can be built; Japan/China are the only markets with both attractions and city hotels | Reviewer |
| 2026-12-02 | **U0: English-only blog mechanism precedes all content** | No per-slug Bengali opt-out exists; six `verify:build` gates assert count parity and would fail | Reviewer |
| 2026-12-02 | **No UK or Europe hotel page until Klook supplies hotels** | UK pack: 0 hotels. Europe pack: 0 hotels. A hotel page there would have nothing to show | Reviewer |
| 2026-12-02 | **eVisas re-baselined as a Bangladeshi-audience asset** | All five campaigns sell a visa to *enter* the named country. A British passport needs none of them except Pakistan. `sid=uk` sells a UK visa and cannot convert on a UK reader | Reviewer |
| 2026-12-02 | **The seven UK eVisas placements are flagged, not yet fixed** | They are outbound Umrah articles written for British readers, yet they render an inbound UK-visa CTA. Separate unit (U4) | Reviewer |
| 2026-12-02 | **U4 removes the CTA on both locales** (closes Q8, delegated by the owner) | The `/bn` twins are translations of the same UK-resident article — "যুক্তরাজ্য থেকে ওমরাহ" = "Umrah **from** the UK", and ATOL is a UK regulator's scheme. Both locales address a British resident, who needs no UK visa. Keeping it on `/bn` would preserve the bug for a smaller readership | Reviewer, delegated by owner |
| 2026-12-02 | **`london-guide` is NOT part of the eVisas bug** | Its title is "London Destination Guide from Bangladesh" and it has a `/bn/` twin; its reader is a Bangladeshi planning a UK trip, for whom `sid=uk` is correct. An earlier register entry wrongly grouped it — corrected here | Reviewer |
| 2026-12-02 | **eVisas for UK readers is a research direction, not a campaign swap** | None of the five campaigns fits a British passport after the 14-code restriction. The GB catalogue snapshot does not exist in the repo; U5 captures it | Reviewer |
| 2026-12-02 | *(supersedes "eVisas is a zero-revenue channel for UK")* **eVisas is complementary, not dead** | The destinations where a British passport needs a visa (Egypt 47, India 56, Cambodia 14, Kenya 11 Klook offers) all have **0 hotels**; the destinations with hotels (Japan, China) need no visa. The two models stack by market, not on one page | Reviewer |
| 2026-12-02 | **Rollout calendar left at v1 dates until U0 ships** | A dated calendar built on an unbuilt mechanism is a guess; relative order is what survives | Reviewer |

---

## 11. Open questions

| # | Question | Blocks | Who answers |
|---|---|---|---|
| Q1 | Are the 14 promo codes cleared for affiliate republication? | Only the code layer, not the plan | Travelpayouts / Klook |
| Q2 | Is a Bengali reviewer available? | Bengali quality certification (§6) | Owner |
| Q3 | Does the owner want Drive `.ai` creatives exported, or URAL-designed banners only? | E1 image assets | Owner |
| Q4 | Which existing article is the quality exemplar? | Writer's first submission | Reviewer + owner |
| Q5 | Will a new Klook pack arrive before January? | U2 (China) timing | Travelpayouts |
| Q6 | Does eVisas offer any campaign a **British passport** actually needs, beyond Pakistan? | Whether eVisas belongs in the UK revenue model at all | Travelpayouts / eVisas |
| Q7 | Will Klook supply a **UK / Europe hotel** pack? | Whether a home-market hotel page is ever buildable | Travelpayouts / Klook |
| Q8 | ~~Remove on English only, or `/bn/` too?~~ **CLOSED 2026-12-02 — remove on both.** | Was U4 scope | Reviewer, delegated by owner |
| Q9 | What does eVisas' `/app/destinations` list for nationality **GB**, as at a stated date? | **Every** UK-reader visa page — no page may claim eligibility without it (U5) | Reviewer / owner |
| Q10 | In which of those GB destinations does eVisas actually beat the official portal (Egypt's $30 kiosk; India's own eVisa)? | Whether an eVisas-for-UK page can honestly recommend it | Owner + provider |
