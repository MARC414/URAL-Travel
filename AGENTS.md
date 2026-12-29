# URAL Travel Intelligence — Agent & Contributor Guide (`AGENTS.md`)

This document serves as the canonical technical handoff and architectural reference for AI coding assistants (Claude Code, Cursor, GitHub Copilot, Codex, Google AI Studio) and developers working on **URAL Travel Intelligence** (`https://uraltravel.co.uk`).

## 0. Current baseline and task authority

Start with [`00-URAL-STRATEGY-INDEX.md`](00-URAL-STRATEGY-INDEX.md) and
[`00-URAL-CURRENT-AUDIT.md`](00-URAL-CURRENT-AUDIT.md), the owner's designated diagnostic baseline
from 25 October 2026. The current owner task controls scope; the audit's recommendations are not
automatic implementation approval.

**International-expansion cross-tool entry points (22 November 2026):** for plan review, read
[`URAL-INTERNATIONAL-PLAN-REVIEW-INSTRUCTIONS.md`](URAL-INTERNATIONAL-PLAN-REVIEW-INSTRUCTIONS.md).
For an owner-authorised technical implementation session, read
[`URAL-INTERNATIONAL-IMPLEMENTATION-START.md`](URAL-INTERNATIONAL-IMPLEMENTATION-START.md), then its
corrected master/design and companion plan. Follow the current assigned role, not an earlier
review-only prompt. **Owner correction:** the implementing AI also owns scope-approved research,
article/homepage/hub/FAQ writing and Bengali translations; the earlier separate-writer instruction
is withdrawn. Source, publication and deployment gates remain. A documentation commit/push or prior
navigation approval does not authorise UI deployment.

The direction is **international travel intelligence, with Bangladesh as the home market and priority**
(owner decision, 6 November 2026 — see [`PRODUCT.md`](PRODUCT.md) and
[`docs/MASTER-PLAN-2026-11-06.md`](docs/MASTER-PLAN-2026-11-06.md)). Display currency follows the
reader's origin; tools are named by function; no surface addresses a single passport as its only
reader. Bangladeshi readers keep every advantage (BDT default, endorsement/NOC/DAC guidance unchanged).
Umrah remains the initial commercial/content learning cycle and Fard Hajj a separate, linked topic.
Additional languages, a domain change and Europe/rail expansion remain **unapproved**. A new
**Number rule** applies to all code and content: every published money figure carries a date and a
source, or it does not render; fixed exchange-rate constants are not permitted in `src/`. Old cluster
plans, calendars, freeze triggers and UK-pivot instructions in
`docs/history/` are historical, not current work orders. The owner-requested
[`URAL-CONTENT-OPTIMIZATION-GUIDE.md`](URAL-CONTENT-OPTIMIZATION-GUIDE.md) is the current editorial-method
standard. [`URAL-SOCIAL-CONTENT-ECOSYSTEM.md`](URAL-SOCIAL-CONTENT-ECOSYSTEM.md) contains the proposed
existing-content production programme. Guides and draft calendars do not authorize article rewrites,
site repairs or live publication outside the current owner task.

**Landed 24 November 2026 — international foundation F01–F09.** The published Bangladesh EN/BN hub pair, the repaired English-only /uk hub, the unselected international homepage widget, UK-origin GBP mapping in the hosted flight search, one scoped locale policy shared by the saved and mounted heads, and hub links in the nav/footer/search are all in `main` (see [`release summary`](docs/handoff/2026-11-24-international-release-summary.md)). The flight search still prefers BDT for Bangladesh gateways and honours a manual currency choice; budget worksheets and published totals still require dated rates. Additional languages, a domain change and Europe/rail expansion remain unapproved. Deployment of this package needs the owner's separate explicit approval.

---

## 1. Mission & Product Identity

