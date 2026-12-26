# Design system v2 — critical reset layer fix (24 December 2026)

Status: **merged to `main` (PR #214). Cascade fix only; no token, primitive or content change and nothing is deployed.**
This is the record of what landed and what it does not authorise. Deployment still needs the owner's separate explicit approval (`AGENTS.md`).

**Resolution, 26 December 2026:** the "Phase 1 codemod" next step named in this record landed in `main` by PR #221 (`1225295`). The 442 sub-12px utilities and the `transition-all` uses outside `src/components/ui/` are gone, the legacy `:root --radius-*` declarations are removed, and the repo-wide 12px-floor, named-motion and radius guards are now blocking (`verify:build`, 683 checks). The statement below that Phase 1 has not happened, and the "442 sub-12px and 111 `transition-all` usages remain / gates still non-blocking" wording, describe the 24 December state and are superseded on those points. See [`2026-12-26-design-system-phase-1-codemod.md`](2026-12-26-design-system-phase-1-codemod.md).

## 1. Merge facts

| Item | Value |
|---|---|
| Pull request | #214, head `fix/critical-reset-layer` → base `main` |
| Merged at | 2026-12-24T04:22:25Z (24 Dec 2026, Dhaka) |
| Merge commit | `d4e0e8a` |
| Branch commit | `b823a36` — "Move the inline critical universal reset into @layer base so Tailwind v4 border utilities apply" |
| Files changed | 2 (+24 / −2) — `index.html`, `scripts/verify-build.ts` |
| CI | `Type-check, build and verify prerender output` pass (1m26s); `Cloudflare Pages` pass |

## 2. The defect

Found while visually checking the palette correction ([PR #212 record](2026-12-24-design-system-one-red-token.md)) in the living catalogue at `/tools?admin&design`.

The inline critical-CSS `<style>` in `index.html` opened with an **unlayered** universal reset:

```css
*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:currentColor}
```

Tailwind v4 emits its utilities inside `@layer utilities`. Unlayered normal declarations outrank every layered declaration regardless of specificity or source order, so this single rule outranked all `.border*` utilities:

- every border width utility (`.border`, `.border-t-2`, `.border-[1.5px]`, `.border-2`, …) computed to `0px`;
- every border-colour utility (`.border-brand-red`, `.border-brand-gold`, `.border-border-default`, …) lost to `border-color: currentColor`.

In the browser the Checked Stamp square, the DeadlineStrip top rule, the Cross Rule hairlines, cards and inputs therefore rendered without borders (only the prose-link underline, a `text-decoration` not a border, was visible). The defect was pre-existing — it affected every Tailwind border utility on the site — and is not caused by the palette change.

## 3. The fix

### 3.1 `index.html`

Wrapped only the universal reset rule in `@layer base` (with a comment explaining the cascade), leaving every other inline critical rule — `html`, `body`, `.hero-bg*`, `h1` — untouched:

```css
@layer base {
  *,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:currentColor}
}
```

Inside `@layer base` the reset keeps its preflight role (zero borders by default) and utilities now override it as intended. The other inline rules were left as they were to keep the change minimal; the inline `h1` rule is still unlayered and can override Tailwind text utilities on `h1` — a separate pre-existing item, not changed here.

### 3.2 `scripts/verify-build.ts`

New guard in the design-system section: reads `index.html`, extracts the first `<style>` block and asserts

- exactly one universal reset (`*,::before,::after{`) exists in it, and
- that reset sits inside `@layer base { … border-width:0 … }`.

Failure message: "design system cascade: the single inline critical universal reset must sit inside @layer base (an unlayered border-width:0 zeroes every Tailwind v4 border utility)". Total `verify:build` checks: 678 (was 677).

## 4. Verification

| Gate | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run build` | exit 0 — 185 English + 175 Bengali canonical routes prerendered |
| `npm run verify:build` | exit 0 — **all 678 checks passed**; 360 built routes match the baseline |
| GitHub CI — `Type-check, build and verify prerender output` | pass (1m26s) |
| GitHub CI — `Cloudflare Pages` | pass |

Browser checks on the built preview with the inline critical `<style>` **active** (not disabled), on `/tools?admin&design`:

- `dist/index.html` carries the reset inside `@layer base`; built CSS has zero `brand-red-(dark|ink|soft|on-navy)` occurrences.
- **CheckedStamp, light tone:** square 1.5px utility (computes 1px at 1× DPR), solid `#CE1124` border, red `#CE1124` cross, navy `#0B1426` 12px text.
- **CheckedStamp, navy tone:** gold `#F6B73C` border, red `#CE1124` cross, ivory `#F5F1E8` 12px text.
- **DeadlineStrip:** 2px solid `#CE1124` top border, `bg-bg-subtle` surface `#FBF9F4`, red `#CE1124` calendar mark, navy `#0B1426` 14px text.
- **Card:** 1px solid `#E2E8F0`; **prose link:** navy text with 1.5px `#CE1124` underline; colour section shows 9 swatches.
- **Public homepage (`/`):** 212 elements compute a non-zero border (previously zeroed by the same reset); `scrollWidth` equals `clientWidth` (no horizontal overflow).

## 5. What this record does NOT authorise

- **No deployment.** A deploy needs the owner's separate explicit approval.
- **No token or palette change.** The single red token `--color-brand-red: #CE1124` and all primitive colours are unchanged; the four derived red variants stay removed.
- **No Phase 1 codemod and no primitive adoption.** The 442 sub-12px and 111 `transition-all` usages outside `src/components/ui/` remain; those gates are still non-blocking; legacy radii are untouched; no public page adopts the primitives.
- **No change to the other inline critical rules.** `html`, `body`, `.hero-bg*` and the unlayered inline `h1` rule were deliberately left untouched; the `h1` override remains a separate known item.
- **No copy, content, FAQ, blog-body, data or partner change.** `src/data/*`, `content/blog/*`, `DESIGN.md`, `docs/design/*` rules and the owner's dirty `docs/growth/*` are untouched.
- **No visual sign-off is given by this merge.** The red/gold direction and the Checked Stamp still await the owner's eye; PR 3 surfaces remain gated on it.
- **It does not approve Phases 1–4 as a whole.** Each later phase is its own branch with its own `lint` + `build` + `verify:build` gate.

## 6. Next step

1. **Owner visual sign-off:** open `/tools?admin&design` (for example `http://localhost:4173/tools?admin&design` on the local preview) and confirm the red/gold direction and Checked Stamp.
2. **Phase 1 codemod:** sub-12px → `text-xs` (12px/600), sentence case, tracking 0; `transition-all` → named properties ≤200ms; radius classes to the new scale; QuickAnswer label to the Meta step; then flip the repo-wide sub-12px and `transition-all` guards to blocking.
3. **PR 3 — surfaces** (after sign-off): FilterTabs adoption, CheckedStamp placement, header/consent updates.
4. **After the content upgrade lands:** blog-body pass — FAQ accordion via `Accordion`, styled tables via `DataTable`, run-on/pipe parsing, photo heroes.

Plan and adoption sequence stay in `docs/design/12-design-system-code-layer.md` § 4 and the strategy § 11; nothing here authorises them by itself.
