# Klook Partner Asset Plan — placement, offers, content and revenue

> **SUPERSEDED on 2 December 2026 by [`STAGE-2-EXPANSION-PLAN.md`](STAGE-2-EXPANSION-PLAN.md).**
> Kept for the record only. This plan was built on the 14 promo codes, which expire 31 December
> 2026 and are still unconfirmed for affiliate republication. The replacement plan is built on
> destination inventory that lives longer. Read the newer document; do not work from this one.

**Lifecycle: HISTORICAL (superseded). Prepared 2 December 2026.**
**No site change was made under this plan.**

**Source folder:** `public/KLOOK/` (3 files, ~2.7 MB, currently **untracked** in git).

> **Resolution, 2 December 2026:** that path was wrong and unsafe. The files were **tracked**, and
> `public/` is served, so all three were publicly downloadable. They have been removed from the repo
> and from disk and now live only in the gitignored `data/partners/klook/`. See the incident record
> in [`KLOOK-PARTNER-ASSETS.md`](KLOOK-PARTNER-ASSETS.md). Do not restore anything to `public/`.

---

## 0. The finding that comes before everything else

`public/` is Vite's static root. Every file placed there is copied into `dist/` and served at
`https://uraltravel.co.uk/<path>`. Confirmed: `vite.config.ts` sets no `publicDir`, so the Vite
default applies.

The folder is currently **untracked** (`git status` → `?? public/KLOOK/`), so nothing is live
today. If it is committed as-is, all three files become publicly downloadable.

Two of those files are fine to publish. **One is not.**

`[EXT] 2026 New Year Product List.xlsx` is a **KKday** product list — a different affiliate
network from Klook — and it carries two **hidden** worksheets, `Q4 2025` and `Q4 2024`, holding
per-product **GMV, profit, net order count, average order price and margin** for another
partner's account:

| Hidden sheet | GMV | Profit | Orders | Margin |
|---|---:|---:|---:|---:|
| Q4 2025 | 3,658,820 | 325,008 | 47,367 | 8.88 % |
| Q4 2024 | 9,729,186 | 777,016 | 145,167 | 7.99 % |

That is a third party's commercial performance data. It is not ours to redistribute, and it
must not reach a public URL, a git history, or a published article. **This is the single most
urgent item in this plan and it costs nothing to fix.**

---

## 1. What the three files actually are

They are not one dataset. They are three different things with three different licences.

| File | What it is | Rows | Public-safe? |
|---|---|---:|---|
| `[Ext] Klook Year-End Sales Deals 2026.xlsx` | Klook's affiliate marketing pack: 12 sheets covering promo codes, campaign creatives, flash deals, attractions, tours, hotels, transport, transfers, convenience | 2,551 tours + 188 attractions + 61 hotels + 13 codes | **Yes** — partner material issued for affiliate use |
| `Klook_Hotel_Picks_Nov 3 .xlsx` | "Top 100 Klook hotels by destination", tagged 🔥 Hot selling / 📈 High growth / 🛍️ Great prices | 774 hotels across 9 destinations | **Yes** — explicitly addressed to "Hello Affiliate Partners!" |
| `[EXT] 2026 New Year Product List.xlsx` | **KKday** product catalogue + hidden sales performance | ~1,000 products + 2 sales sheets | **No** — contains another partner's financials |

### 1a. The Year-End pack, sheet by sheet

| Sheet | Content | Rows with product URLs |
|---|---|---:|
| Overview | What runs in which window | — |
| 🤑 Year-End Promo Codes | **13 codes, 46 code→activity pairs** | 46 |
| 🎨 Campaign Creatives | Google Drive link to `.ai` design files | — |
| 🛒 11.11 Deals | Expired (9–11 Nov 2026) | 704 |
| 🖤 BFCM | Expired (26–30 Nov 2026) | 624 |
| 🎿 Winter & Ski | Seasonal, mostly expired 11 Nov 2026 | 361 |
| 🎢 Attractions | Ongoing attraction deals | 188 |
| 🧭 Tours & Activities | Ongoing day tours | 2,551 |
| 🏨 Hotels | Ongoing hotel deals | 61 |
| 🚆 Transport | Rail, metro, ferry | 9 |
| 🚗 Car & Transfers | Car charter (no URL column) | 1 |
| 🧳 Travel Convenience | Lounges, luggage | 11 |