**URAL (উড়াল)** is an editorial **Travel Intelligence Platform** designed primarily for Bangladeshi travelers while serving global visitors worldwide.
- **Core Capabilities:**
  - Global flight search and hotel-partner handoffs using Travelpayouts White Label **Page 24232** at `https://flights.uraltravel.co.uk/`, Aviasales, and Kiwi.com (`marker=675992`, project `trs=589561`). Provider activation evidence is recorded in [the hosted-search reference](docs/04-monetization/FLIGHT-WHITE-LABEL.md).
  - Step-by-step Tourist, Medical, and Umrah Visa Checklists (`Nepal`, `Thailand`, `Malaysia`, `UAE/Dubai`, `Singapore`, `Maldives`, `Schengen`, `Saudi Arabia`).
  - Bilingual Support (`en` English & `bn` Bengali) with dynamic `<html lang>` synchronization.
  - Multi-Currency Display (`BDT`, `USD`, `EUR`, `GBP`, `SAR`, `AED`). Local conversions use ExchangeRate API's dated daily reference rates, with Frankfurter v2 blended rates as a validated free-provider fallback, actual-provider attribution and a bounded, labelled stale cache. Flight-search currency preferences do not fetch local FX rates. These are planning references, not transaction quotes. See the [travel-tool contracts](docs/01-technical-seo-aeo/TRAVEL-TOOLS.md).
  - Static Prerendering (`scripts/prerender.ts`) generating crawlable HTML, OpenGraph metadata, and Schema.org JSON-LD (`FAQPage`, `Article`, `Organization`, `BreadcrumbList`) for English and Bengali routes. URAL is a travel-information and affiliate referral platform; partner products are not sold by URAL and must not be marked up as URAL `Product`/`Offer` listings.

---

## 2. Affiliate Partner Registry & Lifecycle Rules (`src/components/AffiliatePartners.tsx`)

The canonical registry for Travelpayouts partner links and promotional campaigns is
`src/components/AffiliatePartners.tsx`. The current audit records legacy embeds that bypass it;
the rules below are the required convention, not a claim that every existing call site complies.

### Single Source of Truth
- **`AFFILIATE_LINKS`**: Canonical dictionary of partner `.tpo.li` and destination URLs (`aviasales`, `klook`, `klookHotels`, `tiqets`, `airhelp`, `kkday`, `kkdayHotels`, `kiwitaxi`, `welcomePickups`, `airalo`, `qeeq`, `radicalStorage`, `yesim`, `kiwi`, `getTransfer`, `goCity`, `evisas`). **Never hardcode raw `.tpo.li` URLs in UI components**—always import `AFFILIATE_LINKS` and resolve through `resolvePartnerUrl(...)` or `<PartnerLinkButton />`.
- **`AFFILIATE_OFFER_REGISTRY`**: Maps every partner key to its `status` (`"active" | "paused"`), `offerType` (`"evergreen" | "commission-boost" | "customer-promo"`), `fallbackPartner`, and optional `expiresAt` (`YYYY-MM-DD` evaluated in Bangladesh Standard Time `UTC+06:00`).
- **Automatic Fallback Behavior (`resolvePartnerUrl`)**: If a partner program is paused (`status: "paused"`), registry-based callers of `resolvePartnerUrl()` receive the active `fallbackPartner` URL. Hardcoded links bypass that behavior.
- **Dated windows are scheduled, not remembered**: every entry with an `expiresAt` (and the dated `YESIM_PROMO`) must own a row, with a review date, in [the partner offer windows register](docs/04-monetization/PARTNER-OFFER-WINDOWS.md). Human-readable dates are derived from the structured date with `formatOfferDate()` rather than typed twice — the Go City boost sat recorded as "December 31, 2026" for three months after Travelpayouts extended it to 31 March 2027, because the prose and the `expiresAt` were separate strings and nothing failed. `npm run test:affiliate-offer-windows` (in CI before the build) fails on a note/`expiresAt` mismatch or an unscheduled window, and prints a non-failing `WARN` when a review date is within 30 days or past. Expiry still never pauses a link; `resolvePartnerUrl` acts on `status` only.
- **Automatic Promo Expiry (`isPromoActive` & `sanitizeExpiredPromoText`)**:
  - Time-limited customer promos (such as `KKDAY_PROMO` or `AIRHELP_PROMO`) must always be gated by `isPromoActive(PROMO.expiresAt)`.
  - Blog post body text and CTA headlines must pass through `sanitizeExpiredPromoText(text)` in both `src/App.tsx` and `scripts/prerender.ts` so expired coupon codes or sale dates never appear in live or prerendered HTML.
- **Required Link Attributes**: Every outbound affiliate `<a>` element must include `target="_blank" rel="noopener noreferrer sponsored"`.
- **eVisas destination campaigns**: Resolve the owner-supplied links through `evisasDestinationUrl(...)` in `src/data/evisaProgram.ts`; article CTAs use `resolveBlogAffiliateUrl(...)` (scheduled Markdown posts may declare `affiliateCtaCampaign: uae | morocco | thailand` alongside `affiliateCtaProvider: evisas`). Do not derive embed URLs or invent campaign IDs. The owner-supplied `EVISAS_WIDGET` URL is gated on `Marketing & Partner Tools` consent via `src/utils/consent.ts`. [The eVisas reference](docs/04-monetization/EVISAS.md) records the placement map, passport qualifications, Bengali treatment and widget behavior.
- **Centralized GDPR/ePrivacy consent (`src/utils/consent.ts`)**: Single source of truth for consent storage (`cookie-consent`, `cookie-consent-settings`), events (`ural:consent-updated`, `ural:open-cookie-banner`), canonical EN/BN category labels (`CONSENT_CATEGORY_LABELS`), optional `localStorage` (`readOptionalStorage` / `writeOptionalStorage`), withdrawal cookie/script cleanup, and `useConsent(category)`. Direct `localStorage` / `document.cookie` calls and ungated third-party scripts/iframes fail `npm run verify:build`.

