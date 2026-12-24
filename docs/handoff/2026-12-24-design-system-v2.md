# Design system v2 — Phase 0 record (24 December 2026)

Status: **merged to `main` (PR #208). Docs and tokens only; no page is restyled and nothing is deployed.**
This is the record of what landed and what it does not authorise. Deployment still needs the owner's separate explicit approval (`AGENTS.md`).

**Amendment, 24 December 2026 (later the same day):** the owner withdrew the four derived red variants in this record's five-token red family. Only `--color-brand-red: #CE1124` remains, used for shapes and ≥24px text; read the five-token references below as the Phase 0 state at merge. Current rule: [`DESIGN.md`](../../DESIGN.md); amendment record: [`2026-12-24-design-system-one-red-token.md`](2026-12-24-design-system-one-red-token.md).

## 1. Merge facts

| Item | Value |
|---|---|
| Pull request | #208, head `design/design-system-v2` → base `main` |
| Merged at | 2026-12-23T22:53:30Z (24 Dec 2026, Dhaka) |
| Merge commit | `4df5e58` |
| Branch commit | `50522c0` — "Design system v2: add St George red, raise the type floor to 12px, record the deep audit" |
| Files changed | 33 — `DESIGN.md`, `src/index.css`, 5 docs under `docs/design/` (`README`, `03-spacing`, `04-type-scale`, `10-deep-audit-2026-12-24`, `11-design-strategy-2026-12-24`) and 26 evidence files under `docs/design/evidence/2026-12-24/` |

## 2. What is in the repository now

Read in this order:

1. `docs/design/10-deep-audit-2026-12-24.md` — the measured audit of the live site, with its limits stated and the P0–P2 priority list.
2. `docs/design/11-design-strategy-2026-12-24.md` — the Unslop direction, the red/gold system, the type-floor ruling, the copy contract, the page guidance, the skills combined, four phases with gates, and where to run it.
3. `DESIGN.md` — the updated contract (the authoritative visual rules).
4. `docs/design/README.md` — precedence and the waivers recorded on 24 December.
5. `docs/design/evidence/2026-12-24/` — the raw probes (`probe*.js`, `probe*.json`) and four screenshots (`fold-d.png`, `fold-m.png`, `home-desktop.png`, `blog-desktop.png`), moved here from the C: temp folder.

What `DESIGN.md` now says that it did not before:

- **St George's red** `#CE1124` beside gold, with five tokens (`red`, `red-dark`, `red-ink`, `red-soft`, `red-on-navy`), measured contrast per role and the named rules: *Gold highlights; red verifies*, the Red Ink Rule, the Red Pen Rule, the St George Rule.
- **The 12px type floor.** The 11px and 10px micro steps are abolished; eight steps replace the drift; tracking 0 below 16px; uppercase limited to one eyebrow per page; serif headings 700, hero 800.
- **Three section-rhythm tokens** (80/56, 48/40, 128/80) and gaps-do-the-grouping rules, replacing the measured 291–1,888px spread.
- **Three shadows total**, radius scale `6 / 10 / 12 / 16 / 24 / pill`, `transition-all` banned, `rounded-3xl` cards retired.
- **New component specs:** one primary action per screen; FilterTabs (replaces the four clipped strips, with a mandatory edge fade and More control); the Checked Stamp; the Cross Rule and Next step; the deadline strip; red prose links; card clamps.
- New Do/Don't entries, including: no type below 12px, no well-dated "Checked" claim without data, no clipped strip without an affordance.

`src/index.css` gained the five red tokens and `--section-py-lg`, with contrast notes. **Nothing consumes them yet** — the build output is unchanged by those additions.

The two older audits (`03-spacing.md`, `04-type-scale.md`) were re-measured and marked superseded where they disagree; their findings are kept as the 25 November record.

## 3. Verification

| Gate | Result |
|---|---|
| `npm run lint` | exit 0 |
| `npm run build` | exit 0 — 184 EN + 174 BN routes prerendered |
| `npm run verify:build` | exit 1 on the branch — **5 failures, all pre-existing on `origin/main`** at `8f66c9a` |
| `npm run verify:build` on top of PR #207 (`a78b3e6`) | exit 0 |
| `main` CI after #207 merged (`5b780e1`) | success |

The 5 failures at merge time came from the halal-London scheduled post becoming publishable on 24 Dec 2026 (site-search index 137 KB gzip; two category-tab checks; five unflagged official-source domains; route preservation for `/blog/halal-london-city-guide`). They were reproduced on a clean checkout of `origin/main` with none of this branch's changes, and are fixed by PR #207 (#207 merged at 2026-12-23T23:02:49Z, `5b780e1`). They were not caused by, and are not fixed by, this branch.

## 4. What this record does NOT authorise

- **No deployment.** The live site is unchanged by this merge; a deploy needs the owner's separate explicit instruction.
- **No page is restyled.** Phase 1 (the 442 sub-12px swaps, `transition-all`, radius normalisation, the `verify:build` floor assertion) has not started.
- **No component exists yet.** FilterTabs, Checked Stamp, Cross Rule, deadline strip, header changes and photo heroes are specifications in `DESIGN.md`, not code.
- **No copy is edited.** The protected-facts contract in strategy § 7 applies when editorial work starts, under the content gates in `AGENTS.md`.
- **The write-up is a plan, not an approval of Phases 1–4.** Each phase is its own branch and its own `lint` + `build` + `verify:build` gate.

## 5. Open question left for the owner

The audit is measurement-only: the screenshots were captured but not viewed by the auditing session. Before Phase 1 spends a PR on the design, the owner should look at `evidence/2026-12-24/fold-m.png`, `home-desktop.png` and `blog-desktop.png` and confirm the **red-beside-gold direction** (red only as stamp, prose links, one rule) and the **Checked Stamp** form read correctly to the eye. This is the one judgement the audit deliberately did not make.

## 6. Next step

Phase 1a: the 12px floor codemod (172 `text-[10px]`, 271 `text-[11px]`, 3 `text-[11.5px]` in 56 files at `5b780e1`) plus the `verify:build` assertion; then Phase 1b (`transition-all`, radii). Details: strategy § 11. Plan that is not yet done stays in the plan, not here.
