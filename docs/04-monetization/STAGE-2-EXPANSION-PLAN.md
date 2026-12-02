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

What the full inventory actually contains is far more valuable: **~1,700 live products across 15 destinations**, plus **~890 curated hotels**, plus hotel deal sheets, transport passes and convenience products. Most of that does not expire in December.

**So the plan is rewired:** from *"publish some promo codes before they die"* to **"open more destinations, on pages we already have, from inventory that lives longer."**

The codes become a small optional layer on top, if and when permission arrives.

---

## 2. The inventory, measured

Counts are from the Year-End pack and the December hotel-picks file, as at 2 December 2026.
"Live" means the deal end date is today or later, or the row says Ongoing.

| Destination | Attractions | live | Tours | live | Hotel deals | Curated hotels | Latest deal end |
|---|---:|---:|---:|---:|---:|---:|---|
| **Japan** | 36 | 33 | **854** | 854 | 39 | **100** | **2028-03-31** |
| **Mainland China** | 39 | 34 | **346** | 305 | 0 | **100** | 2026-12-31 |
| **Thailand** | 12 | 12 | 207 | 207 | 2 | **100** | 2027-01-31 |
| Europe | 10 | 5 | 197 | 197 | 0 | 0 | 2026-12-31 |
| **Taiwan** | 13 | 13 | 117 | 117 | 1 | 100 | 2026-12-31 |
| South Korea | 9 | 6 | 116 | 116 | 0 | 0 | 2026-12-31 |
| Oceania | 3 | 3 | 122 | 122 | 0 | 0 | 2026-12-31 |
| **Singapore** | **21** | **15** | 17 | 17 | 6 | 0 | **2027-07-31** |
| **Vietnam** | 9 | 9 | 67 | 67 | 2 | 0 | 2027-01-03 |
| **Malaysia** | 1 | 1 | 27 | 27 | 3 | **100** | 2026-12-31 |
| Indonesia (Bali) | 1 | 1 | 82 | 82 | 0 | 0 | 2026-12-31 |
| HK & Macau | 12 | 10 | 17 | 17 | 0 | 0 | 2026-12-31 |
| Middle East (UAE) | 8 | 8 | 9 | 9 | 0 | 0 | 2026-12-31 |
| United Kingdom | 1 | 1 | 26 | 26 | 0 | 0 | 2026-12-31 |
| Americas | 12 | 12 | 106 | 106 | 0 | 0 | 2027-05-17 |
| India & South Asia | 0 | 0 | 120 | 120 | 0 | 0 | 2026-12-31 |
| Philippines | 0 | 0 | 1 | 1 | 7 | 100 | 2026-12-31 |

### The three facts that drive every decision below

**Fact 1 — Japan is the deepest market by a wide margin.** 854 tours, 36 attractions, 100 curated hotels, 39 hotel deals, and the longest-lived deal in the entire pack (**31 March 2028**). It is 2.5× the next destination.

**Fact 2 — Only five destinations already have a page on uraltravel.co.uk.**

| Existing destination page | Klook inventory available | Gap |
|---|---|---|
| `/destinations/thailand-guide` | 207 tours, 12 attractions, 100 hotels | Hotel picks under-used |
| `/destinations/malaysia-guide` | 27 tours, 1 attraction, 100 hotels | Hotel picks under-used |
| `/destinations/singapore-guide` | 15 live attractions, 6 hotels | **Zero** Klook content wired |
| `/destinations/dubai-guide` | 8 attractions, 9 tours (Abu Dhabi) | **Zero** Klook content wired |
| `/destinations/london-guide` | 26 tours, 1 attraction | **Zero** Klook content wired |
| `/destinations/nepal-guide`, `maldives-guide`, `kashmir-guide` | none | Nothing to add |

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
| **Thailand** | ✅ `thailand` | 207 tours, 12 attractions, 100 hotels | **YES — full chain** |
| **UAE** | ✅ `uae` | 8 attractions, 9 tours (Abu Dhabi) | **YES — partial** |
| Morocco | ✅ `morocco` | none | Visa only |
| China | ✗ | 346 tours, 39 attractions, 100 hotels | Klook only |
| Japan | ✗ | 854 tours, 36 attractions, 100 hotels | Klook only |
| Singapore | ✗ | 15 attractions, 6 hotels | Klook only |
| Malaysia | ✗ | 27 tours, 100 hotels | Klook only |
| Vietnam | ✗ | 67 tours, 9 attractions | Klook only |