---

- **This file outranks any external work order.** A pasted brief (`PROMPT-FOR-CLAUDE.md` or
  similar) describes the repository as it was when it was written. Where it disagrees with
  `AGENTS.md`, the code or the tests here, this repository wins: the gates below are executed on
  every build, a brief is not. If a brief asks you to build a mechanism that already exists, read
  the module before writing a second one.
## 2b. Content Authoring Contract (normative)

**Before writing, upgrading, auditing or repurposing an article, read
[`URAL-CONTENT-OPTIMIZATION-GUIDE.md`](URAL-CONTENT-OPTIMIZATION-GUIDE.md) and
[`docs/growth/10-CONTENT-UPGRADE-STANDARD.md`](docs/growth/10-CONTENT-UPGRADE-STANDARD.md).** The master guide
reconciles editorial methods; the latter retains the field-level acceptance contract for one article.
Both apply to every AI tool and contributor. Social tasks also use the current asset register and source gates.

- **Fields live in three files, not one.** Bodies are in `src/data/blogContent.ts`; English metadata
  (`references`, `internalLinks`, `affiliateCTA`, dates) is in `src/constants.ts`; Bengali overrides are in
  `src/data/bengaliContent.ts`. An audit that greps only the body file will report a fully linked post as unlinked —
  that is what produced the false "blog-17 has no internal links" report on 2026-10-17. Verify in `dist/`, never from
  a single-file grep.
- **"Done" is six gates:** body, ≥3 primary references, ≥4 internal links (≥2 blog→blog, ≥1 hub/money), one relevant
  affiliate CTA, Bengali parity, and build proof. `verify:build` can only assert the structural half.
- **Full EN/BN article parity — owner clarification, 5 November 2026.** Both languages require the same section
  structure, features, design components, SEO/AEO coverage, source destinations, editorial link destinations and
  commercial actions. Check the saved HTML and the running browser. Write Bengali naturally, preserving the full
  meaning and qualifications; keep technical, industry and aviation terms in English where that is the accurate
  wording. Length and phrasing can differ. Shared automatic recommendations should use the same selection with
  localized titles and URLs. Passing a minimum link count does not establish parity. The
  [focused parity audit](docs/02-content/2026-11-05-en-bn-parity-audit.md) records the measured gaps.
- **Parity applies only to articles written for Bengali readers — owner rule, 13 December 2026.** An article whose
  audience the Bengali surface does not serve (a UK-passport-only guide, for example) ships English-only: publish it
  with no `bengaliContent.ts` entry, add its slug to `src/data/englishOnlyBlogs.ts` (`ENGLISH_ONLY_BLOG_SLUGS`), and
  let `verify:build`'s blog locale gate confirm the two agree. That list drives `/bn` route generation, the language
  switcher, sitemap alternates and the site-search index, so no `/bn/blog/<slug>` page or `bn-BD` alternate is
  produced. Do not write a Bengali twin for an article no Bengali reader is meant to open.
- **A Bengali page exists only where Bengali copy exists.** `ENGLISH_ONLY_BLOG_SLUGS`
  (`src/data/englishOnlyBlogs.ts`) is the declared mirror of "this post has no
  `BENGALI_BLOG_OVERRIDES` entry", and `npm run test:blog-locale-gate` fails when the two
  disagree, when a `/bn/` page appears without Bengali copy, or when an English-only article
  loses its `hreflang`, hub or site-search entry. Publish a one-language article by adding
  Bengali copy (bilingual) or by listing the slug (English-only); never by letting the
  renderer fall back to the English body on a `/bn/` URL. `npm run test:bengali-script`
  rejects any letter in Bengali copy outside Bengali and Latin, and
  `npm run test:published-dates` rejects a published page whose date, JSON-LD or sitemap
  `lastmod` is in the future.
