# Stage 2 — Expansion: the earning plan

**Lifecycle: CURRENT PLAN. Created 2 December 2026. Supersedes `KLOOK-PARTNER-ASSETS-PLAN.md`.**
**Status: awaiting owner approval on the tier order. No site change has been made.**

Read with:
- [`KLOOK-PARTNER-ASSETS.md`](KLOOK-PARTNER-ASSETS.md) — what the raw files are and what may not be done with them
- [`EXPANSION-OPERATING-MANUAL.md`](EXPANSION-OPERATING-MANUAL.md) — how any tool or person works on this stage
- [`STAGE-2-EXECUTION-REGISTER.md`](STAGE-2-EXECUTION-REGISTER.md) — calendar, tracking spec, risks, rollback, decision log
- [`CLAUDE-CONTENT-BRIEF.md`](CLAUDE-CONTENT-BRIEF.md) — the writing brief handed to Claude

---

## 1. What changed since the first plan

The first plan was built on the **14 promo codes**. That was the wrong centre of gravity, for three reasons:

1. The codes expire on **31 December 2026** — 29 days from today.
2. The codes are **not confirmed** as cleared for affiliate republication. Still open.
3. The commission is earned on the **tracked click**, not on the code. The code is a 5% reader discount, not our revenue.

What the full inventory actually contains is far more valuable: **2,720 distinct live products across 19 destinations**, plus **831 hotels**, plus hotel deal sheets, transport passes and convenience products. Most of that does not expire in December.

**So the plan is rewired:** from *"publish some promo codes before they die"* to **"open more destinations, on pages we already have, from inventory that lives longer."**

The codes become a small optional layer on top, if and when permission arrives.

---

## 2. The inventory, measured

**These figures are generated, not hand-counted.** They come from `src/data/klook/registry.ts`,
which `python scripts/klook/parse-workbook.py` derives from the two partner workbooks, and which
`npm run verify:klook` re-checks. Snapshot **2026-12-02**.

One row here is **one bookable product**, not one spreadsheet row. The workbook stacks overlapping
campaigns, so the same activity id appears several times with different discounts and windows. The
generator collapses each id to its currently-running placement. A count of sheet rows therefore
overstates the inventory — which is why the first version of this table did not survive contact
with the data.

| Destination | Offers | Attr | Tours | Hotels | Deal hotels | Latest live end | Page |
|---|---:|---:|---:|---:|---:|---|---|
| **Japan** | **914** | 29 | 884 | **168** | 101 | **2028-03-31** | new |
| **Mainland China** | **336** | 29 | 307 | **125** | 36 | 2026-12-31 | new |
| **Thailand** | **217** | 8 | 206 | **100** | 0 | 2027-01-31 | yes |
| Europe | 201 | 5 | 196 | 0 | 0 | 2026-12-31 | new |
| South Korea | 161 | 6 | 142 | 0 | 0 | 2026-12-31 | new |
| **Taiwan** | 129 | 11 | 116 | 111 | 17 | 2026-12-31 | new |
| Oceania | 125 | 3 | 122 | 0 | 0 | 2026-12-31 | new |
| India & South Asia | 120 | 0 | 120 | 0 | 0 | 2026-12-31 | new |
| Rest of world | 120 | 0 | 120 | 0 | 0 | 2026-12-31 | new |
| Americas | 114 | 8 | 106 | 20 | 0 | 2027-05-17 | new |
| **Indonesia (Bali)** | 83 | 1 | 82 | 0 | 0 | 2026-12-31 | new |
| **Vietnam** | 76 | 9 | 67 | 0 | 0 | 2027-01-03 | new |
| **Singapore** | 32 | 14 | 18 | **4** | 4 | 2027-07-31 | yes |
| **Malaysia** | 28 | 1 | 27 | **101** | 2 | 2026-12-31 | yes |
| United Kingdom | 26 | 0 | 26 | 0 | 0 | 2026-12-31 | yes |
| Hong Kong & Macau | 24 | 6 | 17 | 100 | 0 | 2026-12-31 | new |
| Türkiye | 9 | 0 | 9 | 0 | 0 | 2026-12-31 | new |
| United Arab Emirates | **4** | 4 | 0 | 0 | 0 | ongoing | yes |
| Philippines | 1 | 0 | 1 | 102 | 2 | 2026-12-31 | new |
| **Total** | **2,720** | | | **831** | | | |

