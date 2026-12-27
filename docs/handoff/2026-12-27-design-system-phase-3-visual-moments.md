# Design system v2 — Phase 3 visual moments record (27 December 2026)

Status: **merged to `main` (PR #226, `18dd4eb`) — implemented and verified; owner visual sign-off (390/768/1280) still pending; nothing is deployed.**
This is the record of what landed and what it does not authorise. Deployment still needs the owner's separate explicit approval (`AGENTS.md`). Owner instruction for this work (27 December 2026): "Phase 3 work: photo heroes on door pages, cost-ledger styling for tools, blog-body FAQ accordion/table adoption and prose parsing, card clamps, site-wide prose-link rollout, section-rhythm adoption, and pre-existing ≥12px uppercase/tracking label normalisation (T5). Manual 390/768/1280 visual sign-off by you on the red/gold direction and Checked Stamp. Production deployment — this is the step that would make the merged design work appear on the live site. That remains pending your explicit approval."

The branch was developed in the separate git worktree `URAL-Travel-phase3` so the owner's untracked `docs/growth/*` files and `lint.out` in `URAL-Travel-main` were never touched.

## Merge facts

| Item | Value |
|---|---|
| Pull request | #226, head `design/phase-3-visual-moments` → base `main` |
| Merged at | 2026-12-27T05:45:32Z (27 Dec 2026) |
| Merge commit | `18dd4eb` (`18dd4eb670b797cd5ad0993d28bf063e54694eaf`) |
| Branch commit | `1246f43` — "Apply the Phase 3 visual moments: door heroes, ledger, blog FAQ/tables, clamps, rhythm and T5" |
| Base | `37fbea9` (`main`, after PR #225) |
| Files changed | 53 (+1477 / −408) |
| CI | `Type-check, build and verify prerender output` pass (1m47s); `Cloudflare Pages` pass (preview, not a production deploy) |

## 1. What landed

### A — Blog-body primitives and shared parser

- New `src/utils/blogBody.ts` exports `MD_TABLE_SEPARATOR`, `parseMarkdownTableBlock` and `splitBlogBlocks`; `src/routes/BlogPostRouteView.tsx` and `scripts/prerender.ts` both import it, so React and static HTML parse the body the same way.
- `BlogPostRouteView.tsx`: the visible FAQ section renders through `Accordion` (`<details class="ural-accordion__item" id="blog-faq-...">`, `ural-accordion__summary text-text-primary`, empty static `+` mark); markdown tables and the `UmrahBudgetTable` marker render through `DataTable` (`.ural-table-wrap` + `<table class="ural-table">`); inline prose links use `.ural-prose-link` (internal and outbound).
- `scripts/prerender.ts`: emits matching `<details>/<summary>`, `.ural-table-wrap` + `<table class="ural-table">` and `.ural-prose-link` anchors in both locales; keeps `id="blog-article-faq-heading"`. No raw `[[figure]]` marker leaks into built HTML.

### B — Door-page photo heroes

- New `src/data/doorPageHeroes.ts` (`DOOR_PAGE_HEROES`) centralises the four door hero images, sizes and EN/BN alt text:
  - `destinations`: `ayutthaya_wat_phra_si_sanphet_chedis_1791427300000-1200.webp`, sizes `(min-width: 1024px) 45vw, 100vw`;
  - `experiences`: `bangkok_wat_arun_chao_phraya_1790486821534-1200.webp`, sizes `100vw`;
  - `tools` and `costs`: `home_trip_budget-1200.webp`, sizes `(min-width: 1024px) 45vw, 100vw`.
- `/destinations`, `/tools` hub and `CostPlanningHub` use `EditorialPageHero`; `/experiences` keeps its navy hero panel with the photograph as an absolute background layer under a navy gradient (localized alt, overlay `aria-hidden`), content `relative z-10`. `/visa` already carried its directory hero photo (`visa_directory_hero_20261112-1200.webp`) before Phase 3.
- Prerender LCP rules: EN `/destinations`, `/experiences`, `/tools`, `/costs` preload the hero AVIF with the matching sizes and `fetchpriority="high"`. Legacy Bengali hub bodies differ: `/bn/destinations` keeps its first directory card (`DESTINATION_HERO_IMAGES[DESTINATIONS_DATA[0].id].src`, sizes `(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw`) as the preloaded/eager LCP image; `/bn/experiences` and `/bn/tools` are text-only and preload no photo; `/bn/costs` (shared hero) and the other BN twins copy the EN LCP image/sizes (restoring the editorial-hero preload for BN flights/hotels).
- EN destination directory cards are all lazy; the legacy BN directory keeps the first card prioritized (`locale === "bn" && index === 0`).
- `src/routes/CostsRouteView.tsx` now also checks `isLanding` (`if (isLanding || !activeCost)`): previously `getRouteDetails` supplied the `nepal-costs` fallback parameter for `/costs`, so after hydration the hub was replaced by the Nepal guide, contradicting the prerendered hub and hiding the new door-page hero. The hub now stays on `/costs` and `/bn/costs`; direct `/costs/<id>` routes still render their guide.

### C — Cost ledger

- `src/styles/ui.css` adds `.ural-ledger`, `.ural-ledger__figure`, `.ural-ledger__value`, `.ural-ledger__row`, `.ural-ledger__total` (mono/tabular figures, total line with a top rule).
- `TripCostEstimator` (result panel and breakdown, plus the new total line) and `UmrahBudgetCalculator` (result card) adopt the ledger classes. `data-trip-estimate-total`, `data-trip-estimate-source` and `data-umrah-budget-total` remain. No copy, number, currency or source-date rule changed. The initial prerendered estimator HTML shows only the pre-result panel; the total hooks live in the lazy `TripCostEstimator-*.js` chunk.

### D — Card clamps

- Title and excerpt `line-clamp-2` in `DestinationsRouteView`, `VisaDirectoryCards`, `HotelDirectoryCards`, `EditorialCard` and `BlogIndexRouteView` (and the prerendered destination directory cards use `line-clamp-3` for excerpts). Built CSS emits `.line-clamp-2`.

### E — Section rhythm

- `src/index.css` adds `.ural-section-py`, `.ural-section-py-sm` and `.ural-section-py-lg` consuming `--section-py`, `--section-py-sm` and `--section-py-lg`.
- Adopted on the outer `<main>` (`ural-section-py-sm`), the home wrapper, `#content-and-growth-hub`, home FAQ, `HomeEditorialCardsSection`, the destinations landing `<main>`, `ExperiencesPage` root, `ToolsRouteView` root and `CostPlanningGuide` hub/articles. The stale "zero consumers" comment was removed.

### F — T5 ≥12px uppercase/tracking label normalisation

- Removed every non-allowlisted `uppercase` and `tracking-(wide|wider|widest|[...])` utility across `src/**/*.{ts,tsx}`. Allowlist: `src/components/ui/*`, `DesignCatalogue.tsx`, `AeoInspector.tsx`, `TravelpayoutsOnboarding.tsx`, `EditorialPageHero.tsx`, `HotelHero.tsx`, `QuickAnswer.tsx`, and `.section-eyebrow` in `src/index.css`; heading `tracking-tight` is permitted.
- Literal ALL-CAPS English labels converted to sentence case across `CityDestinationLanding`, `GlobalAttractionsHub`, `KKDayPromoBanner`, `AttractionDetailPage`, `KlookHotelSpotlight`, `FlightsIndex`, `SitemapPage`, `ContactRouteView`, `DestinationsRouteView`, `FlightsRouteView`, `HotelsRouteView`, `VisaRouteView`, `BlogArticleHeader` (`Updated`/`Published`) and `evisaProgram` (`Paid application service`).
- CSS-only labels normalised: `.eyebrow-badge` (12px/600/tracking 0/no uppercase), `.ural-mega-column h3, .ural-drawer-group h3`, `.hotel-partner-eyebrow, .hotel-pick-area`, and the `PartnerLogoMarquee` inline eyebrow. `src/index.css` keeps exactly one `text-transform: uppercase` (`.section-eyebrow`); `hotel-partner.css` has none.

### G — Blog inline figures (not applicable without new copy)

- The three longest guides carry no `inlineFigure` data and no `[[figure]]` marker; adding one would be new image/caption copy, which this task does not authorise. Both existing marker posts (`halal-food-guide-bangkok-bangladesh` and the scheduled `turn-travel-experience-into-income-without-a-website`) already have full EN+BN `inlineFigure` parity; a guard test now protects that invariant.

### H — Guards, manifest and docs

- New `scripts/test-phase3-visual-moments.tsx` (29 checks) wired as `npm run test:phase3-visual-moments` in `package.json` and into `.github/workflows/ci.yml` after `test:phase23-surfaces`.
- `scripts/verify-build.ts` design-system section gained a Phase 3 guard block (blog parser/Accordion/DataTable/prose-link wiring and built EN/BN stats with no raw `[[figure]]`; door hero AVIF preload/sizes/fetchpriority + hero markup and BN legacy-hub rules; ledger CSS + estimator/Umrah chunk hooks; card clamps + `.line-clamp-2`; rhythm CSS + adoption; T5 source/CSS scan and allowlist). Existing guards updated for the new markup: destination directory guard now expects the EN photo hero + lazy cards and the BN legacy preload/eager card; `mainTopPaddingIsKnown` matches `ural-section-py-sm`; blog spacing wording updated.
- `docs/releases/2026-11-24-international-manifest.json`: added the 7 newly drifted routes (`/experiences` and the six `/hotels/*-hotels` detail guides) to `allowedChangedPaths` and `reasons`, plus a `2026-12-27-design-system-phase-3-visual-moments` batch entry.
- Docs updated: `DESIGN.md`, `docs/design/12-design-system-code-layer.md`, `docs/design/11-design-strategy-2026-12-24.md` (dated resolution notes). This record added.

## 2. Route preservation

No route was added, removed or renamed; the build still produces 364 routes (187 English + 177 Bengali). Seven existing routes changed body markup (`/experiences` and six `/hotels/*-hotels` detail guides) and are listed in the approved manifest with a reason and batch entry; all other route canonicals, titles, H1s and body hashes match the baseline.

## 3. Verification

| Gate | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run build` | exit 0 — 187 English + 177 Bengali canonical routes prerendered (364 total) |
| `npm run verify:build` | exit 0 — all 691 checks passed, including the Phase 3 guard block |
| `npm run test:phase3-visual-moments` | exit 0 — 29/29 checks passed |
| `npm run test:phase23-surfaces` | exit 0 — 21/21 checks passed |
| `npm run test:site-header` | exit 0 — 24/24 checks passed |
| `npm run test:blog-locale-gate` | exit 0 — 6 checks passed (6 English-only, 76 bilingual) |
| `npm run test:editorial-card` | exit 0 — all assertions passed |
| `npm run test:home-editorial-section` | exit 0 |
| `npm run test:trip-estimator` | exit 0 — 42 checks passed |
| `npm run test:umrah-budget` | exit 0 — 26 checks passed |
| `npm run preflight:fast` | exit 0 — all 61 CI steps passed in 1430.2s (run before the final `CostsRouteView` `isLanding` fix; lint, `test:phase3-visual-moments`, build and `verify:build` were re-run green after it) |

### Visual review artefacts (prepared for owner sign-off, not yet signed off)

- 390 / 768 / 1280 screenshots of `/`, `/destinations`, `/experiences`, `/tools`, `/costs`, `/blog`, a FAQ+table guide (`/blog/umrah-hajj-guide-bangladesh-nusuk-bdt-cost`), the inline-figure guide (`/blog/halal-food-guide-bangkok-bangladesh`), `/tools/budget-calculator`, `/umrah`, plus Bengali `/bn/destinations`, `/bn/experiences`, `/bn/costs` and the Bengali FAQ+table guide. Each page has a first-viewport (`-top.png`) and a full-page (`-full.png`) capture, saved outside tracked source under `C:\Users\HP\AppData\Local\Temp\opencode\ural-phase3-screens\` with a `layout-report.json` and an `index.html` contact sheet.
- Programmatic checks from the same captures: no horizontal overflow (`scrollWidth === innerWidth`) at 390/768/1280 on every captured page; door heroes load the expected AVIF (`complete`, non-zero layout box); `/costs` and `/bn/costs` hydrate to the hub with the hero; FAQ details (5) and the wrapped table render on the guide in both locales; `a.ural-prose-link` computes to navy text with a `rgb(206, 17, 36)` underline at 4px offset; the ledger result card renders with `tabular-nums`; the Checked Stamp renders on the dated guide (`Checked 12 November 2026 · 26 sources`) and the Nepal cost guide (`Checked 11 November 2026 · 3 sources`).
- The assistant cannot view image pixels in this session, so the red/gold direction and Checked Stamp sign-off remains the owner's visual check.

No manual 390/768/1280 visual diff has been signed off by the owner yet; the assistant prepares screenshots for that sign-off and the owner's eye remains the visual gate.

## 4. What this record does NOT authorise

- **No deployment.** A production deploy needs the owner's separate explicit approval ("deploy").
- **No copy, content, FAQ text, blog-body text, partner, price, disclaimer, number or consent-text edits.** Article bodies, references, prices and partner data are unchanged; no new figure caption/image was authored.
- **No palette or token change.** The single `brand-red #CE1124` token, red shapes-only rule, semantic radius scale, `@layer base` reset and the 12px floor are unchanged.
- **No claim of measured visual performance.** No Lighthouse or visual-regression measurement is claimed here.
- **No Phase 4 copy pass.** Card excerpt, intro and QuickAnswer rewrites remain a separate content task.

## 5. Next steps

1. Owner visual check at 390 / 768 / 1280 on `/`, `/destinations`, `/experiences`, `/tools`, `/costs`, `/blog` and one guide (FAQ + table + inline figure), plus a calculator result; sign off the red/gold direction and the Checked Stamp. The prepared screenshots are in `C:\Users\HP\AppData\Local\Temp\opencode\ural-phase3-screens\` (`index.html` contact sheet, `layout-report.json`).
2. Production deployment only after a separate explicit owner approval ("deploy").
3. Phase 4 copy pass (card excerpts, intros, QuickAnswer rewrites) remains a separate content task.
