# Design system v2 — Phase 1 codemod record (26 December 2026)

Status: **merged to `main` (PR #221). Mechanical codemod only — the 12px floor, named transitions and the semantic radius scale; no page redesign, no content or copy change, and nothing is deployed.**
This is the record of what landed and what it does not authorise. Deployment still needs the owner's separate explicit approval (`AGENTS.md`). The owner's visual sign-off on the red/gold direction and the Checked Stamp is still open and still gates PR 3 surfaces.

## 1. Merge facts

| Item | Value |
|---|---|
| Pull request | #221, head `design/phase-1-codemod` → base `main` |
| Merged at | 2026-12-26T08:29:17Z (26 Dec 2026, Dhaka) |
| Merge commit | `1225295` (`122529568174d9d29ee0cd8542097535f741ac3f`) |
| Branch commit | `be569a1` — "Apply the Phase 1 design codemod: 12px floor, named transitions, radius scale" |
| Base | rebased on `03f2cdd` (after PRs #219 Kenya and #220 Sri Lanka merged) |
| Files changed | 89 (+1612 / −1450) — `src/**/*.{ts,tsx,css}`, `scripts/prerender.ts`, `scripts/verify-build.ts`, `docs/releases/2026-11-24-international-manifest.json` |
| CI | `Type-check, build and verify prerender output` pass (2m16s); `Cloudflare Pages` pass |

The branch was developed in a separate git worktree off `main` so the owner's dirty `docs/growth/*` files in the main worktree were never touched; nothing under `docs/growth/` was staged, altered or reverted.

## 2. The codemod

Scope: `src/**/*.{ts,tsx,css}` and `scripts/prerender.ts`. The mechanical rules are the Phase 1 brief in `docs/design/11-design-strategy-2026-12-24.md` § 11 and `docs/design/12-design-system-code-layer.md` § 4 item 1, under the `DESIGN.md` contract.

| Rule | Before | After |
|---|---|---|
| Type floor | 442 arbitrary sub-12px utilities across 56 files (`text-[11px]` 270, `text-[10px]` 169, `text-[11.5px]` 3) | `text-xs`, with `--text-xs--line-height: 1.5` added to `@theme` in `src/index.css` (Meta 12px / 1.5) |
| Case and tracking on converted lines | 145 sub-12px lines carrying `uppercase`, 112 carrying `tracking-*` | sentence case and tracking removed; 27 hardcoded ALL-CAPS / Title Case UI labels sentence-cased; 26 trailing-space artifacts in class strings trimmed |
| Motion | 107 `transition-all` usages across 29 files; 9 durations of 300/350/500ms on those lines | `transition-[color,background-color,border-color,box-shadow,transform,opacity]`; durations clamped to `duration-200` |
| Radius classes | 990 legacy radius classes and `var(--radius-*)` consumers | semantic scale: bare `rounded` → `rounded-chip` (6px), `md` → `rounded-control` (10px), `lg` → `rounded-card` (16px), `xl`/`2xl`/`3xl` → `rounded-panel` (24px), directional `*-2xl` → `*-panel` |
| CSS radius variables | 12 consumers of `var(--radius-sm/md/lg/xl/full)` in `src/index.css`, `src/styles/evisa.css`, `src/styles/hotel-partner.css` | `var(--radius-chip/control/card/panel/pill)`; the legacy `:root --radius-*` declarations (including the retired 20px step) were removed from `src/index.css` |

Deliberate exceptions and scope limits:

- **Uppercase kept only where the contract allows it.** The two page hero eyebrows (`EditorialPageHero.tsx`, `HotelHero.tsx`) and the `QuickAnswer` label were normalised to the Meta/Eyebrow step: `text-xs font-semibold uppercase tracking-[0.12em]`. `QuickAnswer.tsx` also moved `rounded-xl` → `rounded-panel`.
- **Spec values kept:** `rounded-full`, `rounded-none`, Checked Stamp's `rounded-[2px]` and FilterTabs' `rounded-[8px]`.
- **Pre-existing ≥12px uppercase/tracking labels were out of Phase 1 scope and are unchanged** — for example the Contact CTA button, AeoInspector headings, EditorialCard's conditional `tracking-wide`, OfficialResourcesPage `labelCase` and the GlobalAttractionsHub status spans. They are noted for the Phase 2 template-by-template normalisation.
- The one `transition-all` mention in a code comment (`EditorialCard.tsx`) was reworded so the repo-wide guard can scan raw source.
- No layout, spacing, colour, copy or content redesign.

## 3. Guards in `scripts/verify-build.ts` (now blocking)

Added to the design-system section (TDD: the guards were written first and confirmed red against the pre-codemod tree — 442 sub-12px utilities, 29 files with `transition-all`, legacy radius hits, missing `--text-xs--line-height`, old QuickAnswer label — then green after the codemod):

1. `@theme` declares `--text-xs--line-height: 1.5`.
2. `src/index.css` declares no legacy `:root --radius-sm/md/lg/xl/2xl/3xl/full`; the 6/10/12/16/24/pill semantic scale is the only radius scale.
3. A repo-wide scan of `src/` and `scripts/prerender.ts` (comment-only lines stripped) finds **0 sub-12px arbitrary text utilities, 0 `transition-all`, and 0 legacy radius classes or `var(--radius-*)`**.
4. `QuickAnswer` uses the Meta label step (`text-xs`, `font-semibold`, `uppercase`, `tracking-[0.12em]`).

Two stale class-string guards were updated to the new tokens: the destinations-hub photo cards now match `rounded-panel` (was `rounded-2xl`) and the checklist checkbox now matches `h-6 w-6 rounded-chip` (was `rounded`).

`verify:build` total: **683 checks** (was 678 at the Phase 0/critical-reset state).

## 4. Route preservation

The codemod's class changes alter the `<main>` body hash of **52 prerendered routes** (React-rendered pretemplates plus `prerender.ts` templates), while their canonicals, titles, H1s, facts and prices are unchanged. All 52 paths are listed explicitly in `docs/releases/2026-11-24-international-manifest.json` (`allowedChangedPaths` + `reasons`) under a new batch, `2026-12-26-design-system-phase-1-codemod`. No route was added, removed or renamed by this branch; the batch records only the 52 body-hash changes detected against the pre-international baseline.

## 5. Verification

| Gate | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run build` | exit 0 — 187 English + 177 Bengali canonical routes prerendered (364 total) |
| `npm run verify:build` | exit 0 — **all 683 checks passed**, including the new blocking floor/motion/radius guards |
| GitHub CI — `Type-check, build and verify prerender output` | pass (2m16s); CI runs all 58 `test:*` suites |
| GitHub CI — `Cloudflare Pages` | pass (preview; not a production deploy) |
| Direct DOM-heavy suites | `test:hotel-routing`, `test:visa-routing`, `test:home-card-reveal`, `test:bengali-script` all pass (exit 0) in the branch worktree |

A manual 390px screenshot diff was **not** captured as part of this merge; no visual sign-off is claimed here and the owner's eye remains the gate for the later surfaces.

## 6. What this record does NOT authorise

- **No deployment.** A deploy needs the owner's separate explicit approval.
- **No Phase 2, 3 or 4.** Template-by-template normalisation of pre-existing ≥12px uppercase/tracking labels, FilterTabs/CheckedStamp adoption on public pages, header/consent work, photo heroes, blog-body FAQ/table adoption and the copy pass each need their own go-ahead, branch and `lint` + `build` + `verify:build` gate.
- **No visual sign-off and no red/gold direction change.** The palette is unchanged (single `brand-red #CE1124` token, shapes and ≥24px text only); the owner's sign-off on the red/gold direction and Checked Stamp is still open.
- **No content, FAQ, blog-body, partner, price, disclaimer or number edits.** `src/data/*`, `content/blog/*` and the owner's dirty `docs/growth/*` working tree were not touched.
- **No primitive adoption.** No public page consumes `Button`, `Card`, `FilterTabs`, `CheckedStamp`, `DeadlineStrip`, `CrossRule`, `Accordion` or `DataTable` yet; section-rhythm tokens still have zero consumers.
- **No change to the Phase 0 token values or the cascade fix.** The token values, the single red token and the `@layer base` reset are unchanged.

## 7. Next step

1. **Owner visual sign-off:** open the living catalogue (`/tools?admin&design`) and confirm the red/gold direction and Checked Stamp; this gates the PR 3 / Phase 2–3 surfaces.
2. **Phase 2/3 surfaces** (separate go-ahead): FilterTabs in `BlogIndexRouteView`, `ExperiencesPage` and `TravelEssentials`; CheckedStamp where a real `updatedAt` and reference count exist; header demotion of Email Updates; consent sheet clear of hero CTAs; 116px sticky header; pre-existing ≥12px uppercase/tracking label normalisation.
3. **After the content upgrade lands:** blog-body pass — FAQ accordion via `Accordion`, styled tables via `DataTable`, run-on/pipe parsing, photo heroes.

Plan and adoption sequence stay in `docs/design/12-design-system-code-layer.md` § 4 and the strategy § 11; nothing here authorises them by itself.