### What the pack actually contains

| Measure | Value |
|---|---:|
| Rows carrying an activity id | 4,721 |
| Live on the snapshot date | 2,895 (61%) |
| **Already expired** | **1,604 (34%)** |
| No end date given (unknown, not evergreen) | 10 |
| **No product name at all** | **212** |
| Distinct live products after collapsing campaigns | **2,720** |
| Hotels | 831 |
| Promo codes | 14, from 47 code × product rows |

**A third of the pack was already dead on arrival.** Everything dated 2026-12-31 — which is most
of it — will be dead again by 1 January 2027. That is why the register schedules a re-parse rather
than treating this as a one-time import.

Two data faults are recorded rather than smoothed over:

- **212 of the 277 Car & Transfers rows carry an activity id and a discount but no product name.**
  A page cannot honestly list a product it cannot name, so they are dropped and counted. Ask the
  partner for a named version if transfers matter.
- **The pack labels both the UAE and Türkiye as "Middle East".** The UAE rows name the country in
  the City column; the Turkish rows do not. They are now split, which is why the UAE holds 4 offers
  and not the 17 the raw sheet suggested — the other 9 were Istanbul and Cappadocia tours.


### The three facts that drive every decision below

**Fact 1 — Japan is the deepest market by a wide margin.** 914 live products, 168 hotels and the
longest-lived deal in the entire pack (**31 March 2028**). It is 2.7× China, the next destination.
Its hotel deal is also the only one that survives the new year in useful form: *stay a minimum of
3 nights, up to 50% off, stays 1 December 2026 – 31 March 2027*, across 64 properties.

**Fact 2 — Only five destinations already have a page on uraltravel.co.uk.**

| Existing destination page | Klook inventory available | Gap |
|---|---|---|
| `/destinations/thailand-guide` | 217 offers, 100 hotels | Only 8 are attractions; hotel picks unused |
| `/destinations/malaysia-guide` | 28 offers, 101 hotels | Thin on tours; hotel picks unused |
| `/destinations/singapore-guide` | 32 offers, 4 hotels | **Zero** Klook content wired; few hotels |
| `/destinations/dubai-guide` | 4 offers, 0 hotels | **Zero** Klook content wired; inventory is thin |
| `/destinations/london-guide` | 26 offers, 0 hotels | **Zero** Klook content wired; no hotel guide exists |
| `/destinations/nepal-guide`, `maldives-guide`, `kashmir-guide` | none | Nothing to add |

**The primary tier is thinner than it first looked.** Singapore, Malaysia, Dubai and London have
pages but very little usable inventory. That does not change the order — a page that already exists
still costs less to improve than a new one — but it caps what E2–E5 can achieve, and it means
**E1 Thailand is the only primary unit with enough inventory to build a rich page**.

**Fact 3 — The commission is asymmetric.** Hotels pay 8%; tours and attractions pay 12%. But the basket sizes invert it:

| Booking | Typical value | Rate | You earn |
|---|---:|---:|---:|
| Bangkok hotel, 4 nights | ~$280 | 8% | **~$22** |
| Day tour | ~$60 | 12% | ~$7 |
| Attraction ticket | ~$25 | 12% | ~$3 |

**Hotels are the revenue engine. Attractions and tours are the click magnet that gets someone onto the page.** A destination page needs both: attractions to earn the search visit, hotels to earn the money.

---

## 3. The two-sided opportunity — eVisas

URAL already earns from visa referrals through `src/data/evisaProgram.ts`. Only three commercial campaigns exist: **`uae`, `morocco`, `thailand`**.

Cross that against Klook inventory:

| Destination | eVisas campaign | Klook inventory | Two-sided? |
|---|---|---|---|
| **Thailand** | ✅ `thailand` | 217 offers (8 attractions), 100 hotels | **YES — full chain** |
| **UAE** | ✅ `uae` | 4 offers (all Abu Dhabi attractions), 0 hotels | **YES — partial** |
| Morocco | ✅ `morocco` | none | Visa only |
| China | ✗ | 336 offers, 125 hotels | Klook only |
| Japan | ✗ | 914 offers, 168 hotels | Klook only |
| Singapore | ✗ | 32 offers, 4 hotels | Klook only |
| Malaysia | ✗ | 28 offers, 101 hotels | Klook only |
| Vietnam | ✗ | 76 offers, 0 hotels | Klook only |