**Four of the twelve sheets are already expired.** The 11.11 and BFCM windows closed before
today. Winter & Ski is largely a Nov 11 cut-off. That is roughly 1,700 of the 3,200 product rows
gone on arrival — which is why the plan below is built on the two things that are *not* expired:
the promo codes and the ongoing attraction/hotel deals.

---

## 2. Placement: where the folder belongs

**Recommendation: move `public/KLOOK/` out of `public/` entirely.**

| Option | Verdict |
|---|---|
| Keep in `public/KLOOK/` | **No.** Publishes 2.7 MB of partner spreadsheets at a guessable URL, including confidential data. Also unreachable by type-checking or build verification, and Vite copies it verbatim with no processing. |
| `docs/partners/klook/` | Partly. Docs are prose; committing 2.7 MB of binary spreadsheets there makes the docs tree unreadable and the repo heavy. |
| **`data/partners/klook/` (new, gitignored)** | **Yes.** Raw partner exports, kept for provenance and re-derivation, never served. Add to `.gitignore` the way `.video/work/` already is. |
| Outside the repo (like `image-masters-backup`) | For the KKday file specifically. It should not be in git at all. |

The repo already has this pattern: AGENTS.md §6 keeps full-resolution image masters outside the
repo and ships only optimised derivatives. Partner spreadsheets are the same shape of problem.

**The committed record goes in `docs/04-monetization/KLOOK-PARTNER-ASSETS.md`** — what each file
is, when it arrived, what it may and may not be used for, and the Drive creative link. The binary
files stay out of git.

---

## 3. Earning reality check — the hidden sheets are the most useful thing here

The KKday sales sheets are confidential, but they answer a question no content plan can guess:
**what actually sells.** Directional reading only — different network, different audience,
and the file's currency is not stated, so the *ranking and margins* transfer, not the absolute
figures.

**Volume is in attraction tickets, not day tours.** Q4 2025 top products by GMV:

| Product | GMV | Margin |
|---|---:|---:|
| Universal Studios Japan VIP Experience | 906,564 | 4.96 % |
| Universal Studios Japan — Admission | 146,994 | 10.52 % |
| Tokyo Disneyland & DisneySea Park Tickets | 88,145 | 1.44 % |
| USJ Express Pass | 88,097 | 0.49 % |
| USJ Admission + Express Pass bundle | 72,382 | 3.20 % |

Two consequences that shape the whole plan:

1. **The 2,551-row Tours & Activities sheet is the wrong place to start.** It is day tours —
   low basket value, low repeat, heavily Japan-weighted. The 46 promo-code rows are all
   **attraction tickets**, which is where the money demonstrably is.
2. **Margin per order is thin (0.5 %–10 %).** Revenue comes from *converting clicks*, not from
   publishing volume. Every asset below exists to send a qualified click, and each one carries
   its own `sub_id` so we can tell which surface earns.

**The one structural gap this fixes:** the Year-End pack has no Dubai hotels and almost no UAE
tours — but `YEARENDMEATT5` covers four **Abu Dhabi** attractions (Warner Bros. World, Yas
Island, Ferrari World, SeaWorld), which is the standard Dubai day trip. That is a real opening
for `/destinations/dubai-guide`, which currently has no product-level Klook link.

---

## 4. Dates and offers — handled as their own layer

The owner asked for these to be thought about separately. They must be, because **four
independent clocks** are running and three of them stop on the same day.

| Clock | Window | Today (2 Dec 2026) |
|---|---|---|
| `KLOOK_PROMO` commission boost (12 % tours / 8 % hotels) | ends 2026-12-31 | **29 days left** |
| 12 of 13 promo codes | 2026-11-09 → 2026-12-31 | **29 days left** |
| Ongoing attraction/tour/hotel deal rows | mostly 2026-12-31 | **29 days left** |
| `TNA2026JPKRWINTER15OFF` — 15 % off, Japan + South Korea | 2026-10-12 → **2027-02-28** | 88 days |

