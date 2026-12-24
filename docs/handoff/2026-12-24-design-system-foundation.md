# Design system v2 — foundation code layer record (24 December 2026)

Status: **merged to `main` (PR #210). Code layer only; no public page is restyled and nothing is deployed.**
This is the record of what landed and what it does not authorise. Deployment still needs the owner's separate explicit approval (`AGENTS.md`).

**Amendment, 24 December 2026 (later the same day):** the owner replaced the five-token red family mentioned in this record with one red token, `--color-brand-red: #CE1124`, used for shapes and ≥24px text only. Read the red-family references below as the state at this merge; the primitives were corrected to the single token in PR #212. Current rule: [`DESIGN.md`](../../DESIGN.md); amendment record: [`2026-12-24-design-system-one-red-token.md`](2026-12-24-design-system-one-red-token.md).

## 1. Merge facts

| Item | Value |
|---|---|
| Pull request | #210, head `design/design-system-foundation` → base `main` |
| Merged at | 2026-12-24T02:09:50Z (24 Dec 2026, Dhaka) |
| Merge commit | `a44140e` |
| Branch commit | `b823271` — "Design system foundation: shared primitives, tokens, living catalogue and build guards" |
| Files changed | 18 — `DESIGN.md`, `docs/design/README.md`, `docs/design/12-design-system-code-layer.md`, `scripts/verify-build.ts`, `src/App.tsx`, `src/index.css`, `src/components/DesignCatalogue.tsx`, 10 files under `src/components/ui/` and `src/styles/ui.css` |
| CI | `Type-check, build and verify prerender output` pass (1m48s); `Cloudflare Pages` pass |

## 2. What is in the repository now

Read in this order:

1. `DESIGN.md` — the locked contract (Phase 0) plus the new **“System in code (design system v2)”** section: token layers, primitive table, catalogue URL, guard list and adoption status. The QuickAnswer label spec now points at the Meta step (12px/600, uppercase, `0.12em`) and states plainly that the component still renders the retired 11px label until the Phase 1 codemod.
2. `docs/design/12-design-system-code-layer.md` — the file-by-file bridge from the contract to the code, the code-enforced data rules, what the foundation does not do, and the adoption sequence.
3. `docs/design/11-design-strategy-2026-12-24.md` § 11 — the four-phase order this foundation starts.
4. `docs/design/README.md` — precedence, waivers and the Status line for this step.

### 2.1 Tokens in `src/index.css` (additive)

- **Shape:** `--radius-chip: 6px`, `--radius-control: 10px`, `--radius-action: 12px`, `--radius-card: 16px`, `--radius-panel: 24px`, `--radius-pill: 9999px` → utilities `rounded-chip|control|action|card|panel|pill`.
- **Elevation:** `--shadow-card: 0 1px 2px rgba(11, 20, 38, 0.05)`, `--shadow-float: 0 12px 32px rgba(11, 20, 38, 0.10)` → `shadow-card`, `shadow-float` (flat = no shadow; the three-shadow limit).
- **Easing / motion:** `--ease-out-soft` in `@theme` → `ease-out-soft`; `--motion-fast: 150ms`, `--motion-base: 200ms` in `:root`.
- **Section rhythm:** mobile override (`--section-py: 3.5rem`, `--section-py-sm: 2.5rem`, `--section-py-lg: 5rem` under 768px) beside the existing desktop values. Still zero consumers.
- **Unchanged on purpose:** the legacy `:root --radius-sm/md/lg/xl/2xl/full` values; the five red tokens from Phase 0.

### 2.2 Shared primitives in `src/components/ui/`

`Button` (+ `buttonClassName`), `Badge`, `Card` (+ `CardMeta`, `CardTitle`, `CardExcerpt`), `FilterTabs`, `CheckedStamp` (+ `hasCheckedStampData`), `DeadlineStrip`, `CrossRule`, `Accordion`, `DataTable`, barrel `index.ts`. Shared CSS that utilities cannot express lives in `src/styles/ui.css` (imported from `src/index.css`): `.ural-prose-link`, `.ural-filter-tabs__*`, `.ural-accordion__*`, `.ural-table*`, reduced motion. No raw hex; every value reads a token.

The two data rules are enforced in source and asserted by the build:

- **CheckedStamp:** no `updatedAt` (missing or unparseable) renders nothing; `sourceCount` only shows when it is a finite number above zero (zero omits the count, never invents one); dates format in UTC (`en-GB` / `bn-BD`); source list is an `aria-expanded` button or an anchor to the sources section.
- **FilterTabs:** the shared tablist/tab component with arrow + Home/End keys, roving tab index, 36/40px tabs at 13px/600, 32px edge fades, a 32px “More topics” chevron on hover-capable fine pointers, and touch scroll-snap.

`Accordion` (native `<details>/<summary>`) and `DataTable` are ready for the deferred blog-body pass; no public page consumes them yet.

### 2.3 Living catalogue

`src/components/DesignCatalogue.tsx` is lazy-loaded and gated behind `isAdmin && ?design` in `src/App.tsx` (existing `isAdmin` = `?admin`, `?inspector` or `?onboarding=true`). Open any page with `?admin&design`, for example `/tools?admin&design`; Escape or “Close catalogue” removes the parameter and unmounts. It shows the colour tokens, type scale, radius steps, shadows, motion tokens, and every primitive with its real states and data-rule specimens. It is not a route, not prerendered, absent from every HTML/XML file and `site-search-index.json`, and ships as its own lazy `DesignCatalogue-*.js` chunk.

### 2.4 Guards in `scripts/verify-build.ts`

A new design-system section before the final Report block asserts:

- all 22 design-system v2 token declarations are in `src/index.css`, and the legacy `:root` radius values are unchanged;
- the ten expected files exist in `src/components/ui/` and `src/styles/ui.css` carries the prose-link, filter-tab, accordion and table classes;
- `src/components/ui/*.tsx` has no raw hex, no `transition-all`, no thick coloured `border-l`/`border-r`, and no `text-[Npx]` below 12px;
- `CheckedStamp` keeps its data rule in source; `FilterTabs` keeps tab semantics, edge fade and overflow control;
- `DesignCatalogue` stays lazy + gated, ships as exactly one lazy chunk, and appears in none of the built HTML/XML/search-index files;
- the built CSS actually emits the new radius, shadow and easing utilities and the motion variables.

### 2.5 Docs

`DESIGN.md` “System in code” section + QuickAnswer label correction; `docs/design/12-design-system-code-layer.md`; `docs/design/README.md` Status; this record and the index entry.

## 3. Verification

| Gate | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run build` | exit 0 — 184 EN + 174 BN canonical routes prerendered |
| `npm run verify:build` | exit 0 — **all 675 checks passed**, including the 10 new design-system guards |
| GitHub CI — `Type-check, build and verify prerender output` | pass (1m48s) |
| GitHub CI — `Cloudflare Pages` | pass |

Measured in the built output: the CSS emits `.rounded-chip|control|action|card|panel|pill`, `.shadow-card`, `.shadow-float`, `.ease-out-soft`, `--ease-out-soft`, `--motion-fast`, `--motion-base`; the catalogue chunk is `dist/assets/DesignCatalogue-*.js` (31.3 KB / 75.2 KB source map) and no built HTML, XML or search-index file contains its marker.

## 4. What this record does NOT authorise

- **No deployment.** The live site is unchanged by this merge; a deploy needs the owner's separate explicit instruction.
- **No public page is restyled.** The primitives are consumed only by the internal catalogue. FilterTabs is not yet on `/blog`, `/experiences` or Travel Essentials; no CheckedStamp has been placed; the header, consent sheet, homepage hero and all page layouts are unchanged.
- **No repo-wide codemod.** The 442 arbitrary sub-12px usages and 111 `transition-all` usages outside `src/components/ui/` remain; the repo-wide 12px-floor and `transition-all` gates are still **non-blocking**. The legacy `:root` radius values are untouched. Section-rhythm tokens still have zero consumers. Phase 1 has not started.
- **No blog bodies or content touched.** No FAQ accordion adoption, no blog tables, no run-on/pipe parser change, no photo heroes. `src/data/blogContent.ts`, `bengaliContent.ts`, `content/blog/*.md` and the owner's `docs/growth/*` working tree are untouched. `Accordion` and `DataTable` are unadopted building blocks for the later blog-body pass, after the content upgrade settles.
- **No copy pass, no facts, prices, numbers, partner data, disclaimers or consent text changed.**
- **No visual sign-off is given by this merge.** The red/gold device direction and the Checked Stamp still need the owner's eye (see § 5). PR 3 (surfaces) is gated on that sign-off; Phase 1 (mechanical codemod) is not.
- **It does not approve Phases 1–4 as a whole.** Each later phase is its own branch with its own `lint` + `build` + `verify:build` gate.

## 5. Open question left for the owner

The catalogue exists so the owner can judge the red-beside-gold direction and the Checked Stamp in a clickable page instead of only screenshots. Open a local preview (`npm run build && npm run preview`) or any deployed page with `?admin&design` (for example `/tools?admin&design`) and check: the stamp form, the cross rule, the deadline strip, the filter-tab overflow fade/chevron at 390px, and the navy/light contrast. The Phase 0 evidence in `docs/design/evidence/2026-12-24/` remains the baseline.

## 6. Next step

1. **PR 2 — Phase 1 codemod:** sub-12px → `text-xs` (12px/600), sentence case, tracking 0; `transition-all` → named properties ≤200ms; radius classes to `rounded-chip|control|action|card|panel|pill`; QuickAnswer label to the Meta step; then flip the repo-wide sub-12px and `transition-all` guards to blocking. No layout redesign.
2. **PR 3 — Phase 2/3 surfaces** (after the owner's visual sign-off): FilterTabs in `BlogIndexRouteView` (9 tabs), `ExperiencesPage` (two strips) and `TravelEssentials`; CheckedStamp where real `updatedAt` + reference count exist; header demotion of Email Updates; consent sheet clear of hero CTAs; 116px sticky header.
3. **After the content upgrade lands:** blog-body pass — FAQ accordion adoption via `Accordion`, styled tables via `DataTable`, run-on block and inline-pipe row parsing in prerender, blog photo heroes, mid-page moments.

Plan that is not yet done stays in `docs/design/12-design-system-code-layer.md` § 4 and strategy § 11, not here.