**Thailand is the single best-earning destination on this list** — it is the only one where a reader can be monetised twice on the same visit: visa service, then attraction tickets, then hotel. That is why it is work unit E1, not a later tier.

---

## 4. Priority tiers

Ranked by **time-to-first-commission**, not by inventory size. The user asked for China and Japan specifically — they are in Tier 2 and Tier 3, and the reasoning for the order is stated rather than assumed.

### PRIMARY — no new page required. Fix what is already earning.

| # | Destination | Why it is first | Build cost |
|---|---|---|---|
| **E1** | **Thailand** | Only two-sided destination, and the only Primary unit with enough inventory to build a rich page: 217 offers (8 attractions, 206 tours) + 100 hotels, all unused | Lowest |
| **E2** | **Singapore** | 14 attractions and 18 tours with deals running to **31 July 2027** — the longest accessible window. Page exists with **zero** Klook content, but only 4 hotels | Low |
| **E3** | **Malaysia** | 101 hotels + 28 offers. Page exists. Second-largest Bangladeshi leisure market | Low |
| **E4** | **UAE / Dubai** | eVisas campaign exists. 4 Abu Dhabi attractions fill the product gap on the Dubai page; **no Klook hotels at all** | Low |
| **E5** | **UK / London** | 26 tours, 0 attractions, 0 hotels. Page exists. Small but free | Trivial |

**Deliverable at the end of Primary:** five existing pages carrying real, tracked, dated inventory. No new routes, no new navigation, no new sitemap entries. Every click attributable.

**Ceiling warning.** E2, E4 and E5 cannot become rich pages — Singapore has 4 hotels, Dubai has 4 attractions and no hotels, London has 26 tours and nothing else. They are worth wiring because the page already exists and the cost is near zero, not because they will earn much. E1 Thailand is the only Primary unit where the full hotels-plus-attractions structure is possible.

### SECONDARY — one new destination page. Highest inventory-to-effort ratio.

| # | Destination | Why | Build cost |
|---|---|---|---|
| **E6** | **China** | 336 offers (29 attractions, 307 tours) + 125 hotels, 36 with live deals. Fast-growing Bangladeshi business and student travel. Largest inventory of any market that is not Japan | Medium |

China is the answer to "which new page earns soonest." It has the volume, the hotels, and an audience that is already travelling there.

### TERTIARY — new pages with a longer payback

| # | Destination | Why it waits | Build cost |
|---|---|---|---|
| **E7** | **Japan** | Biggest inventory in the pack (914 offers, 168 hotels, 101 with live deals) and the longest-lived deals (to 2028). But the lowest Bangladeshi visitor volume and the hardest visa. **Start the content in parallel — it needs the most lead time — but launch after China** | High |
| **E8** | **Vietnam** | 76 offers (9 attractions), 0 hotels. Deals to Jan 2027. Cheap destination, growing Bangladeshi interest | Medium |
| **E9** | **Indonesia / Bali** | 83 offers, 0 hotels. Note: Indonesian eVisa for Bangladeshi passports requires a sponsor/guarantor, which adds friction | Medium |

### QUATERNARY — not now

Taiwan, Hong Kong & Macau, South Korea, Philippines, Europe, Oceania, Americas, India & South Asia. Inventory exists; audience or visa friction does not justify the build. Revisit only with four weeks of Tier 1–2 data.

---

## 5. Work units and gates

Every unit follows the same shape: **data → content → wire → verify → owner approves → ship.**
No unit may skip a gate. The operating manual defines the handoff between roles.

### E0 — The spine (must complete before anything else)

Parse both workbooks once, offline, into committed typed modules. No runtime xlsx dependency, no
spreadsheet in `public/`.

