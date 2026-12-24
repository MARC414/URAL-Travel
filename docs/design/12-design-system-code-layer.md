# Design system v2 — code layer (foundation)

Status: **merged to `main` (PR #210, `a44140e`) — code layer only; no public page is restyled and nothing is deployed.** Deployment needs the owner's separate explicit approval (`AGENTS.md`). Merge record: [`docs/handoff/2026-12-24-design-system-foundation.md`](../handoff/2026-12-24-design-system-foundation.md).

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
| Red family | `@theme` | Kept from Phase 0: `--color-brand-red`, `--color-brand-red-dark`, `--color-brand-red-ink`, `--color-brand-red-soft`, `--color-brand-red-on-navy`. |
| Legacy radius | `:root` | `--radius-sm/md/lg/xl/2xl/full` values are **unchanged**. Changing them is visible and belongs to the Phase 1 codemod. |

### 1.2 Shared primitives — `src/components/ui/`

| Component | File | DESIGN.md section | Key props / behaviour |
|---|---|---|---|
| `Button`, `buttonClassName` | `Button.tsx` | Buttons | `variant: primary \| secondary \| text`; `tone: light \| navy`; `block`. Primary: gold fill, navy text, `rounded-action`, 48px desktop / 44px mobile, float shadow on hover, gold-dark pressed, gold-dark focus ring. Secondary: outlined, `rounded-control`, 44px; navy tone uses `white/10` + `white/30`. Text: 44px tap target, no fill. |
| `Badge` | `Badge.tsx` | Chips / Badges | `tone: gold \| neutral \| navy`; `uppercase` adds `0.12em`. `rounded-full`, 12px/600. |
| `Card`, `CardMeta`, `CardTitle`, `CardExcerpt` | `Card.tsx` | Cards / Containers | `size: card \| panel` (16px / 24px); `interactive` adds the 2px lift + `shadow-float`; title and excerpt clamp to two lines; meta is 12px sentence case. |
| `FilterTabs` | `FilterTabs.tsx` | FilterTabs | `tabs: { id, label, count? }[]`, `activeId`, `onChange`, `label`, `panelId`, `idPrefix`, `mainNav`, `moreLabel`. `role=tablist` / `role=tab` with `aria-selected` and `aria-controls`; roving `tabIndex`; ArrowLeft/Right wrap, Home/End; 36px (40px `mainNav`) tabs, 13px/600; 32px edge fades and a 32px "More topics" chevron on `(hover: hover) and (pointer: fine)`; touch gets fades + `scroll-snap-type: x proximity`. |
| `CheckedStamp`, `hasCheckedStampData` | `CheckedStamp.tsx` | The Checked Stamp | `updatedAt` (required to render), `sourceCount`, `sources`, `sourceHref`, `tone`, `locale: en \| bn`. 28px square, 1.5px border, 14px St George cross; 12px/600 line. `sources` → button with `aria-expanded`; `sourceHref` → anchor; neither → static span. |
| `DeadlineStrip` | `DeadlineStrip.tsx` | Deadline strip | `icon` override; `red-soft`, 2px red top rule, calendar mark, `red-ink` 14px/600. |
| `CrossRule` | `CrossRule.tsx` | Cross Rule and Next step | `tone: light \| navy`; 1px hairline broken by a 14px red cross (two spans, no surface mask); `aria-hidden`. |
| `Accordion` | `Accordion.tsx` | FAQ / Callouts | `items: { id, question, answer }[]`, optional `groupName` → HTML `name` for exclusive accordions where supported; native `<details>/<summary>`; 48px summary. |
| `DataTable` | `DataTable.tsx` | Tables | `caption`, `hideCaption`, `className`; wraps the `.ural-table` defaults; horizontal scroll on narrow screens. |

`src/components/ui/index.ts` is the barrel; the catalogue imports only from it.

### 1.3 Shared CSS — `src/styles/ui.css`

Imported from `src/index.css` right after the other style imports. Only what utilities
cannot express:

- `.ural-prose-link` — `brand-red-ink`, 500, 1.5px underline at 4px offset, 2px on hover,
  hover/active `red-dark`, gold-dark focus ring. Visited stays red.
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

1. All design-system v2 token declarations are present in `src/index.css` (red family,
   radius, shadow, easing, motion, section rhythm including mobile values).
2. The legacy `:root` radius values are unchanged.
3. `src/components/ui/` contains the ten expected files.
4. `src/styles/ui.css` carries the prose-link, filter-tab, accordion and table classes.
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

**Not blocking yet:** the repo-wide 12px floor and `transition-all` bans. The source still
holds 442 arbitrary sub-12px usages and 111 `transition-all` usages outside
`src/components/ui/`; flipping those gates now would fail the build without a codemod.
They flip to blocking in Phase 1.

## 2. Data rules kept in code

- **Checked Stamp:** `updatedAt` missing or unparseable → component renders `null`. The
  date is formatted in UTC with `Intl.DateTimeFormat` (`en-GB` / `bn-BD`) so a `YYYY-MM-DD`
  string cannot shift a day. `sourceCount` is shown only when it is a finite number above
  zero; singular/plural is handled in English and Bengali. Callers must pass the page's
  real `updatedAt` and reference count — no derived or placeholder dates.
- **FilterTabs:** never shrinks a label to fit and never wraps to two rows (the scroller is
  `overflow-x: auto` with `shrink-0` tabs). Surfaces with more than six tabs that cannot fit
  at 390px use a select instead; that decision is made at adoption time.
- **Red:** no primitive uses red on gold, gold on red, or raw `--color-brand-red` as small
  text. `DeadlineStrip` and the stamp use `red-ink` / `red-on-navy` for text; the cross mark
  and the stamp square are shapes.

## 3. What this foundation does NOT do

- **No public page is restyled.** `FilterTabs` is not yet on `/blog`, `/experiences` or
  Travel Essentials; no `CheckedStamp` has been placed; the header and consent-sheet
  layout are untouched. That is Phase 2/3.
- **No repo-wide codemod.** Sub-12px classes, `transition-all`, radius normalisation and
  section-rhythm adoption are Phase 1 and remain non-blocking.
- **No blog bodies, FAQ, accordion or tables touched.** The blog-body pass (FAQ accordion
  adoption, styled tables, run-on/pipe parsing, photo heroes) waits for the content
  upgrade to land; `Accordion` and `DataTable` are ready for it.
- **No copy pass, no new facts, no number or price edits**, no partner data, disclaimers or
  consent text changed. `src/data/blogContent.ts`, `bengaliContent.ts` and
  `content/blog/*.md` are untouched.
- **Not deployed.** Deployment needs the owner's separate explicit approval. `docs/growth/*`
  working-tree changes are the owner's and are never staged or reverted.

## 4. Adoption sequence (next PRs)

1. **PR 2 — Phase 1 codemod (no visible layout redesign):** sub-12px → `text-xs` and
   sentence case, `transition-all` → named properties ≤200ms, radius classes to the
   6/10/12/16/24/pill scale, QuickAnswer label to Meta; then flip the repo-wide sub-12px
   and `transition-all` guards to blocking.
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
