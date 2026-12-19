# URAL Photographic Card Sections — Execution Plan (smallest units)

> **29 November 2026 review note:** The [revised homepage-only plan](2026-11-29-homepage-photo-cards.md) and [owner’s four-photo brief](../specs/2026-11-29-homepage-photo-brief.md) replace this broader proposal for the current review. The earlier image assignments and Phase 5 dependencies below are supporting history, not current work orders.

> **For agentic workers:** REQUIRED SUB-SKILL: `executing-plans`, or `subagent-driven-development` when the owner selects delegation. This is a **plan-only** document. No application edits, image generation, build, merge or deployment until the owner signs off at **U0.3**.

**Goal:** Replace the homepage's button-only “Everything You Need Before You Book” panel with one photographic card section, then carry the same card anatomy onto four editorial index pages — without changing the hero, navigation, palette, URLs, article bodies or affiliate integrations.

**Architecture:** One `EditorialCard` component with `horizontal` and `vertical` variants, one `HomeEditorialCardsSection` wrapper, and one bilingual record file. React and `scripts/prerender.ts` render the same component and records. The homepage section replaces the panel in the same slot, so the page does not grow.

**Tech Stack:** existing React 19, TypeScript, Vite 6, Tailwind CSS 4, `lucide-react`, `ResponsiveImage`, `tsx`/`node:assert`, `happy-dom`. No added dependencies, fonts, icon sets or image CDN.

---

## 1. Final decisions

1. **Four cards, replacing the panel.** Visa and entry rules, application help (eVisas and visa assistance), trip costs, flights. Not five, not six.
2. **The eVisa and visa-assistance card is one card.** One relationship, one destination: `/visa-assistance`. Two cards would duplicate the link and over-promote the partner.
3. **The eVisa card's eyebrow is “Application help”, not “eVisas”.** The homepage already has the eVisas widget; naming the partner twice in two blocks reads like an ad. The description names eVisas once, factually.
4. **The H2 is “Before you book: visa, costs and flights”.** It keeps the keyword intent of the old panel heading. The question moves into the intro.
5. **Global framing.** No card addresses one passport as its only reader, and no card or image is currency-specific. Bangladesh guidance stays available and clearly labelled, not assumed. In practice this means the **English** surfaces carry the global framing and the **Bengali** surfaces keep their Bangladesh framing — the BN locale is not made vaguer to satisfy the EN one.
6. **Three existing images, one new image.** Use `about_mid_desk_20261117`, `visas_hero_20261117` and the genuinely unused `bdt_travel_concierge_voucher_1790486777146`. Commission one new, currency-neutral costs image.
7. **No placeholders in production.** A designed placeholder is a build fallback only. If the costs image is not ready, hold the section rather than ship it half-finished.
8. **No counter, no fabricated statistic, no price.** The reference's counter and “12,000+ businesses” claim are another brand's content.
9. **Vertical pages are refined one at a time.** `/destinations`, `/blog`, `/visa`, `/hotels` — one PR each, editorial pages first, commercial pages last.
10. **PR #168 stays separate.** Do not mix its hero-pill removal, compact strip or airport-suggestion changes into this work.

---

## 2. Final copy deck

**Section**
- Wrapper: `<section aria-labelledby="home-start-here" data-home-editorial-cards>`.
- Eyebrow: `Start here` / `এখান থেকে শুরু করুন`.
- H2 (`id="home-start-here"`): `Before you book: visa, costs and flights` / `বুকিংয়ের আগে: ভিসা, খরচ ও ফ্লাইট`.
- Intro EN: “Not sure where to start? These four checks decide the rest of the trip.”
- Intro BN: “কোথা থেকে শুরু করবেন বুঝতে পারছেন না? এই চারটি ধাপই ঠিক করে দেয় বাকি সফর।”