- **Partner claims have one source.** A deal's end date comes from
  `src/data/klook/inventory/*` (`isOfferLive`), never from prose: article copy writes
  `{{klook-offer:<aid>}}`, and a closed window renders as "check the live price" instead of a
  dead date. `npm run test:bangkok-offers` fails if copy restates a date or a table row is
  missing from the workbook. Every outbound partner link must carry `rel="sponsored"`; the host
  list is `src/utils/affiliateLinks.ts` and `npm run test:affiliate-rel` checks every built page
  (an untracked link to a partner's own site stays editorial, which is deliberate).
- **Bengali links have no fallback.** `getLocalizedBlogs("bn")` assigns `internalLinks` from the Bengali override
  only. Author the same canonical destinations explicitly with natural Bengali anchor text. This requirement
  concerns curated links; the React article view already supplies automatic related cards in both languages.
- **Every post category needs a listing filter.** The `/blog` tabs and the category labels they group are defined once
  in `src/utils/blogCategories.ts` (`BLOG_CATEGORY_TABS`, `BLOG_CATEGORY_GROUPINGS`). A new `category`/`categoryBn`
  string that no tab groups is invisible except under "All Guides" — which is how the affiliate-marketing experiment
  shipped unreachable. `verify:build` now fails when any published English *or* Bengali category has no filter, so add
  the label to the right grouping (or a new tab, in both locales) in the same change that publishes the post.
- **CI guards specific regressions.** `npm run verify:build` checks English declared-link integrity, the Hajj &
  Umrah linking minimums and rendered anchors, declared affiliate next steps in static HTML, and at least one
  in-locale article link on every Bengali static page. It also checks that URL localization preserves schema types,
  dates, language codes and prose. Shared presentation checks cover full headers, canonical dates, each locale's
  planning links and the same automatic recommendations across saved HTML and React. These checks do not yet
  enforce complete editorial pairwise parity; authored Bengali duplicate/missing destinations remain review items. The non-blocking
  `[content-debt]` report still needs editorial review.

---

## 3. Global Flight & Hotel Search Architecture

1. **Global Flight Scanner (`src/components/TravelpayoutsWidget.tsx`)**:
   - Defaults to `Dhaka (DAC)` for convenience, while supporting **any global origin or destination city/airport** via a 65+ international airport directory plus live autocomplete from `https://autocomplete.travelpayouts.com/places2`.
   - The form hands off route, departure/return dates, trip type, cabin, adult count, currency and language to the hosted Page through `src/utils/flightSearch.ts`. The handoff currency follows the departure country by default: BDT for a Bangladesh departure, USD for every other origin, and never overriding a currency the visitor chose. Children and infants can be added on the provider page.
   - All routes **must never display fake flight schedules or price forecasts**. Hosted search opens in a top-level tab. The optional legacy `showInlineResults` view supplies hosted/Aviasales/Kiwi handoffs; it renders neither the old sample-fare table nor an embedded white-label engine. Date comparison opens the hosted provider's search.
2. **Global Hotel & Flight Custom Widget (`src/components/TravelpayoutsCustomWidget.tsx`)**:
   - Features the **Explore Popular Cities** 12-hub selector (`Makkah`, `Paris`, `Dubai`, `Madinah`, `Bangkok`, `Kuala Lumpur`, `London`, `Singapore`, `Maldives`, `Istanbul`, `Kathmandu`, `New York`) above the global search bar.
   - Flight mode supports global airport autocomplete, departure date and the 6-currency selector.
   - Hotel mode opens registry-based Klook/KKday hotel collections (`klookHotels` / `kkdayHotels`). Its generic handoff does not carry city/date/guest selections; visitors enter those on the partner site. `/kkday-hotels` retains the separate KKday hotel page.
   - Its compact flight form sends a one-way Economy search for one adult; that intent is visible beside the handoff. It does not invent a return date from former hotel state.
3. **Hosted URAL White Label and legacy compatibility**:
   - **Page 24232** is configured in Travelpayouts for `flights.uraltravel.co.uk`, CNAME `whitelabel.travelpayouts.com`, **DNS only**, TTL **Auto**. Travelpayouts provides the engine and TLS. The main website does not load a `wl_web` script for this Page.
   - `src/utils/flightSearch.ts` owns the hosted URL and native `flightSearch` encoding. The supported handoff preferences are `currency` and `locale`; Bengali uses `locale=bn`, not a `/bn` path on the provider host.
   - `functions/_middleware.js` redirects old `/travelpayouts-wl.html` and `/travelpayouts-wl` bookmarks while preserving their search code and preferences. Both paths must stay in `public/_routes.json`.
   - `public/travelpayouts-wl.html` is a small **noindex compatibility bridge** for static previews and cached iframes. It supplies a top-level link when framed. Do not restore widget 22462, iframe messaging, cookie interception or patched provider responses.

---

## 4. Admin / Internal Views

- `src/components/TravelpayoutsOnboarding.tsx` and `src/components/AeoInspector.tsx` are internal owner/operator diagnostics.
- They are strictly lazy-loaded and gated behind `isAdmin` (`?admin`, `?inspector`, or `?onboarding=true` URL query parameters) in `src/App.tsx` and are **never** included in `scripts/prerender.ts` or public sitemaps.

### Travel-tool data contract

`src/utils/rateData.ts` validates provider timestamps and rates for both the edge function and the browser.
`TripCostEstimator.tsx` and `UmrahBudgetCalculator.tsx` are shared with prerendering. Unknown required
costs produce no total; explicit zero is valid. Inputs remain BDT and currency selection changes display only.
The estimator's six destinations match the bilingual planning records in `src/data/tripCosts.ts`.
Those records replace the former unsourced price matrices; never restore them by assigning a code-review
date as a supplier price-check date. Details and test commands: [travel-tool contracts](docs/01-technical-seo-aeo/TRAVEL-TOOLS.md).

---

## 5. Build, Verification & Prerendering Commands

- `npm run lint` — Regenerates scheduled-blog modules (`npm run generate:scheduled`) and runs `tsc --noEmit` to verify TypeScript types.
- `npm run build` — Runs `vite build` followed by `tsx scripts/prerender.ts` to generate static route HTML and sitemaps in `dist/`.
- `npm run verify:build` — Runs the post-build assertions against `dist/` (metadata, sitemap `lastmod`, schema,
  rendered content, and the content-linking contract). It must exit 0 before a change is reported as shipped.
- `npm run build:spa` — Runs `vite build` only.

---

## 6. Source Assets & Backups (outside this repository)

Some asset masters deliberately live **outside** the repo, on the site owner's machine, because they
are large and the optimized derivatives are what ships. Do not assume a missing original is lost:

- **Image masters:** `E:\e-COMMERCE BUSINESS WEBSITE\URAL\image-masters-backup\` — the full-resolution
  originals behind `public/img/` and `src/assets/optimized-social/`. This is where to go if a re-encode
  at a different size or quality is ever needed.
- **Brand kit backup:** `URAL-brand-kit-backup.zip` (workspace root, outside the repo) — a copy of
  `brand-kit/` as it stood before the 2026-10-13 cleanup, in case the relocation needs reverting.
- The parent folder also holds `Gemini AP Key.txt` and `Doamin.txt`. **Never `git add` them, never
  initialize a repository in that parent folder, never print their contents.**

## 7. Documentation Lifecycle — keep docs honest

This repository accumulated documents that described a past state in the present tense, and then
misled the next reader. The rule that prevents it:

1. **A document states facts that are true today, or it says loudly that it is historical.**
   Archived material goes in `docs/history/` behind a `HISTORICAL RECORD — DO NOT TREAT AS CURRENT
   STATE` banner, with stale details marked as stale. Read `docs/history/2026-10-performance-and-fonts.md`
   for the pattern.
2. **Use lifecycle labels, not completion badges.** Current, supporting, future and historical labels
   distinguish authority. "COMPLETED ✅" and "Production Ready" belong to dated commits and pull requests;
   they are not durable claims about present implementation.
3. **No line numbers.** They are wrong within one commit. Name the symbol or the surrounding text instead.
4. **Status updates go inline where they are read.** When a section becomes obsolete, replace it with a
   dated resolution note rather than leaving the stale claim standing. Current navigation lives in
   `00-URAL-STRATEGY-INDEX.md`; preserved old work orders must be explicitly historical.
5. **Delete work orders when the work lands.** A plan, checklist or audit that has been executed is not
   documentation — it is a to-do list someone already finished. Its results belong in the code, in
   `DESIGN.md`/`PRODUCT.md`, or in `docs/history/`.
6. **Never record a projected performance number as if measured.** A "Lighthouse: 65 → 80" that was never
   run will be quoted as fact forever. Measure, or say you did not.
7. **Content and growth work starts from the current owner task, index, audit and master optimization guide.**
   `URAL-CONTENT-OPTIMIZATION-GUIDE.md` is the reconciled method; `docs/growth/CONTENT-OS.md` supplies
   supporting workflow and `docs/growth/10-CONTENT-UPGRADE-STANDARD.md` retains acceptance requirements.
   The current social programme uses its own register, source gates and corrected GSC provenance.
   The former content queue, Banking/Umrah rollout plans, social calendars and post-migration roadmaps
   remain archived. Retained research and old approvals cannot reopen them.