So: **a "Year-End Sale" page would be dead in 29 days.** Do not build one. Build an
**offer registry** instead, where the date is data and the UI renders nothing once it passes.

This is not new machinery. The repo already does exactly this in
`src/components/AffiliatePartners.tsx`:

- `AFFILIATE_OFFER_REGISTRY` — `status`, `offerType`, `promoCode`, `expiresAt`, `fallbackPartner`
- `isPromoActive(expiresAt)` — evaluates in Bangladesh time (UTC+06:00)
- `sanitizeExpiredPromoText(text)` — strips expired coupons from blog bodies in **both**
  `src/App.tsx` and `scripts/prerender.ts`
- `KKDAY_PROMO` and `AIRHELP_PROMO` are the working precedents

Klook offers join that registry. No date is ever typed into prose; the copy reads the registry.
That satisfies the repo's Number rule (every published figure carries a date and a source) and
means 1 January 2027 needs no code change — the codes simply stop rendering.

**The 13 codes, for the record:**

| Code | Destination | Discount | Window | Activities |
|---|---|---|---:|---:|
| `YEARENDJPATT5` | Japan | 5 % | 9 Nov – 31 Dec 2026 | 13 |
| `OAP5OFFYEAREND` | Japan | 5 % | 9 Nov – 31 Dec 2026 | 1 |
| `TNA2026JPKRWINTER15OFF` | Japan, South Korea | **15 %** | 12 Oct 2026 – **28 Feb 2027** | destination-wide |
| `YEARENDCNATT5` | Mainland China | 5 % | 9 Nov – 31 Dec 2026 | 5 |
| `YEARENDSGATT5` | Singapore | 5 % | 9 Nov – 31 Dec 2026 | 6 |
| `YEARENDTHATT5` | Thailand | 5 % | 9 Nov – 31 Dec 2026 | 4 |
| `YEARENDMEATT5` | Middle East (Abu Dhabi) | 5 % | 9 Nov – 31 Dec 2026 | 4 |
| `YEARENDHKMOATT5` | HK & Macau | 5 % | 9 Nov – 31 Dec 2026 | 3 |
| `YEARENDANZATT5` | Oceania | 5 % | 9 Nov – 31 Dec 2026 | 3 |
| `EUATT5OFF1022` | Europe | 5 % | 9 Nov – 31 Dec 2026 | 3 |
| `YEARENDTWATT5` | Taiwan | 5 % | 9 Nov – 31 Dec 2026 | 1 |
| `YEARENDMYATT5` | Malaysia | 5 % | 9 Nov – 31 Dec 2026 | 1 |
| `YEARENDIDATT5` | Indonesia | 5 % | 9 Nov – 31 Dec 2026 | 1 |

**Before publishing any code, one question must be answered by the Klook/Travelpayouts
programme terms: are these codes issued for affiliate distribution?** They appear in an
"affiliate partners" pack, which strongly suggests yes — but a code that is meant for
Klook's own channels, republished by us, is a compliance problem and could cost the account.
This is Phase 2's first gate.

---

## 5. Images and banners — the honest answer

The owner asked whether images can be lifted from the links in the files. **No, not directly:**

- The links in the CSV/XLSX are **product page URLs**, not image URLs.
- `klook.com` returns **HTTP 403** to automated requests (verified on activity 70672), so
  metadata and `og:image` cannot be read.
- Klook's product photography is licensed to Klook for its own listings. Hotlinking it into our
  pages would break silently and would be a licence question, not just a technical one.

**What we can legitimately use:**

| Source | Status | Use |
|---|---|---|
| `🎨 Campaign Creatives` → Google Drive folder `1JRf6B56vliXd7AAnuIrZje3BFIgOfqWr` | Official Klook affiliate creative pack. Contains 4 `.ai` files: Prebuzz PR comms (1620×1080), Prebuzz Wishlist KV, Sale eDMs, Brandformance static ads | **Social and paid only**, after export to PNG/WebP. Not for site hero art. |
| Our own photography / `image-masters-backup` | Ours | Site banners, article heroes |
| Klook brand mark, unmodified | Standard affiliate usage | Attribution beside a code |