| # | Eyebrow EN / BN | Title EN / BN | Description EN / BN | CTA EN / BN | Destination |
|---|---|---|---|---|---|
| 1 | Visa & entry rules / ভিসা ও প্রবেশ নিয়ম | Check the visa before you book / টিকিট কেনার আগে ভিসা যাচাই করুন | Country-by-country checklists with the official source and the date each rule was last checked. Bangladesh-specific guidance stays clearly labelled. / দেশভিত্তিক চেকলিস্ট—প্রতিটি নিয়মের সরকারি সূত্র ও সর্বশেষ যাচাইয়ের তারিখসহ। বাংলাদেশ-সংক্রান্ত নির্দেশনা আলাদাভাবে চিহ্নিত। | Open visa guides / ভিসা গাইড দেখুন | `/visa` · `/bn/visa` |
| 2 | Application help / আবেদন সহায়তা | Get help with the application / আবেদনের কাগজপত্রে সহায়তা নিন | eVisas is a private, paid service that reviews and submits visa applications. See what it does, what it costs on top of the government fee, and where URAL's role ends. / eVisas একটি বেসরকারি, পেইড সেবা—আবেদন যাচাই করে জমা দেয়। এটি কী করে, সরকারি ফির বাইরে কী খরচ হয় এবং URAL-এর দায়িত্ব কোথায় শেষ, তা দেখে নিন। | How visa assistance works / ভিসা সহায়তা বুঝে নিন | `/visa-assistance` · `/bn/visa-assistance` |
| 3 | Trip budget / ভ্রমণ বাজেট | Know the cost before you commit / খরচ জেনে তারপর বুক করুন | Dated cost guides and a worksheet that keep flights, hotels, food and transport as separate lines. / ফ্লাইট, হোটেল, খাবার ও যাতায়াত আলাদা লাইনে রেখে হিসাব করার তারিখযুক্ত খরচের গাইড ও ওয়ার্কশিট। | See trip costs / খরচের গাইড দেখুন | `/costs` · `/bn/costs` |
| 4 | Flights / ফ্লাইট | Compare flights from your city / আপনার শহর থেকে ফ্লাইট তুলনা করুন | Search any route from your city, then check the airline's own fare, baggage and change rules before paying. / আপনার শহর থেকে যেকোনো রুট খুঁজুন, তারপর পেমেন্টের আগে এয়ারলাইনের নিজস্ব ভাড়া, ব্যাগেজ ও পরিবর্তনের নিয়ম দেখুন। | Search flights / ফ্লাইট খুঁজুন | `/flights` · `/bn/flights` |

**Keyword intent (hypotheses, not claims):** `visa checklist`, `evisa application`, `visa assistance`, `trip cost`, `travel budget`, `trip cost breakdown`, `international flights`, `flights from Dhaka`. Use each once, naturally. No exact-match repetition in headings and CTAs.

---

## 3. Final image assignment

| # | Card | Asset | Status | Notes |
|---|---|---|---|---|
| 1 | Visa & entry rules | `about_mid_desk_20261117` | Existing, used on `/about`, **not on the homepage** | Ticked checklist, pen, notebook, tea. No passport, no branding, no readable data. 1200×896. |
| 2 | Application help | `visas_hero_20261117` | Existing, already the `/visa-assistance` hero, **not on the homepage** | Hands opening an envelope of documents. Card and destination page match. 1200×675. |
| 3 | Trip budget | **New image** | New | Calculator, notebook and neutral coins/notes. **No specific currency, no bank branding, no exchange-rate implication.** 1200×670 or 1200×896. |
| 4 | Flights | `bdt_travel_concierge_voucher_1790486777146` | **Genuinely unused**, no provenance row | Boarding passes, travel wallet, tea. Confirm source before use. 1200×670. |

**Do not use** `passport_card_travel_desk_1790430035290`: it shows a UK passport and a readable card number, the wrong signal for a global, Bangladesh-first site.

