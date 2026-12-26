# Design system v2 — Phase 2/3 surfaces record (26 December 2026)

Status: **merged to `main` (PR #224, `070c798`) — concrete PR 3 surfaces only; no copy, content, price, partner or consent-text change and nothing is deployed.**
This is the record of what landed and what it does not authorise. Deployment still needs the owner's separate explicit approval (`AGENTS.md`). Owner instruction for this work: "proceed to Phase 2/3 and it is totally up to you to check and other follow up" (26 December 2026).

## 1. Merge facts

| Item | Value |
|---|---|
| Pull request | #224, head `design/phase-2-3-surfaces` → base `main` |
| Merged at | 2026-12-26T16:31:31Z (26 Dec 2026) |
| Merge commit | `070c798` (`070c7987ee4bfa2fdd0ee19bfe99f54cd49ebaf3`) |
| Branch commits | `cac0d5f` — "Apply the Phase 2/3 design surfaces: FilterTabs, CheckedStamp, header, consent and WhatsApp"; `9557c99` — "Record PR #224 in the Phase 2/3 docs" |
| Base | `3ccc964` (`main`, after PR #221/#222 and the Phase 1 record) |
| Files changed | 19 (+1056 / −232) |
| CI | `Type-check, build and verify prerender output` pass (1m55s); `Cloudflare Pages` pass (preview, not a production deploy) |

The branch was developed in a separate git worktree off `main` so the owner's dirty `docs/growth/*` files and `lint.out` in the main worktree were never touched; nothing under `docs/growth/` was staged, altered or reverted.

## 2. What landed

Scope: the concrete PR 3 surfaces in `docs/design/12-design-system-code-layer.md` §4 item 2 and `docs/design/11-design-strategy-2026-12-24.md` §6.2, §6.5, §6.6, under the `DESIGN.md` contract. The wider Phase 3 programme (photo heroes, cost-ledger tool layout, blog-body FAQ/table adoption, card clamps, prose-link rollout, section rhythm) was **not** part of this branch.

### T1 — FilterTabs adoption

- `src/components/ui/FilterTabs.tsx`: tab DOM ids are now slugged through `tabDomId` (lowercase, non-alphanumerics → `-`, collision suffix) so category ids containing spaces or `&` (`Hajj & Umrah`, `Ziyarah & Stopovers`, `Visa & Immigration`) remain valid HTML ids.
- `src/routes/BlogIndexRouteView.tsx`: all 10 `BLOG_CATEGORY_TABS` render through `FilterTabs` (`idPrefix="blog-category"`); the guide grid is wrapped in the matching `role="tabpanel"` `#blog-directory-panel` (`tabIndex={0}`).
- `src/components/ExperiencesPage.tsx`: both the region strip (All / Europe / Asia) and the city strip render through `FilterTabs` (`idPrefix` `experiences-region` / `experiences-city`); region tabs call `onNavigate(tab.path)`; both strips share the results panel `#experiences-results-panel` wrapping the 2A–3 results. Changing region resets the city filter.
- `src/components/TravelEssentials.tsx`: the four categories render through `FilterTabs`; ids and the `role="tabpanel"` are derived from `useId()` so two instances on one page never collide. Icons were removed from the tab bar per the FilterTabs spec.

### T2 — CheckedStamp adoption

- `src/components/ui/CheckedStamp.tsx`: label format fixed to the documented `Checked <date> · N sources` (removed the stray separator after the verb; Bengali `যাচাই করা হয়েছে <date> · Nটি সূত্র`).
- `src/components/BlogArticleHeader.tsx`: stamp rendered directly after `QuickAnswer`, linking to `#article-reference-links-heading`, only when the guide has a real `updatedAt` and `post.references.length > 0`.
- `src/components/CostPlanningGuide.tsx`: stamp rendered directly after `QuickAnswer`, linking to `#cost-sources`, only when `cost.updatedAt` exists and `cost.references.length > 0`.
- Guides without a dated update or without references get no stamp. No date or count was invented or back-filled.

### T3 — Header height budget and Email Updates demotion

- `src/components/SiteHeader.tsx`: `#btn-signup-cta` moved from the primary row into `.ural-utility-controls` as `ural-utility-link ural-email-cta`; the drawer `#mobile-email-updates` uses the same text-link classes. `is-shrunk` is added to `#sticky-site-header` when `window.scrollY > 120` (passive scroll listener) and removed near the top. The email-updates click behaviour is unchanged.
- `src/index.css`: desktop header is a 40px utility row + 64px primary row (104px) with `--ural-header-offset: 6.5rem`; below 1280px the utility row is hidden and the offset is 4rem (single 64px row); `.is-shrunk` hides `.ural-utility-row`; `.ural-email-cta` is a transparent text link with no gold fill or gold hover; utility-row links/help/email use 40px minimum height. Guide jump targets and in-page anchors use `var(--ural-header-offset)`.

### T4 — Consent sheet and WhatsApp launcher

- `src/components/ConsentBanner.tsx`: sheet caps at `max-h-[34dvh]` on mobile (`md:max-h-[85dvh]`); the mobile icon is hidden (`hidden sm:block`); Customize moved into the heading row next to the `h2`; Reject All and Accept All are the only two buttons in the action row. All consent copy, categories, equal one-click choices, focus restore and `DEFAULT_CONSENT_SETTINGS` are unchanged.
- `src/components/WhatsAppSupport.tsx`: new `consentOpen?: boolean` prop; returns `null` while consent is open; the launcher is a 44px (`h-11 w-11`) icon-only button at `bottom-4 right-4` with an accessible name.
- `src/App.tsx`: passes `consentOpen={consentBannerVisible}`; back-to-top moved to `bottom-[4.5rem] right-4` and hidden while the consent sheet is open.

### Deferred

- **T5 — pre-existing ≥12px uppercase/tracking label normalisation** was intentionally not implemented. Those labels are outside this branch's layout scope and changing their case/tracking touches copy presentation across unrelated pages; it remains a separate template-by-template task.

## 3. Guards and tests

- New `scripts/test-phase23-surfaces.tsx` (21 checks), wired as `npm run test:phase23-surfaces` in `package.json` and into `.github/workflows/ci.yml` after `test:site-header`. It covers FilterTabs markup/ids/tabpanels/keyboard tab state, region-tab navigation, Travel Essentials tab switching and multi-instance id uniqueness, blog/cost CheckedStamp rendering/localisation/omission, header CSS budget and shrink behaviour, utility-row and drawer Email Updates, compact consent sheet behaviour and WhatsApp/back-to-top wiring. TDD: the first run failed 20/21 checks; all 21 pass after implementation.
- `scripts/verify-build.ts`: new blocking "Phase 2/3 surfaces" guard in the design-system section covering adoption, id slugging, CheckedStamp data-rule call sites, header CSS/DOM order/shrink, consent sheet class, WhatsApp `consentOpen` hide and App wiring. `verify:build` total: **684 checks** (was 683 after Phase 1).

## 4. Route preservation

No route was added, removed or renamed; the build still produces 364 routes (187 English + 177 Bengali). `verify:build` route preservation passes against the pre-international fixture plus the existing approved manifest entries; no manifest change was needed for this branch.

## 5. Verification

| Gate | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run build` | exit 0 — 187 English + 177 Bengali canonical routes prerendered (364 total) |
| `npm run verify:build` | exit 0 — all 684 checks passed, including the new Phase 2/3 guard |
| `npm run test:phase23-surfaces` | exit 0 — 21/21 checks passed |
| `npm run test:site-header` | exit 0 — 24/24 checks passed |
| `npm run test:signup-cta` | exit 0 — 7/7 checks passed |
| `npm run test:route-preservation` | exit 0 — 8/8 checks passed |
| `npm run preflight:fast` | exit 0 — all 60 CI steps passed in 1004.4s |
| GitHub CI — `Type-check, build and verify prerender output` | pass (1m55s) |
| GitHub CI — `Cloudflare Pages` | pass (preview; not a production deploy) |

No manual 390/768/1280 visual diff was captured as part of this merge; the owner's eye remains the visual gate. The red/gold direction and Checked Stamp had not received a separate written visual sign-off before this branch; the owner's 26 December instruction was to proceed.

## 6. What this record does NOT authorise

- **No deployment.** A deploy needs the owner's separate explicit approval.
- **No Phase 3 programme.** Photo heroes on door pages, cost-ledger tool layout, blog-body FAQ/table adoption, card clamps, prose-link rollout, section-rhythm adoption and the T5 uppercase/tracking normalisation remain open and need their own branch and gates.
- **No copy, content, FAQ, blog-body, partner, price, disclaimer, number or consent-text edits.** `src/data/*`, `content/blog/*` and the owner's dirty `docs/growth/*` working tree were not touched; all consent copy is byte-for-byte unchanged.
- **No palette or token change.** The single `brand-red #CE1124` token, red shapes-only rule, semantic radius scale and `@layer base` reset are unchanged.
- **No claim of measured visual performance.** No Lighthouse or visual-regression measurement is claimed here.

## 7. Next step

1. Owner visual check at 390 / 768 / 1280 on `/blog`, `/experiences`, `/`, a dated guide, a cost guide and the first-visit consent sheet.
2. Owner decision on the deferred T5 label normalisation and the remaining Phase 3 items listed in `docs/design/12-design-system-code-layer.md` §4 item 3.
3. Deployment only after separate explicit owner approval.