**Action needed from the owner:** download the Drive folder and hand me the `.ai` files (or
PNG exports). Illustrator source cannot be converted here, and a designer export at
1200×630 / 1080×1080 / 1080×1920 is the fastest path.

**Site banners should be our own design with the code as text**, not Klook's creative dropped
into a page — that keeps URAL's visual identity intact and keeps the banner alive past the
promo window.

---

## 6. eVisas + Travelpayouts — the pairing that earns

The two programmes already exist and already overlap; this plan joins them rather than
inventing a third surface.

`src/data/evisaProgram.ts` holds campaigns for `uae`, `morocco`, `thailand` (plus `pakistan`
and `uk` official-source links only), with an article→campaign map and hub mapping
(`thailand-guide` → `thailand`, `dubai-guide` → `uae`).

**The overlap is the opportunity:**

| Market | eVisas campaign | Klook promo code | Klook hotels | eVisas → Klook path |
|---|---|---|---|---|
| **Thailand** | ✅ `thailand` | ✅ `YEARENDTHATT5` (4 attractions) | ✅ 100 picks | Visa help → attraction tickets → hotel |
| **UAE / Dubai** | ✅ `uae` | ✅ `YEARENDMEATT5` (4 Abu Dhabi) | ✗ none in feed | Visa help → Abu Dhabi day trip |
| **Singapore** | ✗ | ✅ `YEARSENDSGATT5` (6, Mandai) | ✗ none in feed | Tickets + hotel only |
| **Malaysia** | ✗ | ✅ `YEARENDMYATT5` (1, Sunway) | ✅ 100 picks | Tickets + hotel |
| Morocco | ✅ `morocco` | ✗ | ✗ | Visa only — do not force a Klook link |

Thailand and UAE are the two that carry a full visa→activity→hotel chain. **Build those two
first.** Morocco has a visa campaign but no Klook inventory — pairing them would be a false
association and should stay a visa-only article.

---

## 7. The phased plan

Six phases. Each has an explicit gate. Nothing moves to the next phase until the gate passes
and the owner has seen it.

### Phase 0 — Quarantine (30 minutes, no site change)

1. `git mv`-equivalent move: `public/KLOOK/` → `data/partners/klook/`
2. Add `data/partners/` to `.gitignore`
3. Move the KKday file out of the repo entirely (owner's local `URAL\` workspace, beside
   `image-masters-backup`)
4. Write `docs/04-monetization/KLOOK-PARTNER-ASSETS.md`: provenance, received dates, usage
   rights, the confidentiality note on the KKday sheets, the Drive creative link

**Gate:** `git status` shows no `public/KLOOK`; `npm run build` produces byte-identical page
output (no page links to these files, so this is expected and should be verified, not assumed).

**Why first:** it removes the leak risk before any work depends on the data.

### Phase 1 — Verified data layer (no visible change)

- Parse once offline. **Do not add an xlsx runtime dependency** — emit committed TypeScript and
  keep the raw file in `data/partners/` for re-derivation.
- `src/data/klook/promoOffers.ts` — 13 codes, 46 pairs, windows, discount labels, EN/BN
- `src/data/klook/activities.ts` — curated activity rows only (AID, name, city, country,
  deep-link URL), with a `checkedOn` date
- `scripts/verify-klook-offers.ts` — asserts: every AID is numeric, every URL host is
  `klook.com`, every code maps to ≥1 activity, every window has a real end date, no duplicate
  AID with conflicting windows

**Gate:** `npm run lint` and the new `verify:klook` pass.

### Phase 2 — Offer registry + one banner (first visible change, small)

- Register Klook codes in `AFFILIATE_OFFER_REGISTRY` with `offerType: "customer-promo"`,
  `promoCode`, `expiresAt`
- One `<ActivityOfferBanner>` component; returns `null` when `isPromoActive()` is false
- Route all code text through `sanitizeExpiredPromoText`
- Deep links through the existing `buildKlookDeepLink(targetUrl, subId)` — **no new link
  builder**, and `verify:klook:live` already smoke-tests the forwarding