**Alt text**
- Card 1 EN: “A ticked travel checklist, pen, notebook and cup of tea on a desk.” BN: natural description of the same scene.
- Card 2 EN: “Hands opening an envelope of visa application documents on a desk.” BN: natural description of the same scene.
- Card 3 EN: “A calculator, notebook and coins on a desk beside a travel budget worksheet.” BN: natural description of the same scene.
- Card 4 EN: “A travel wallet holding boarding passes and tickets beside a cup of tea.” BN: natural description of the same scene.

**Image rules:** `ResponsiveImage` only; AVIF/WebP at 640/960/1200; lazy; fixed dimensions; no baked-in text; no readable personal data; no government crest; no dominant airline logo.

---

## 4. Global costs correction

The card copy is global, but the **English** `/costs` hub still says “Plan a BDT budget for journeys from Bangladesh…”. A global card must not land on a Bangladesh-only intro.

**Measured footprint, not assumed.** A grep of the branch found BDT/Bangladesh strings in three different categories. Only the first is in scope:

| Category | Example | Action |
|---|---|---|
| **EN `/costs` framing** | Hub intro; collection schema label; EN internal-link text | **Neutralize.** This is what the global card lands on. |
| **BN `/costs` framing** | `বাংলাদেশ থেকে … টাকায় বাজেট` titles, `বাংলাদেশ থেকে …` intro | **Keep.** The Bengali locale is read by the Bangladesh audience; owner direction is that Bangladeshi readers keep every advantage. |
| **Genuinely Bangladesh-specific content** | Umrah/Hajj guide, currency converter, card endorsement, `Help when planning from Bangladesh:` links on `/costs` | **Keep.** Clearly labelled, which is exactly the intended pattern. |

If the owner defers Phase 2b, the card still works, but it must not claim global currency support, and the gap is recorded in the release notes. The card copy above already avoids a currency promise.

---

## 5. Work breakdown — one unit, one commit

**Unit size rule:** each unit changes one concern, runs one verification command, and is reviewable in under 15 minutes. Do not batch units into one commit. Do not start a unit until its dependency is green.

### Phase 0 — Preconditions