| Output | Contents |
|---|---|
| `scripts/klook/parse-workbook.py` | Stdlib-only generator. Reads the gitignored `data/partners/klook/*.xlsx` and writes every module below |
| `src/data/klook/types.ts` | Hand-written: destination union, record interfaces, and the `isOpenToMarket` / `isOfferLive` / `isHotelStayLive` helpers |
| `src/data/klook/registry.ts` | 19 destination records, the campaign census, and `KLOOK_DATA_CHECKED_ON` |
| `src/data/klook/inventory/<destination>.ts` | One module per destination — offers and hotels, collapsed to one record per product |
| `src/data/klook/promo-codes.ts` | The 14 codes, gated by `KLOOK_PROMO_CODES_CLEARED = false` |
| `scripts/verify-klook-offers.ts` | 36 structural checks (below) |

**One record per product, not per row.** The workbook stacks overlapping campaigns, so an activity
id appears several times with different discounts and windows. The generator keeps the currently
running placement by the ranking rule: latest `endsOn` → latest `startsOn` → higher parsed discount.
A destination module therefore holds products, never campaigns.

**The verifier fails on:** a stale snapshot (over 60 days), the `KlookDestinationId` union drifting
from the registry, an orphan or missing inventory module, a module over 600 KB, an uncleared promo
code being imported, and — the important one — any file that imports inventory without also
importing `buildKlookDeepLink`, so no page can ever render a raw `klook.com` link that earns nothing.

**Gate:** `npm run lint` exits 0; `npm run verify:klook` exits 0; **no page output changes**.
That last gate was proven by deleting `src/data/klook` entirely and rebuilding: the HTML and JS
were byte-identical. E0 adds data, not UI.

### E1–E5 — Existing-page deepening

For each destination:
1. Select 12–15 hotels, prioritising the 🔥 Hot selling tag
2. Select 8–12 attractions/tours, prioritising live windows
3. Add to the existing page via `KlookHotelOffers` / `KlookHotelSpotlight`
4. Each card carries its own `sub_id`: `klook_<surface>_<destination>_<id>`
5. EN and BN copy for every card

**Gate per destination:** `npm run build` + `npm run verify:build` exit 0; no layout shift; every link resolves through `buildKlookDeepLink`; expired rows render nothing.

### E6–E9 — New destination pages

Each new page needs, at minimum:
- A route and a nav/footer entry
- EN + BN content in the three-file contract (`blogContent.ts` / `constants.ts` / `bengaliContent.ts` or the destination equivalent)
- The eVisas panel if a campaign exists, otherwise the official visa portal link
- A hotel block and an attractions block, both registry-driven
- A blog category filter if a new category string is introduced
- Sitemap and prerender inclusion

**Gate per destination:** `npm run verify:build` exits 0; the page appears in `dist/` with correct canonical, schema, and both locales; no category is unreachable from `/blog`.

### E10 — Cross-surface wiring

Search index, related-content cards, hub links, nav. Only after the destination pages exist.

**Gate:** `verify:build` plus a manual click-through of every new internal link in `dist/`.

### E11 — Measurement

- `sub_id` convention: `klook_<surface>_<destination>_<id>`
- Weekly review against `docs/03-social/WEEKLY-SCORECARD.csv`
- **Kill rule:** a placement with zero clicks across two consecutive weeks is removed, not defended

**Gate:** four weeks of data before any Quaternary destination is opened.

---

## 6. Dates, handled as data

No date is typed into prose. Every window lives in the registry and is evaluated by `isPromoActive()` in Bangladesh time (UTC+06:00), then stripped from rendered text by `sanitizeExpiredPromoText()`.

| Asset | Window | Note |
|---|---|---|
| Japan hotel deals (64 hotels, stay 3 nights, up to 50% off) | 2026-12-01 → **2027-03-31** | Longest-lived hotel asset |
| Japan transport passes and selected tours | to **2028-03-31** | Longest-lived anything |
| Singapore attractions | to **2027-07-31** | Longest accessible window |
| Thailand | to **2027-01-31** | |
| China, Malaysia, Taiwan, HK, UAE, UK | to **2026-12-31** | Re-check in January |
| `TNA2026JPKRWINTER15OFF` | to **2027-02-28** | Only code outliving December |
| 13 of 14 promo codes | to **2026-12-31** | Permission still unconfirmed |
| `🛒 11.11 Deals` sheet | 704 rows, **all expired** | Nothing to salvage — 0 live |
| `🖤 BFCM` sheet | 624 rows, 42 still live | Already folded into the product counts |
| `🎿 Winter & Ski` sheet | 360 rows, 165 still live | Already folded into the product counts; the March date belongs to the hotel-stay deal, not these activities |