**Gate:** `npm run verify:build`; plus a unit test proving a past-dated code renders nothing and
a paused Klook programme falls back to KKday.

**Blocker:** the affiliate-distribution question in §4 must be answered first.

### Phase 3 — Three articles (EN + BN, published via the schedule)

One per market that has a complete chain:

1. **Thailand** — Bangkok attraction tickets (Mahanakhon SkyWalk, Safari World, Sea Life,
   Muay Thai at Rajadamnern) + `YEARENDTHATT5` + eVisas Thailand
2. **UAE** — Abu Dhabi day trip from Dubai (Warner Bros. World, Yas Island, Ferrari World,
   SeaWorld) + `YEARENDMEATT5` + eVisas UAE. This also fills the Dubai product gap.
3. **Singapore** — Mandai family day (Zoo, Bird Paradise, River Wonders, Oceanarium,
   Adventure Cove) + `YEARSENDSGATT5`

Each must clear the six gates in AGENTS.md §2b: body, ≥3 primary references, ≥4 internal links
(≥2 blog→blog, ≥1 hub/money), one relevant affiliate CTA, Bengali parity, build proof.
Published as `content/blog/<slug>.md` with a `publishDate` — the existing scheduler does the rest.

**Gate:** `npm run verify:build` exits 0; the parity audit is read, not assumed.

### Phase 4 — Banners and images

- Export the Drive `.ai` files (owner action) → PNG/WebP at three sizes
- Masters outside the repo; optimised derivatives in `public/img/partners/klook/`
- Our own banner design for on-site use; Klook creative for social only
- Alt text in both locales

**Gate:** Lighthouse/CLS unchanged; no hotlinked Klook CDN image anywhere.

### Phase 5 — Social (8 posts, drawn from the 3 articles)

The existing programme already sets the cadence: **two Bengali consumer assets per week**,
Tuesday/Friday 20:00 Asia/Dhaka, with Story and WhatsApp adaptations
(`URAL-SOCIAL-CONTENT-ECOSYSTEM.md`, `docs/03-social/`).

- 6 posts: two per article (one code-led, one decision-led)
- 2 posts: "how to use a Klook code from Bangladesh" — this lands in the
  **Card Endorsement & BDT** family, which the audit records as the strongest evidence we have
- Every post carries its own landing URL with a distinct `sub_id`

**Gate:** asset register entries created; no code published after its window without the
sanitizer stripping it.

### Phase 6 — Measure, then decide

- `sub_id` convention: `klook_<surface>_<slug>_<aid>` (e.g. `klook_article_bkk-tickets_16870`)
- Weekly scorecard using `docs/03-social/WEEKLY-SCORECARD.csv`
- **Kill rule:** a placement with zero clicks across two weeks is removed, not defended

**Gate:** four weeks of data before any new market is added. Japan (854 activities, 61 at 50 %
off) is the obvious next build, but it should be earned, not assumed — Japanese visas are the
hardest of any market in this pack for a Bangladeshi passport.

---

## 8. What this deliberately does not do

- **No `/deals` page.** It dies on 31 December and is thin content for search.
- **No published figures from the KKday sheets.** They inform priority only.
- **No hotlinked Klook images.**
- **No new destination hub yet.** Japan is attractive and unearned; it waits for Phase 6 data.
- **No change to `KLOOK_PROMO`'s commission rates or dates** without the owner re-checking them
  against the current Travelpayouts dashboard — they expire 31 December 2026.

---

## 9. Approval needed on four points

1. **Placement** — confirm `data/partners/klook/` (gitignored) + `docs/04-monetization/KLOOK-PARTNER-ASSETS.md` as the record, and the KKday file leaving the repo.
2. **Phase 0 now?** — it is the only step that removes a live risk and changes no page.
3. **Codes** — are the 13 promo codes cleared for affiliate republication? If unknown, I will
   write to the programme contact before Phase 2 and the plan pauses there.
4. **Creatives** — download the Drive folder and hand over the `.ai` files, or confirm I should
   proceed with our own banner designs only.