**U0.1 — Branch and baseline**
- Files: none.
- Change: fetch `origin`; branch from `origin/main` (includes PR #168) in an isolated worktree. Do not work on `main`.
- Verify: `git status` clean; `git log -1 --oneline` shows the expected base.
- Depends: none.

**U0.2 — Re-confirm the image audit**
- Files: this plan (evidence block below).
- Change: re-run the unreferenced-image check against the branch; confirm `bdt_travel_concierge_voucher_1790486777146` is still unreferenced and still 1200×670.
- Verify: the audit evidence is recorded in the plan and the PR description.
- Depends: U0.1.

**U0.2 evidence (measured on `feat/home-editorial-cards`, base `b38f6bd`)**

- 86 bases registered in `RESPONSIVE_IMAGE_HEIGHTS`; 84 referenced outside `src/utils/imageAssets.ts`.
- **Unreferenced: two, not three** — `about_hero_concourse_20261117` and `bdt_travel_concierge_voucher_1790486777146`. One of the three previously logged was consumed by PRs #167/#168, so any earlier count must not be quoted.
- `bdt_travel_concierge_voucher_1790486777146`: all six derivatives exist (640/960/1200 × AVIF/WebP). 1200 AVIF 52 KB, 1200 WebP 74 KB, 640 AVIF 17 KB, 640 WebP 32 KB. Already inside the weight budget, so U2.5-style re-optimisation is not needed for it.
- Registered heights: `about_mid_desk_20261117` 896, `visas_hero_20261117` **675**, `bdt_travel_concierge_voucher_1790486777146` 670. Cards 1 and 4 are therefore *not* the same aspect ratio; the card wrapper must use a fixed aspect ratio, not a fixed height.
- Homepage (`src/App.tsx`) uses 12 bases, none of them ours: `bangkok_destination_1781544149435`, `blog_editorial_hero_banner_1790429994056`, `clouds_boat_hero_1781438671378`, `coxs_bazar_sunrise_1781620718331`, `destination_kashmir_hero_20261119`, `destination_london_hero_20261101`, `dubai_destination_1781544180311`, `kl_destination_1781544164707`, `maldives_destination_1790387286896`, `nepal_destination_1781544132297`, `singapore_destination_1790387270177`, `umrah_makkah_haram_guide_1790430007679`.
- Placement of the two "existing" assets: `about_mid_desk_20261117` → `src/routes/AboutRouteView.tsx` / `src/utils/aboutPage.ts`; `visas_hero_20261117` → `src/components/VisaAssistancePage.tsx` / `src/utils/visaAssistancePage.ts`.
- `bdt_travel_concierge_voucher_1790486777146` has **no row** in `docs/image-sources.md` and its provenance is still unconfirmed. U2.4 gates it.

**U0.3 — Owner sign-off (blocking)**
- Files: this plan.
- Change: owner approves the four-card set, the copy deck, the image assignment, the H2 and the Phase 2b costs correction — including the decision that Phase 2b changes **English** `/costs` framing only and leaves Bengali as the Bangladesh-locale version.
- Verify: written approval recorded in the plan or PR.
- Depends: U0.1, U0.2.

**U0.4 — Baseline evidence**
- Files: none.
- Change: capture 390/768/1280 screenshots EN/BN, reduced motion, and baseline homepage LCP/CLS on a throttled mobile profile. Record the panel's rendered height.
- Verify: screenshots and numbers attached to the PR.
- Depends: U0.1.

### Phase 1 — Shared component

**U1.1 — Red test for the card contract**
- Files: `scripts/test-editorial-card.tsx` (new).
- Change: assert one `<a>` per card, no nested `<a>`/`<button>`, eyebrow/title/description/CTA text, image branch with `ResponsiveImage`, placeholder branch with `role="img"`, EN/BN strings unchanged, BN eyebrow without `uppercase`, no `transition-all`/`100vw`.
- Verify: `npx tsx scripts/test-editorial-card.tsx` fails because the component does not exist.
- Depends: U0.3.

**U1.2 — Card types and text-only shell**
- Files: `src/components/EditorialCard.tsx` (new).
- Change: export `EditorialCardRecord`, `EditorialCardProps`, `PlaceholderIcon`; render the single anchor, eyebrow, title (`<h3>`), description and CTA span. No image yet.
- Verify: `npx tsx scripts/test-editorial-card.tsx` passes the text assertions; image/placeholder assertions still fail.
- Depends: U1.1.

**U1.3 — Image branch**
- Files: `src/components/EditorialCard.tsx`.
- Change: when `image` exists, render `ResponsiveImage` with AVIF/WebP, `loading="lazy"`, `decoding="async"`, `sizes` by variant, and a fixed-aspect wrapper. Horizontal desktop fills card height; mobile 16:9.
- Verify: image assertions pass; no layout-thrash classes.
- Depends: U1.2.

**U1.4 — Placeholder branch**
- Files: `src/components/EditorialCard.tsx`.
- Change: when `image` is absent, render a designed 16:9 panel with `role="img"`, bilingual `aria-label`, navy/soft-slate surface, gold rule and the mapped lucide icon (`IdCard`, `FileCheck`, `Wallet`, `PlaneTakeoff`, `Calculator`). Mark `data-editorial-card-placeholder`.
- Verify: placeholder assertions pass; no `<img>` with an empty `src`.
- Depends: U1.3.

**U1.5 — Bengali eyebrow, focus and motion**
- Files: `src/components/EditorialCard.tsx`.
- Change: BN eyebrow drops `uppercase` and wide tracking; add `focus-visible` ring, 44px minimum target, `motion-reduce:transform-none` on lift and arrow.
- Verify: BN eyebrow assertion passes; keyboard focus visible in a manual check.
- Depends: U1.4.

**U1.6 — Wire the test command**
- Files: `package.json`, `.github/workflows/ci.yml`.
- Change: add `test:editorial-card`; add the CI step beside the other `test:*` steps.
- Verify: `npm run test:editorial-card` passes locally; CI step is syntactically valid.
- Depends: U1.5.

### Phase 2 — Records and assets

**U2.1 — English records**
- Files: `src/data/homeEditorialCards.ts` (new).
- Change: add the four EN records exactly as the copy deck, with `href`, `ctaLabel`, `image` and `placeholderIcon`.
- Verify: TypeScript accepts the records; a unit assertion reads four EN cards.
- Depends: U0.3.

**U2.2 — Bengali records and selector**
- Files: `src/data/homeEditorialCards.ts`.
- Change: add the four BN records; export `getHomeEditorialCards(lang)`; keep the same order and destinations.
- Verify: a unit assertion reads four BN cards and the same four `href`s with `/bn` where applicable.
- Depends: U2.1.

**U2.3 — Image alt entries**
- Files: `src/data/homeEditorialCards.ts`.
- Change: add the EN/BN alt text for the three existing images; card 3 points at the new image path once U2.5 is done.
- Verify: every record with `image` has a non-empty `alt`; no alt duplicates the CTA.
- Depends: U2.2.

**U2.4 — Provenance row for the unused image**
- Files: `docs/image-sources.md`.
- Change: add `bdt_travel_concierge_voucher_1790486777146` with its source, licence and placement. If the source cannot be confirmed, do not use the image; switch card 4 to the fallback in U2.7.
- Verify: the row exists; the licence field is not blank.
- Depends: U0.2.

**U2.5 — Costs image asset**
- Files: `src/assets/optimized-social/` (master), `public/assets/images/` (derivatives).
- Change: add the new neutral costs image master; run `bash scripts/optimize-images-production.sh`; produce 640/960/1200 AVIF and WebP.
- Verify: six derivatives exist; 1200w under 150 KB, 640w under 30 KB; no text or currency symbol baked in.
- Depends: U0.3.

**U2.6 — Register the costs image**
- Files: `src/utils/imageAssets.ts`, `docs/image-sources.md`.
- Change: add the base name and its 1200w height to `RESPONSIVE_IMAGE_HEIGHTS`; add the provenance row.
- Verify: `getResponsiveImageDimensions` resolves the base; `verify:build` image scan passes.
- Depends: U2.5.

**U2.7 — Costs fallback (only if U2.5 is not ready)**
- Files: `src/data/homeEditorialCards.ts`.
- Change: omit `image` for card 3 and set `placeholderIcon: "calculator"`. Do not add a fake path.
- Verify: placeholder renders in React and static HTML; no broken image.
- Depends: U0.3. **Mutually exclusive with U2.5/U2.6.**

### Phase 2b — Costs hub global copy (English only)

Scope note: the Bengali `/costs` pages keep their “বাংলাদেশ থেকে … টাকায় বাজেট” framing. That is the BN locale speaking to its own reader, not a global claim leaking into an English page. Only English strings change here.

**U2b.1 — English costs intro**
- Files: `src/components/CostPlanningGuide.tsx`.
- Change: replace “Plan a BDT budget for journeys from Bangladesh to Nepal, Thailand, Malaysia, Dubai, Singapore or the Maldives around your own dates and travellers. Each guide explains which quotes to gather, their units and what to compare.” with “Plan a trip budget for Nepal, Thailand, Malaysia, Dubai, Singapore or the Maldives around your own dates and travellers. Each guide explains which quotes to gather, their units and what to compare.”
- Leave the `Help when planning from Bangladesh:` links immediately below it untouched — labelled Bangladesh guidance is the intended pattern.
- Verify: no “BDT” or “from Bangladesh” in that one paragraph; the labelled links still render.
- Depends: U0.3.

**U2b.2 — English costs metadata**
- Files: `src/utils/coreSeoCopy.ts`.
- Change, English block only: `/costs/thailand-costs` description “Plan a Thailand trip in BDT.” → “Plan a Thailand trip around your own quotes.”
- Do not edit any other English `/costs/*` description in this PR.
- Verify: the English `/costs/thailand-costs` description contains no “BDT”.
- Depends: U2b.1.

**U2b.3 — English collection and link labels**
- Files: `scripts/prerender.ts`.
- Change: `${c.country} 5-Day Trip Cost Breakdown in BDT` → `${c.country} 5-Day Trip Cost Breakdown` (collection schema); `${country} trip cost breakdown in BDT` → `${country} trip cost breakdown` (auto-link text); `Plan an international trip budget in BDT` → `Plan an international trip budget`; `Trip cost matrices in BDT by country` → `Trip cost matrices by country`.
- Verify: the generated English `/costs` JSON-LD and internal-link text contain no “in BDT”.
- Depends: U2b.2.

**U2b.4 — Costs verification**
- Files: none.
- Change: run the existing costs tests and inspect `/costs` in both locales.
- Verify: `npm run test:trip-estimator`, `npm run test:rates`, `npm run build`, `npm run verify:build`; estimator currency behaviour unchanged; BN `/costs` still reads as the Bangladesh-locale version.
- Depends: U2b.3.

### Phase 3 — Homepage integration

**U3.1 — Section wrapper**
- Files: `src/components/HomeEditorialCardsSection.tsx` (new).
- Change: render the eyebrow, H2, intro and four `EditorialCard`s from `getHomeEditorialCards(lang)`. Accept optional `onNavigate`. Use `data-home-editorial-cards`.
- Verify: renders four cards in EN and BN; one H2 and four H3s.
- Depends: U1.6, U2.2.

**U3.2 — Replace the panel in `App.tsx`**
- Files: `src/App.tsx`.
- Change: replace the `SECTION 3: “PLAN YOUR TRIP” PATHWAY` block with `<HomeEditorialCardsSection lang={...} onNavigate={handleNavigationAnchorClick} />`. Remove only the panel's dead markup. Keep hotel search, featured guides and route logic.
- Verify: the old heading is gone; `/flights`, `/hotels` and `/blog` remain reachable elsewhere; no unused import.
- Depends: U3.1.

**U3.3 — English homepage marker**
- Files: `index.html`.
- Change: add `<!-- HOME_EDITORIAL_CARDS -->` to the crawlable homepage directory, beside the existing `<!-- HOME_EVISAS -->` marker.
- Verify: the marker exists exactly once.
- Depends: U3.1.

**U3.4 — English prerender injection**
- Files: `scripts/prerender.ts`.
- Change: add `injectHomeEditorialCards(html, "en")` that throws when the marker is missing and replaces it with `renderToStaticMarkup(<HomeEditorialCardsSection lang="en" />)`. Call it in the English homepage branch.
- Verify: `dist/index.html` contains the section and four anchors before hydration.
- Depends: U3.3.

**U3.5 — Bengali prerender body**
- Files: `scripts/prerender.ts`.
- Change: in the Bengali homepage body branch, render the same section with `lang="bn"` before the Bengali link lists. Do not hand-write card markup.
- Verify: `dist/bn/index.html` contains the BN heading, four BN CTAs and the four localized anchors.
- Depends: U3.4.

**U3.6 — `verify:build` assertions**
- Files: `scripts/verify-build.ts`.
- Change: extract the `data-home-editorial-cards` section from both saved homepages and assert: four anchors, the four expected `href`s, the localized H2 and CTA labels, no third-party href, no `transition-all`, no old panel heading, and lazy `srcset` for every present image.
- Verify: `npm run verify:build` fails when the section is removed or a card is dropped (negative control), then passes.
- Depends: U3.5.

**U3.7 — Homepage test and CI**
- Files: `scripts/test-home-editorial-section.tsx` (new), `package.json`, `.github/workflows/ci.yml`.
- Change: render the real `App` in EN/BN with happy-dom; assert the section, four cards and no old panel. With `--built`, read `dist/index.html` and `dist/bn/index.html` and assert the same. Wire `test:home-editorial-section`.
- Verify: `npm run test:home-editorial-section -- --built` passes.
- Depends: U3.6.

### Phase 4 — Verification

**U4.1 — Type and lint gate**
- Files: none.
- Change: run the full lint.
- Verify: `npm run lint` exits 0.
- Depends: U3.7.

**U4.2 — Production build**
- Files: none.
- Change: run the production build.
- Verify: `npm run build` exits 0; `dist/index.html` and `dist/bn/index.html` exist.
- Depends: U4.1.

**U4.3 — Build assertions**
- Files: none.
- Change: run the post-build assertions.
- Verify: `npm run verify:build` exits 0.
- Depends: U4.2.

**U4.4 — Visual and CWV check**
- Files: none.
- Change: screenshots at 390/768/1280, EN/BN, default and reduced motion; check no clipped Bengali, no horizontal scroll, no CLS, focus order, contrast and 44px targets. Compare LCP/CLS with the U0.4 baseline.
- Verify: evidence attached; no regression beyond the agreed tolerance.
- Depends: U4.3.

**U4.5 — Owner review**
- Files: none.
- Change: owner reviews the preview and diff.
- Verify: written findings; no self-approval.
- Depends: U4.4.

### Phase 5 — Vertical pages (one PR each)

**U5.1 — `/destinations` swap**
- Files: `src/routes/DestinationsRouteView.tsx`.
- Change: replace the card markup with `EditorialCard variant="vertical"`; keep data, `ResponsiveImage` sizes and priority hints.
- Verify: four-column desktop grid intact; one anchor per card.
- Depends: U1.6, U4.5.

**U5.2 — `/destinations` verify**
- Files: none.
- Change: build and inspect EN/BN.
- Verify: `npm run build`, `npm run verify:build`; screenshot 390/1280.
- Depends: U5.1.

**U5.3 — `/blog` swap**
- Files: `src/routes/BlogIndexRouteView.tsx`.
- Change: standardize the card anatomy; keep filters, search and category tabs; remove nested buttons.
- Verify: filters still work; one anchor per card.
- Depends: U5.2.

**U5.4 — `/blog` verify**
- Files: none.
- Change: build and inspect EN/BN.
- Verify: `npm run build`, `npm run verify:build`; screenshot 390/1280.
- Depends: U5.3.

**U5.5 — `/visa` swap**
- Files: `src/components/VisaDirectoryCards.tsx`.
- Change: standardize surface, eyebrow and arrow; keep the existing image map and `sizes`.
- Verify: every visa card still links to its guide; one anchor per card.
- Depends: U5.4.

**U5.6 — `/visa` verify**
- Files: none.
- Change: build and inspect EN/BN.
- Verify: `npm run build`, `npm run verify:build`; screenshot 390/1280.
- Depends: U5.5.

**U5.7 — `/hotels` swap**
- Files: `src/components/HotelDirectoryCards.tsx`.
- Change: standardize; keep partner disclosure, outbound attributes and affiliate behaviour exactly as they are.
- Verify: outbound links still carry `noopener noreferrer sponsored`; one anchor per card.
- Depends: U5.6.

**U5.8 — `/hotels` verify**
- Files: none.
- Change: build and inspect EN/BN.
- Verify: `npm run build`, `npm run verify:build`; screenshot 390/1280.
- Depends: U5.7.

### Phase 6 — Release

**U6.1 — Record the card rules**
- Files: `DESIGN.md`.
- Change: add the card anatomy, variants, image rules and placeholder rule under Components.
- Verify: the entry names the component and the token roles; no new token.
- Depends: U4.5.

**U6.2 — Merge approval**
- Files: none.
- Change: owner approves the PR(s).
- Verify: written approval; no push/merge before it.
- Depends: U6.1, U5.8.

**U6.3 — Deploy and post-check**
- Files: none.
- Change: deploy with separate explicit approval; check the live homepage and one index page in both locales.
- Verify: live section present in HTML; four anchors resolve; no console errors; CWV spot check.
- Depends: U6.2.

---

## 6. Dependency graph

```
U0.1 → U0.2 → U0.3 → U0.4
                 ├→ U1.1 → U1.2 → U1.3 → U1.4 → U1.5 → U1.6
                 ├→ U2.1 → U2.2 → U2.3
                 ├→ U2.4
                 ├→ U2.5 → U2.6
                 └→ U2b.1 → U2b.2 → U2b.3 → U2b.4

U1.6 + U2.2 → U3.1 → U3.2
U3.1 → U3.3 → U3.4 → U3.5 → U3.6 → U3.7
U3.7 → U4.1 → U4.2 → U4.3 → U4.4 → U4.5

U1.6 + U4.5 → U5.1 → U5.2 → U5.3 → U5.4 → U5.5 → U5.6 → U5.7 → U5.8
U4.5 + U5.8 → U6.1 → U6.2 → U6.3
```

**Parallel work:** after U0.3, Phase 1, Phase 2 and Phase 2b can run in parallel. Phase 3 needs Phase 1 and U2.2. Phase 5 needs Phase 4 sign-off. Do not run two Phase 5 pages in one branch.

---

## 7. PR slicing

- **PR A — homepage:** U0.1–U0.4, Phase 1, Phase 2, Phase 2b, Phase 3, Phase 4. One reviewable homepage slice.
- **PR B — `/destinations`:** U5.1–U5.2.
- **PR C — `/blog`:** U5.3–U5.4.
- **PR D — `/visa`:** U5.5–U5.6.
- **PR E — `/hotels`:** U5.7–U5.8.
- **PR F — docs/release:** U6.1–U6.3, only after the owner approves.

Do not combine PR A with PR #168. Do not combine two Phase 5 pages.

---

## 8. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Homepage bloat | Replace the panel; four cards in a 2×2 grid, not a directory. |
| eVisa over-promotion | One card links to `/visa-assistance`; the widget stays the only direct apply surface. |
| Global costs card lands on a BDT hub | Phase 2b neutralizes the **English** hub framing only; the Bengali hub legitimately keeps its Bangladesh framing. If deferred, the card makes no currency claim. |
| Unused image has no provenance | U2.4 confirms the source; otherwise card 4 uses the fallback and the image is not shipped. |
| Costs image not ready | U2.7 placeholder; hold the section rather than ship a broken or empty card. |
| Bengali wrapping/clipping | No uppercase/tracking on BN; test the longest strings at 390px. |
| Image weight on mobile | 640w is selected on small screens; lazy loading; AVIF first; fixed dimensions. |
| Whole-card anchor accessibility | One native anchor; no nested button; visible focus; 44px target. |
| Static/hydrated drift | Same component and records in `App.tsx` and `prerender.ts`; assert both homepages. |
| Design drift | URAL tokens and type only; no Perk palette/type/radius/shadow. |
| SEO cannibalisation | Cards link to existing hubs; no new pages; one intent per card. |

---

## 9. Definition of done

- One homepage section, rendered identically in React and saved HTML, EN and BN.
- Four horizontal photographic cards with the approved copy, linking to `/visa`, `/visa-assistance`, `/costs` and `/flights`.
- The old “Everything You Need Before You Book” panel is gone, with no action lost.
- The costs card is global; the **English** `/costs` hub and its guide metadata no longer say "from Bangladesh" or "in BDT" (or the gap is explicitly recorded). The Bengali hub keeps its Bangladesh framing by design.
- Four editorial index pages use the vertical variant, one PR each.
- No brand, typography, hero, navigation, URL or affiliate change.
- `lint`, `build` and `verify:build` pass; screenshots and owner review recorded.
