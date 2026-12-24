# Design system v2 — palette correction: one red token (24 December 2026)

Status: **merged to `main` (PR #212). Token, primitive, catalogue, guard and doc correction; no public page is restyled and nothing is deployed.**
This is the record of what landed and what it does not authorise. Deployment still needs the owner's separate explicit approval (`AGENTS.md`).

## 1. Merge facts

| Item | Value |
|---|---|
| Pull request | #212, head `design/one-red-token` → base `main` |
| Merged at | 2026-12-24T04:03:35Z (24 Dec 2026, Dhaka) |
| Merge commit | `b04de61` |
| Branch commit | `6faf1cb` — "Palette correction: one red token (brand-red #CE1124) for shapes and >=24px text" |
| Files changed | 11 (+161 / −119) — `DESIGN.md`, `docs/design/11-design-strategy-2026-12-24.md`, `docs/design/12-design-system-code-layer.md`, `docs/design/README.md`, `scripts/verify-build.ts`, `src/index.css`, `src/styles/ui.css`, `src/components/DesignCatalogue.tsx`, `src/components/ui/CheckedStamp.tsx`, `src/components/ui/DeadlineStrip.tsx`, `src/components/ui/CrossRule.tsx` |
| CI | `Type-check, build and verify prerender output` pass (1m47s); `Cloudflare Pages` pass |

## 2. Owner ruling implemented

The owner's ruling of 24 December 2026: keep every existing URAL brand colour (including `brand-gold-dark` and `brand-gold-ink`), add only **one** red token — `brand-red #CE1124` (St George's red) — and use it for **shapes and text at 24px and above only**. Remove the four derived red variants.

### 2.1 Tokens

- Kept: `--color-brand-red: #CE1124` in `src/index.css` `@theme` (the only red token).
- Removed: `--color-brand-red-dark`, `--color-brand-red-ink`, `--color-brand-red-soft`, `--color-brand-red-on-navy`.
- Contrast unchanged: `#CE1124` = 5.63:1 white / 4.99:1 ivory / 3.27:1 navy (the shape use on navy clears the 3:1 non-text bar).

### 2.2 Primitives and shared CSS

- `CheckedStamp`: square border and 14px cross use `brand-red`; the light-tone line is navy (`text-text-primary`). Navy tone keeps the gold border, uses the same `brand-red` cross and an ivory line.
- `DeadlineStrip`: `bg-bg-subtle` surface, 2px `brand-red` top rule, `brand-red` calendar mark, navy (`text-text-primary`) 14px/600 text.
- `CrossRule`: `brand-red` cross on both light and navy tones.
- `.ural-prose-link`: navy text (`brand-navy`), red underline (`text-decoration-color: var(--color-brand-red)`, 1.5px at 4px offset, 2px on hover/active); visited stays navy; transition names `text-decoration-thickness`; gold-dark focus ring unchanged. Red stays a shape (the underline), never the text.
- `DesignCatalogue`: colour section lists 9 brand tokens (single red row); colour, DeadlineStrip and prose-link notes updated.

### 2.3 Guards (`scripts/verify-build.ts`)

- `requiredTokens` now requires `--color-brand-red: #CE1124` only (18 token declarations in total).
- New guard: `--color-brand-red` is the only red declaration in `src/index.css` and no `brand-red-dark|ink|soft|on-navy` reference exists anywhere in `src/`.
- New guard: `src/styles/ui.css` never uses `brand-red` as a text colour (underline and shapes only).
- Total `verify:build` checks: 677 (was 675).

### 2.4 Docs

- `DESIGN.md`: front matter, Secondary/Red, Named Rules ("The Red Shape Rule" replaces "The Red Ink Rule"; the Red Pen Rule is now navy text with the red underline), Checked Stamp, Deadline strip, input error state, Prose links, "System in code" table and guards, Do's and Don'ts.
- `docs/design/11-design-strategy-2026-12-24.md`: owner-ruling note at the top and amended § 3.2–3.4, § 6.4 and § 6.5.
- `docs/design/12-design-system-code-layer.md`: red token row, primitive rows, `ui.css` bullet, guard list, data rules, palette-correction note.
- `docs/design/README.md`: Status entry.
- The two earlier handoff records (`2026-12-24-design-system-v2.md`, `2026-12-24-design-system-foundation.md`) carry a dated amendment note pointing here; their five-token references are the Phase 0 state at merge.

## 3. Verification

| Gate | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run build` | exit 0 — 185 English + 175 Bengali canonical routes prerendered |
| `npm run verify:build` | exit 0 — **all 677 checks passed**; 360 built routes match the baseline |
| GitHub CI — `Type-check, build and verify prerender output` | pass (1m47s) |
| GitHub CI — `Cloudflare Pages` | pass |

Built output: zero `brand-red-(dark|ink|soft|on-navy)` occurrences in built CSS. The catalogue at `/tools?admin&design` lists 9 brand swatches; computed colours are `#CE1124` for the stamp square border and cross, the deadline top rule and calendar mark and the prose-link underline, navy/ivory for text, and gold for the navy-tone stamp border.

**Pre-existing issue observed, not changed by PR #212:** the inline critical-CSS reset in `index.html` (`*,::before,::after{border-width:0;border-style:solid;border-color:currentColor}`, unlayered) overrides Tailwind v4 border utilities, which live in `@layer utilities`. In the browser, `.border*` utility widths compute to `0px` until that reset conflict is fixed. It is not caused by this palette change and is not repaired here. **Resolved in the follow-up cascade fix (PR #214, `d4e0e8a`):** the reset now sits inside `@layer base`; record: [`2026-12-24-design-system-critical-reset-layer.md`](2026-12-24-design-system-critical-reset-layer.md).

## 4. What this record does NOT authorise

- **No deployment.** A deploy needs the owner's separate explicit approval.
- **No public page is restyled.** No public page consumes the primitives; the palette change lives in tokens, primitives, catalogue, guards and docs.
- **No Phase 1 codemod.** The 442 sub-12px and 111 `transition-all` usages outside `src/components/ui/` remain; those gates are still non-blocking; legacy radii are untouched.
- **No blog-body, FAQ, table, copy, fact, price, partner data or consent change.** `src/data/*`, `content/blog/*` and the owner's dirty `docs/growth/*` are untouched.
- **No fix of the pre-existing critical-CSS border reset** (see § 3); that is a separate cascade issue (fixed separately in PR #214: [`2026-12-24-design-system-critical-reset-layer.md`](2026-12-24-design-system-critical-reset-layer.md)).
- **No visual sign-off is given by this merge.** The red/gold direction and the Checked Stamp still await the owner's eye; PR 3 surfaces remain gated on it.
- **It does not approve Phases 1–4 as a whole.** Each later phase is its own branch with its own `lint` + `build` + `verify:build` gate.

## 5. Next step

1. **Phase 1 codemod:** sub-12px → `text-xs` (12px/600), sentence case, tracking 0; `transition-all` → named properties ≤200ms; radius classes to the new scale; QuickAnswer label to the Meta step; then flip the repo-wide sub-12px and `transition-all` guards to blocking.
2. **PR 3 — surfaces** (after owner visual sign-off): FilterTabs adoption, CheckedStamp placement, header/consent updates.
3. **After the content upgrade lands:** blog-body pass — FAQ accordion via `Accordion`, styled tables via `DataTable`, run-on/pipe parsing, photo heroes.

Plan and adoption sequence stay in `docs/design/12-design-system-code-layer.md` § 4 and the strategy § 11; nothing here authorises them by itself.