**What these dates mean in practice.** ~34% of the pack was already expired when imported
(1,604 of 4,721 rows). The rollout schedule starts from a partially-dead pool, not a full
one. The calendar dates below are planning targets; gates from
[`EXPANSION-OPERATING-MANUAL.md`](EXPANSION-OPERATING-MANUAL.md) still apply. Blank `endsOn`
cells are treated as unknown — those rows are dropped and counted, never published as
evergreen. See the register's §12 for the full expiry breakdown and the Jan-1 re-check
rule.

**Consequence:** 1 January 2027 requires no code change. Pages that lose all their inventory
simply render fewer cards. But a build that compiled is not proof the deployed page is right
— verify both the saved HTML in `dist/` *and* the running browser once a window closes.

---

## 7. What this plan deliberately does not do

- **No `/deals` page.** It would be a thin page that empties itself in 29 days.
- **No promo codes published** until permission is confirmed in writing.
- **No hotlinked Klook images.** `klook.com` returns 403 and the photography is licensed to Klook.
- **No Japan page before China.** Japan has more inventory but less audience; starting it in parallel is allowed, launching it first is not.
- **No new navigation** until at least one destination page is proven.
- **No figures from the KKday workbook** anywhere public. Internal prioritisation only.

---

## 8. What the owner must approve

1. **Takedown of the leaked workbooks — urgent, and not a code change.** They were deleted from git
   in `c3b4d6f`, but on 2 December 2026 all three still answered HTTP 200 on the live site. The
   removal has never reached production. Someone must open Cloudflare → Pages → *URAL* →
   Deployments, find the deployment for `c3b4d6f` ("fix(security): remove the partner workbooks…"),
   and confirm what happened to it: failed, skipped, or never created. Retry it. Then delete the
   older deployment URLs that still hold the files. See the incident block in
   [`KLOOK-PARTNER-ASSETS.md`](KLOOK-PARTNER-ASSETS.md).
2. **Tier order** — Primary (E1–E5, existing pages) before Secondary (E6, China) before Tertiary (E7–E9, Japan/Vietnam/Bali). Confirm or reorder.
3. **E0** — the data spine touches no page and unblocks everything else. Delivered and pushed as
   `56bdc8b`; it needs only a read of the register's §0.3, not a deploy.
4. **Japan parallel start** — content drafting may begin before China ships, because it has the longest lead time.
5. **Deployment** — remains separately gated. Nothing ships to Cloudflare without explicit owner approval per change.

### Approval reminders baked into the process (not new approvals, just clarity)

- **Start state is one-third expired.** ~34% of rows were already dead when imported (see §2).
  The calendar reflects that; do not treat a January re-check as a rescue rather than a refresh.
- **Blank end-date ≠ evergreen.** Rows with no `endsOn` cell are dropped and counted. Never
  publish them by filling in a guessed date.
- **Date-checks are two-condition, not one.** Before marking any unit done after its promo
  window closes, verify both that `dist/` contains no stale card *and* that the deployed
  browser page renders nothing. A passing build does not guarantee the live page is right.
- **Promo-code strings persist in Git history even after deletion.** `src/data/klook/promo-codes.ts`
  carries fourteen codes added at E0. Even if you later `git rm` the file, the strings remain
  reachable from `origin/main` until GitHub expires the blob (~90 days post-force-push rewrite).
  Code clearance stays open with Travelpayouts/Klook until written confirmation arrives.
  Until then `KLOOK_PROMO_CODES_CLEARED = false` and every public import path blocks uncleared
  codes via `verify:klook`. Never paste a code into an article, screenshot, or social post.
- **Per-deployment URLs need their own takedown.** After the production retry closes the
  incident, delete the earlier deployment URLs in the dashboard so old preview links cannot
  re-expose the files while the production build is pending.
