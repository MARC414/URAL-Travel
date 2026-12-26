# Design system v2 — code layer (foundation)

Status: **foundation merged to `main` (PR #210, `a44140e`) — code layer only; no public page is restyled and nothing is deployed.** Phase 1 codemod landed in `main` (PR #221, `1225295`): the repo-wide 12px floor, named transitions and semantic radius scale are applied and guarded; no page redesign, no copy change and nothing deployed. Deployment needs the owner's separate explicit approval (`AGENTS.md`). Merge records: [`docs/handoff/2026-12-24-design-system-foundation.md`](../handoff/2026-12-24-design-system-foundation.md) (PR #210), [`docs/handoff/2026-12-24-design-system-one-red-token.md`](../handoff/2026-12-24-design-system-one-red-token.md) (PR #212), [`docs/handoff/2026-12-24-design-system-critical-reset-layer.md`](../handoff/2026-12-24-design-system-critical-reset-layer.md) (PR #214), [`docs/handoff/2026-12-26-design-system-phase-1-codemod.md`](../handoff/2026-12-26-design-system-phase-1-codemod.md) (PR #221).

**Palette correction, 24 December 2026 (owner ruling, one red token):** every existing URAL brand colour stays and there is exactly one red token, `--color-brand-red: #CE1124`, used for shapes and text at 24px and above only. The four derived red variants from the Phase 0 foundation (`brand-red-dark`, `brand-red-ink`, `brand-red-soft`, `brand-red-on-navy`) were removed from `src/index.css` and every consumer; this file, `DESIGN.md` and the strategy are amended in place.

**Cascade fix, 24 December 2026 (critical reset layer):** the inline critical-CSS universal reset in `index.html` now sits inside `@layer base`. Previously unlayered, its `border-width:0` and `border-color:currentColor` outranked Tailwind v4 utilities in `@layer utilities`, so `.border*` widths computed to `0px` and border colours to `currentColor`. Primitives and existing public-page borders now render as written; no token or primitive colours changed.

**Phase 1 codemod, 26 December 2026 (the floor and the rhythms):** 442 sub-12px arbitrary text utilities became `text-xs` (with `--text-xs--line-height: 1.5` in `@theme`), 107 `transition-all` uses became named transitions at ≤200ms, 990 legacy radius classes/variables moved to the 6/10/12/16/24/pill tokens and the legacy `:root --radius-*` declarations were removed. Converted labels are sentence case with tracking 0; the two page eyebrows and the QuickAnswer label keep the 12/600/0.12em uppercase step. The repo-wide floor/motion/radius gates are now blocking in `verify:build` (683 checks passed). No `src/components/ui/` primitive is adopted by a public page yet. Record: [`docs/handoff/2026-12-26-design-system-phase-1-codemod.md`](../handoff/2026-12-26-design-system-phase-1-codemod.md).

The contract is [`DESIGN.md`](../../DESIGN.md). The audit is
[`10-deep-audit-2026-12-24.md`](10-deep-audit-2026-12-24.md); the strategy and phase
order are [`11-design-strategy-2026-12-24.md`](11-design-strategy-2026-12-24.md).
This file is the file-by-file bridge between the contract and the code.

## 1. What this foundation adds

### 1.1 Tokens — `src/index.css`

All additive. Nothing already consumed by a public page changes value.

| Layer | Where | Added / kept |
|---|---|---|
| Shape | `@theme` | `--radius-chip: 6px`, `--radius-control: 10px`, `--radius-action: 12px`, `--radius-card: 16px`, `--radius-panel: 24px`, `--radius-pill: 9999px` → utilities `rounded-chip`, `rounded-control`, `rounded-action`, `rounded-card`, `rounded-panel`, `rounded-pill`. |
| Elevation | `@theme` | `--shadow-card: 0 1px 2px rgba(11, 20, 38, 0.05)`, `--shadow-float: 0 12px 32px rgba(11, 20, 38, 0.10)` → `shadow-card`, `shadow-float`. Flat has no token. The three-shadow limit. |
| Easing | `@theme` | `--ease-out-soft: cubic-bezier(0.16, 1, 0.3, 1)` → `ease-out-soft`. |
| Motion | `:root` | `--motion-fast: 150ms`, `--motion-base: 200ms` (plain custom properties: `--duration-*` is not a Tailwind namespace). |
| Section rhythm | `:root` + `@media (max-width: 767px)` | Existing `--section-py` (5rem → 3.5rem), `--section-py-sm` (3rem → 2.5rem), `--section-py-lg` (8rem → 5rem). Still zero consumers. |
| Red token | `@theme` | `--color-brand-red: #CE1124` only — shapes and >=24px text (owner ruling, 24 December 2026). The four derived red variants listed in the foundation record were removed. |
| Legacy radius | `:root` | **Resolved in Phase 1 (26 December 2026, PR #221):** the legacy `--radius-sm/md/lg/xl/2xl/full` declarations (including the retired 20px step) were removed from `src/index.css`, and every class/variable consumer moved to the semantic scale (`chip/control/card/panel/pill`). The 6/10/12/16/24/9999px scale is now the only radius scale. |

### 1.2 Shared primitives — `src/components/ui/`

| Component | File | DESIGN.md section | Key props / behaviour |
|---|---|---|---|
| `Button`, `buttonClassName` | `Button.tsx` | Buttons | `variant: primary \| secondary \| text`; `tone: light \| navy`; `block`. Primary: gold fill, navy text, `rounded-action`, 48px desktop / 44px mobile, float shadow on hover, gold-dark pressed, gold-dark focus ring. Secondary: outlined, `rounded-control`, 44px; navy tone uses `white/10` + `white/30`. Text: 44px tap target, no fill. |
| `Badge` | `Badge.tsx` | Chips / Badges | `tone: gold \| neutral \| navy`; `uppercase` adds `0.12em`. `rounded-full`, 12px/600. |
| `Card`, `CardMeta`, `CardTitle`, `CardExcerpt` | `Card.tsx` | Cards / Containers | `size: card \| panel` (16px / 24px); `interactive` adds the 2px lift + `shadow-float`; title and excerpt clamp to two lines; meta is 12px sentence case. |
| `FilterTabs` | `FilterTabs.tsx` | FilterTabs | `tabs: { id, label, count? }[]`, `activeId`, `onChange`, `label`, `panelId`, `idPrefix`, `mainNav`, `moreLabel`. `role=tablist` / `role=tab` with `aria-selected` and `aria-controls`; roving `tabIndex`; ArrowLeft/Right wrap, Home/End; 36px (40px `mainNav`) tabs, 13px/600; 32px edge fades and a 32px "More topics" chevron on `(hover: hover) and (pointer: fine)`; touch gets fades + `scroll-snap-type: x proximity`. |
| `CheckedStamp`, `hasCheckedStampData` | `CheckedStamp.tsx` | The Checked Stamp | `updatedAt` (required to render), `sourceCount`, `sources`, `sourceHref`, `tone`, `locale: en \| bn`. 28px square, 1.5px border, 14px St George cross; 12px/600 line. Red only on the square border and cross (navy tone: gold border, red cross, ivory text). `sources` → button with `aria-expanded`; `sourceHref` → anchor; neither → static span. |
| `DeadlineStrip` | `DeadlineStrip.tsx` | Deadline strip | `icon` override; `bg-bg-subtle` surface, 2px `brand-red` top rule, `brand-red` calendar mark, navy 14px/600 text. |
| `CrossRule` | `CrossRule.tsx` | Cross Rule and Next step | `tone: light \| navy`; 1px hairline broken by a 14px red cross (two spans, no surface mask); `aria-hidden`. |
| `Accordion` | `Accordion.tsx` | FAQ / Callouts | `items: { id, question, answer }[]`, optional `groupName` → HTML `name` for exclusive accordions where supported; native `<details>/<summary>`; 48px summary. |
| `DataTable` | `DataTable.tsx` | Tables | `caption`, `hideCaption`, `className`; wraps the `.ural-table` defaults; horizontal scroll on narrow screens. |

`src/components/ui/index.ts` is the barrel; the catalogue imports only from it.

### 1.3 Shared CSS — `src/styles/ui.css`

Imported from `src/index.css` right after the other style imports. Only what utilities
cannot express:

- `.ural-prose-link` — navy text (`brand-navy`), 500, red underline (`brand-red`) 1.5px at
  4px offset, 2px on hover/active, gold-dark focus ring. Visited stays navy with the red
  underline. Red is the underline (a shape), never the text.
- `.ural-filter-tabs__scroller`, `__tab`, `__fade` (`--left` / `--right`), `__more` — hidden
  scrollbar, touch proximity snap, 32px fades to `surface-soft`, chevron display only on
  hover-capable fine pointers.
- `.ural-accordion__item`, `__summary`, `__mark` — marker reset, 48px target, gold-dark
  focus ring, plus mark rotates 45° when open.
- `.ural-table-wrap`, `.ural-table` — table defaults: 12px/600 head on `bg-bg-subtle`,
  1px hairlines, cell padding, top-aligned cells, top caption.
- Reduced-motion block removes the transitions on `.ural-prose-link` and
  `.ural-accordion__mark`.

No raw hex; every value is `var(--color-…)`, `var(--radius-…)`, `var(--motion-…)` or
`var(--ease-out-soft)`.

### 1.4 Living catalogue — `src/components/DesignCatalogue.tsx`

- Opened from any page with `?admin&design` (for example `/tools?admin&design`).
  `getRouteDetails` in `src/App.tsx` computes
  `designCatalogue = isAdmin && searchParams.has("design")`; the component is
  `React.lazy`-imported and rendered inside `React.Suspense` only when both are true.
- Full-screen overlay (`fixed inset-0 z-[80]`), `data-design-catalogue` marker, Escape or
  "Close catalogue" removes `design` from the URL and unmounts.
- Shows: colour tokens, type scale, radius steps, card/float shadows, motions tokens,
  Buttons (light + navy), Badges, Cards, FilterTabs (interactive, in a narrow box so the
  overflow affordance is visible), CheckedStamp (light/navy, anchor/button/data-rule),
  DeadlineStrip, CrossRule + Next step, Accordion, DataTable, prose link.
- Not a route; no new entry in `route-baseline`, no sitemap or site-search-index entry, no
  prerendered HTML. It ships as its own lazy `dist/assets/DesignCatalogue-*.js` chunk.

### 1.5 Guards — `scripts/verify-build.ts`

"Design system v2: token layer, code layer and catalogue guards" (before the final Report
block) checks:

1. All design-system v2 token declarations are present in `src/index.css` (single red
   token, radius, shadow, easing, motion, section rhythm including mobile values), and
   the red token is `--color-brand-red: #CE1124` only — no derived red variant appears
   anywhere in `src/`.
2. No legacy `:root` `--radius-sm/md/lg/xl/2xl/3xl/full` declarations remain in `src/index.css`; the 6/10/12/16/24/pill semantic scale is the only radius scale (Phase 1 guard, was "legacy radius values unchanged").
3. `src/components/ui/` contains the ten expected files.
4. `src/styles/ui.css` carries the prose-link, filter-tab, accordion and table classes
   and never uses `brand-red` as a text colour.
5. Every `src/components/ui/*.tsx` has no raw hex, no `transition-all`, no thick coloured
   `border-l`/`border-r`, and no `text-[Npx]` below 12px.
6. `CheckedStamp` keeps its data rule in source (`if (!updatedAt) return null`,
   `sourceCount > 0`, `aria-expanded`) and `FilterTabs` keeps tab semantics, edge fade and
   overflow control.
7. `DesignCatalogue` stays lazy and gated behind `isAdmin + ?design`, ships as exactly one
   `DesignCatalogue-*.js` chunk, and its marker appears in none of the built HTML/XML files
   or `dist/site-search-index.json`.
8. The built CSS emits `.rounded-chip|control|action|card|panel|pill`, `.shadow-card`,
   `.shadow-float`, `.ease-out-soft` and the `--ease-out-soft` / `--motion-fast` /
   `--motion-base` variables.
9. The inline critical-CSS first `<style>` block in `index.html` contains exactly one
   universal reset and that reset sits inside `@layer base` (an unlayered
   `border-width:0` would zero every Tailwind v4 border utility).
10. **Phase 1 guards (blocking since 26 December 2026, PR #221):** `@theme` declares
    `--text-xs--line-height: 1.5`; a repo-wide scan of `src/` and `scripts/prerender.ts`
    (comment-only lines stripped) finds 0 sub-12px arbitrary text utilities, 0
    `transition-all` and 0 legacy radius classes or `var(--radius-*)`; and the QuickAnswer
    label uses the Meta step (`text-xs`, `font-semibold`, `uppercase`,
    `tracking-[0.12em]`).

**Resolved in Phase 1 (26 December 2026, PR #221):** the repo-wide 12px floor and
`transition-all` bans are now **blocking**. Before the codemod the source held 442
arbitrary sub-12px usages and 107 code `transition-all` usages outside
`src/components/ui/`; the codemod removed them and `verify:build` (683 checks) fails on any
regression. The legacy `:root --radius-*` declarations are gone as well.

## 2. Data rules kept in code

- **Checked Stamp:** `updatedAt` missing or unparseable → component renders `null`. The
  date is formatted in UTC with `Intl.DateTimeFormat` (`en-GB` / `bn-BD`) so a `YYYY-MM-DD`
  string cannot shift a day. `sourceCount` is shown only when it is a finite number above
  zero; singular/plural is handled in English and Bengali. Callers must pass the page's
  real `updatedAt` and reference count — no derived or placeholder dates.
- **FilterTabs:** never shrinks a label to fit and never wraps to two rows (the scroller is
  `overflow-x: auto` with `shrink-0` tabs). Surfaces with more than six tabs that cannot fit
  at 390px use a select instead; that decision is made at adoption time.
- **Red:** one token only (`brand-red #CE1124`), used for shapes and >=24px text. No
  primitive uses red as small text on any surface or red on gold. `CheckedStamp`'s
  square border and cross are red shapes (navy tone: gold border, red cross, ivory
  text); the `CrossRule` cross and `DeadlineStrip` top rule plus calendar mark are red
  shapes beside navy text; the prose link is navy text with a red underline.

## 3. What this foundation does NOT do

- **No public page is restyled.** `FilterTabs` is not yet on `/blog`, `/experiences` or
  Travel Essentials; no `CheckedStamp` has been placed; the header and consent-sheet
  layout are untouched. That is Phase 2/3.
- **No repo-wide codemod.** Sub-12px classes, `transition-all`, radius normalisation and
  section-rhythm adoption are Phase 1. *(Resolved 26 December 2026: the Phase 1 codemod
  landed in PR #221 — floor, named transitions and radius scale are done and guarded;
  section-rhythm tokens still have zero consumers. See
  [`docs/handoff/2026-12-26-design-system-phase-1-codemod.md`](../handoff/2026-12-26-design-system-phase-1-codemod.md).)*
- **No blog bodies, FAQ, accordion or tables touched.** The blog-body pass (FAQ accordion
  adoption, styled tables, run-on/pipe parsing, photo heroes) waits for the content
  upgrade to land; `Accordion` and `DataTable` are ready for it.
- **No copy pass, no new facts, no number or price edits**, no partner data, disclaimers or
  consent text changed. `src/data/blogContent.ts`, `bengaliContent.ts` and
  `content/blog/*.md` are untouched.
- **Not deployed.** Deployment needs the owner's separate explicit approval. `docs/growth/*`
  working-tree changes are the owner's and are never staged or reverted.

## 4. Adoption sequence (next PRs)

1. **Landed 26 December 2026 (PR #221, `1225295`) — Phase 1 codemod (no visible layout
   redesign):** sub-12px → `text-xs` and sentence case, `transition-all` → named
   properties ≤200ms, radius classes to the 6/10/12/16/24/pill scale, QuickAnswer label
   to Meta; the repo-wide sub-12px, named-motion and radius guards are now blocking.
   Record: [`docs/handoff/2026-12-26-design-system-phase-1-codemod.md`](../handoff/2026-12-26-design-system-phase-1-codemod.md).
2. **PR 3 — Phase 2/3 surfaces (after visual sign-off on red/gold devices):** FilterTabs in
   `BlogIndexRouteView` (9 tabs), `ExperiencesPage` (two strips) and `TravelEssentials`;
   CheckedStamp where real `updatedAt` + reference count exist; header demotion of Email
   Updates; consent sheet not overlapping hero CTAs; 116px sticky header.
3. **After the content upgrade lands:** blog-body pass — FAQ accordion adoption via
   `Accordion`, styled tables via `DataTable`, run-on block and inline-pipe row parsing in
   prerender, blog photo heroes and mid-page moments.

## 5. Gate commands

Every step must pass, with exit 0, before it is reported as done:

```
npm run lint
npm run build
npm run verify:build
```

The merge record for this foundation lands separately in `docs/handoff/` with its own
"what this does NOT authorise" section, matching the Phase 0 record.