**Thailand is the single best-earning destination on this list** — it is the only one where a reader can be monetised twice on the same visit: visa service, then attraction tickets, then hotel. That is why it is work unit E1, not a later tier.

---

## 4. Priority tiers

Ranked by **time-to-first-commission**, not by inventory size. The user asked for China and Japan specifically — they are in Tier 2 and Tier 3, and the reasoning for the order is stated rather than assumed.

### PRIMARY — no new page required. Fix what is already earning.

| # | Destination | Why it is first | Build cost |
|---|---|---|---|
| **E1** | **Thailand** | Only two-sided destination. Page exists, hotel guide exists, 207 tours + 12 attractions + 100 hotels sitting unused | Lowest |
| **E2** | **Singapore** | 15 live attractions and deals running to **31 July 2027** — the longest window of any accessible market. Page exists with **zero** Klook content | Low |
| **E3** | **Malaysia** | 100 curated hotels + 27 tours. Page exists. Second-largest Bangladeshi leisure market | Low |
| **E4** | **UAE / Dubai** | eVisas campaign exists. 8 Abu Dhabi attractions fill the product gap on the Dubai page | Low |
| **E5** | **UK / London** | 26 tours, 1 attraction. Page exists. Small but free | Trivial |

**Deliverable at the end of Primary:** five existing pages carrying real, tracked, dated inventory. No new routes, no new navigation, no new sitemap entries. Every click attributable.

### SECONDARY — one new destination page. Highest inventory-to-effort ratio.

| # | Destination | Why | Build cost |
|---|---|---|---|
| **E6** | **China** | 346 tours, 39 attractions, 100 hotels. Fast-growing Bangladeshi business and student travel. Largest inventory of any market that is not Japan | Medium |

China is the answer to "which new page earns soonest." It has the volume, the hotels, and an audience that is already travelling there.

### TERTIARY — new pages with a longer payback

| # | Destination | Why it waits | Build cost |
|---|---|---|---|
| **E7** | **Japan** | Biggest inventory in the pack (854 tours) and the longest-lived deals (to 2028). But the lowest Bangladeshi visitor volume and the hardest visa. **Start the content in parallel — it needs the most lead time — but launch after China** | High |
| **E8** | **Vietnam** | 67 tours, 9 attractions, deals to Jan 2027. Cheap destination, growing Bangladeshi interest | Medium |
| **E9** | **Indonesia / Bali** | 82 tours. Note: Indonesian eVisa for Bangladeshi passports requires a sponsor/guarantor, which adds friction | Medium |

### QUATERNARY — not now

Taiwan, Hong Kong & Macau, South Korea, Philippines, Europe, Oceania, Americas, India & South Asia. Inventory exists; audience or visa friction does not justify the build. Revisit only with four weeks of Tier 1–2 data.

---

## 5. Work units and gates

Every unit follows the same shape: **data → content → wire → verify → owner approves → ship.**
No unit may skip a gate. The operating manual defines the handoff between roles.

### E0 — The spine (must complete before anything else)

Parse all three workbooks once, offline, into committed typed modules. No runtime xlsx dependency.

| Output | Contents |
|---|---|
| `src/data/klook/offers.ts` | Every live offer: AID, name, country, city, discount label, window, activity URL, `checkedOn` |
| `src/data/klook/hotels.ts` | ~890 curated hotels: ID, name, destination, tag, deal window where present |
| `src/data/klook/destinations.ts` | The 15-destination matrix above, as data, so pages read it rather than hardcode it |
| `scripts/verify-klook-offers.ts` | Fails on: non-numeric AID, non-`klook.com` host, missing window, window already past, duplicate AID with conflicting windows, destination with zero inventory |

**Gate:** `npm run lint` exits 0; `npm run verify:klook` exits 0; no page output changes (nothing is wired yet).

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
| 11.11 / BFCM / Winter & Ski sheets | expired | Never build from these |

**Consequence:** 1 January 2027 requires no code change. Pages that lose all their inventory simply render fewer cards.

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

1. **Tier order** — Primary (E1–E5, existing pages) before Secondary (E6, China) before Tertiary (E7–E9, Japan/Vietnam/Bali). Confirm or reorder.
2. **E0 now** — the data spine touches no page and unblocks everything else.
3. **Japan parallel start** — content drafting may begin before China ships, because it has the longest lead time.
4. **Deployment** — remains separately gated. Nothing ships to Cloudflare without explicit owner approval per change.
