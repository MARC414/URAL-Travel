# Design — URAL Travel Intelligence

This folder holds the design audit and planning artefacts for the URAL site.
It is **plan-only** by default: nothing here deploys or merges without explicit owner approval.

## Precedence (who wins when two rules disagree)

1. `DESIGN.md` (repo root) — the locked visual contract.
2. Impeccable — vendored at `.claude/skills/impeccable` (project-configured, includes the `overused-font` deviation for Inter).
3. Hallmark — external gates, used in **audit mode only** (no themes, no scaffold, no stamp).

Any Hallmark Floor finding that contradicts `DESIGN.md` is waived **on record**, not silently obeyed or dropped.

## Waiver log

| Date | Gate | Reason |
|---|---|---|
| 2026-10-13 | impeccable `overused-font` (Inter) | Inter is self-hosted, subsetted, metric-matched to Noto Sans Bengali via `size-adjust`; load-bearing for bilingual layout. See `DESIGN.md` → Typography. |
| 2026-12-24 | unslop "headings 400–500" | Source Serif 4 section headings and page H1 stay at 700, hero at 800, Inter headings at 600. The editorial voice is the brand; a bold serif at 24–40px reads as a masthead. Black (900) is retired on desktop headings. See `docs/design/11-design-strategy-2026-12-24.md` § 4.5. |
| 2026-12-24 | unslop "letter-spacing 0 under 16px" (partly waived) | Kept: tracking is 0 below 16px. The single page eyebrow keeps `0.12em` (existing owner rule, `07-labels.md`); it is capped at **one per page**, not per section. |
| (planned) | Hallmark Floor 13 (~80 words/screen) | Does not apply to Read-mode pages (long-form guides). Enforced on Persuade/Operate surfaces only. |
| (planned) | Hallmark Floor 12/44b (hero fits 1280×800) | Homepage hero is excluded from redesign by owner decision. Applies to money-page heroes only. |

## Scope
- Hero of the homepage is **excluded** (owner decision, 6 Nov 2026).
- All other pages and sections are in scope.
- Nothing deploys or merges to `main` without explicit owner instruction.

## Status
Tier 0 foundation: steps 1–4 complete (docs created). Step 5 (baseline capture) was completed by the 24 December 2026 deep audit — see `10-deep-audit-2026-12-24.md` and `evidence/2026-12-24/`.

**24 December 2026 — design system v2 (Phase 0, docs + tokens only).** `DESIGN.md` now carries the St George's red family, the 12px type floor, the eight-step scale, the three section-rhythm tokens, the three-shadow limit, the collapsed radius scale, and the new component specs (FilterTabs, Checked Stamp, Cross Rule, Deadline strip, one primary action per screen, prose links). New tokens are in `src/index.css` `@theme`; nothing consumes them until Phase 1. `03-spacing.md` and `04-type-scale.md` are re-measured and superseded where they disagree by `10-deep-audit-2026-12-24.md`. Execution order: `11-design-strategy-2026-12-24.md` § 11. Merge record, scope limits and the open visual sign-off: [`docs/handoff/2026-12-24-design-system-v2.md`](../handoff/2026-12-24-design-system-v2.md).

**24 December 2026 — design system v2 foundation (code layer, not yet adopted).** The shared primitives now exist in `src/components/ui/` (`Button`, `Badge`, `Card`, `FilterTabs`, `CheckedStamp`, `DeadlineStrip`, `CrossRule`, `Accordion`, `DataTable`) with their shared CSS in `src/styles/ui.css`; `src/index.css` adds the shape/elevation/easing tokens and the mobile section-rhythm override. The internal living catalogue is lazy and gated behind `?admin&design` (for example `/tools?admin&design`). `DESIGN.md` has a "System in code" section and `verify:build` has the design-system guards. **No public page is restyled yet**; the repo-wide 12px floor and `transition-all` gates are not blocking until the Phase 1 codemod. Map and adoption sequence: [`12-design-system-code-layer.md`](12-design-system-code-layer.md). Merge record, verification and scope limits: [`docs/handoff/2026-12-24-design-system-foundation.md`](../handoff/2026-12-24-design-system-foundation.md).

**24 December 2026 — palette correction: one red token.** Owner ruling: keep every existing URAL brand colour and add only `brand-red` `#CE1124` (St George's red), used for shapes and text at 24px and above only; the four derived red variants (`brand-red-dark`, `brand-red-ink`, `brand-red-soft`, `brand-red-on-navy`) are removed. `src/index.css`, the primitives, `src/styles/ui.css`, the living catalogue, the guards, `DESIGN.md` and the strategy now carry the single token: the Checked Stamp square and cross, the Cross Rule and the deadline top rule and calendar mark stay red shapes; the stamp line, deadline text and prose-link text are navy (ivory on navy); the prose link carries a red underline. **No public page is restyled and nothing is deployed.** Merge record, verification and scope limits: [`docs/handoff/2026-12-24-design-system-one-red-token.md`](../handoff/2026-12-24-design-system-one-red-token.md).

**24 December 2026 — critical reset layer fix.** The unlayered inline critical-CSS universal reset in `index.html` outranked Tailwind v4's `@layer utilities`, so every `.border*` utility computed to `0px` (and border-colour utilities lost to `currentColor`). The reset now sits inside `@layer base`, and a new `verify:build` guard asserts it stays there (678 checks passed). The Checked Stamp square and cross, deadline top rule, cards and inputs render their borders as specified; existing public-page border utilities are restored too. **No token, primitive, content or copy change and nothing is deployed.** Merge record, verification and scope limits: [`docs/handoff/2026-12-24-design-system-critical-reset-layer.md`](../handoff/2026-12-24-design-system-critical-reset-layer.md).

**26 December 2026 — design system v2 Phase 1 codemod (the floor and the rhythms).** The mechanical codemod landed in `main` (PR #221, `1225295`): 442 sub-12px arbitrary text utilities → `text-xs` with `--text-xs--line-height: 1.5`; 107 `transition-all` → named properties at ≤200ms; 990 legacy radius classes/variables → the 6/10/12/16/24/pill scale and the legacy `:root --radius-*` declarations removed. Converted labels are sentence case and tracking-free; the two page eyebrows and the QuickAnswer label keep the 12/600/0.12em uppercase step. The repo-wide 12px-floor, named-motion and radius guards are now blocking in `verify:build` (**all 683 checks passed**), and 52 mechanical body-hash changes are listed in the route manifest. **No page redesign, no copy, content or partner change and nothing is deployed.** The owner's red/gold direction and Checked Stamp sign-off is still open; Phases 2+ each need their own go-ahead. Merge record, verification and scope limits: [`docs/handoff/2026-12-26-design-system-phase-1-codemod.md`](../handoff/2026-12-26-design-system-phase-1-codemod.md).
