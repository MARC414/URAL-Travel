# URAL — Current Baseline & Strategy Index

**Current direction, updated 6 November 2026:** **international travel intelligence, with Bangladesh as the home market and priority.** Display currency follows the reader's origin (BDT for a Dhaka departure, USD otherwise); tools are named by function; no surface addresses a single passport as its only reader. Bangladeshi readers keep every advantage — BDT default, endorsement/NOC/DAC/bKash guidance unchanged. Umrah remains the initial commercial/content learning cycle; Fard Hajj remains a distinct, linked topic. The standing commitments and the **Number rule** ("every published money figure carries a date and a source, or it does not render") are in [PRODUCT.md](PRODUCT.md). Europe/rail, comparison engines, additional languages and a domain change remain **unapproved**.

**Publication rule updated 2 November 2026:** the freeze on new articles is replaced by [Publication Standard v2](docs/growth/11-PUBLICATION-STANDARD-V2.md) — new URLs permitted, gated by seven tests, with the weekly cap removed (owner decision, 12 November 2026).

**Current phase, updated 26 October 2026:** the owner requested a consolidated content-optimization standard and an existing-content social production strategy using corrected historical GSC evidence and early new-domain signals. The resulting guide and proposed programme are linked below. Article rewrites, site repairs and live publication still require the relevant owner task; a draft calendar is not a published campaign.

## Reader questions (7 November 2026)

[**WhatsApp Answer Desk**](docs/growth/WHATSAPP-ANSWER-DESK.md) — the procedure for answering reader questions with
AI as a drafting assistant, verifying every answer against the official authority, and sending nothing until it is
checked. Paired with [**WHATSAPP-QUESTION-LOG.md**](docs/growth/WHATSAPP-QUESTION-LOG.md), which collects the real
questions and becomes the content queue. This replaces the planned on-site AI helper (WP8, cancelled 7 November 2026).

## Current plan (6 November 2026)

### International expansion — corrected proposal and technical handoff, 22 November 2026

The owner requested an international-facing direction, preserved Bangladesh expertise and existing
public URLs, with UK growth as a focused expansion rather than a UK-only rewrite. Start with the
[**master implementation plan**](docs/superpowers/plans/2026-11-22-international-expansion-master.md)
and [**corrected design**](docs/superpowers/specs/2026-11-22-international-expansion-design.md).
Readiness, foundation and growth/pilot companions break the proposal into 24 bounded tasks.

**Landed 24 November 2026:** the foundation slice (F01–F09) is integrated in `main`; its scope,
limitations and evidence are in the [release summary](docs/handoff/2026-11-24-international-release-summary.md).
The readiness (R) and growth/pilot (G) companions are separate, still-open work; landing this slice does
not approve later content, acquisition, language or deployment work.

[**Review-only instructions**](URAL-INTERNATIONAL-PLAN-REVIEW-INSTRUCTIONS.md) retain the two open
handoff refinements: release-manifest lifecycle and acquisition attribution acceptance.
[**Next implementation-and-authoring prompt**](URAL-INTERNATIONAL-IMPLEMENTATION-START.md) switches
the recipient from review to a bounded start. **Owner correction:** that same AI also researches and
writes the approved articles, homepage/hub/FAQ copy and Bengali translations; the earlier separate-
writer restriction is withdrawn. The prompt directs qualified A-D plan corrections before code.
Missing evidence is not replaced by publishable placeholders; publication/deployment remain gated.

**Authority:** the owner authorised this documentation-only commit/push to main using
`[CF-Pages-Skip]`, not application implementation in this publishing session or production UI release.
The detailed content/deployment gates remain; `/uk`, articles, account changes and communications are
separately scoped. The earlier 22 November drafts are withdrawn behind historical pointers.

**Source correction:** fetched upstream already includes the navigation implementation below at
`f782dd7`. The original planning checkout was stale. Do not repeat the archived navigation work or
overwrite the merged header. Reconfirm current source and preserve later contributions before execution.

### Navigation stabilization — local implementation, 19 November 2026

[**Navigation, catalogue clarity and affiliate handoffs — design**](docs/superpowers/specs/2026-11-19-navigation-and-earning-flow-design.md)
records the owner-accepted, brand-preserving direction: visible Home/About links, organized desktop mega menus,
equivalent mobile navigation, clearer roles for Destinations/Things to Do, **all existing URLs unchanged**, and
preserved affiliate doorways. The owner authorized documentation integration and then **native
navigation implementation**, not deployment.
**Visual gate satisfied, 19 November 2026:** the owner approved the local EN/BN desktop/mobile preview,
including **Middle East → Europe & UK → Asia → Americas**. The
[**executed navigation plan**](docs/history/2026-11-19-approved-navigation-plan.md) is archived as a
historical work order. One independent review's two material findings were fixed with passing
regressions; the work passed all 46 CI commands and was merged to `main` as `aeab651` on
19 November 2026. The
[**implementation handoff**](docs/handoff/2026-11-19-approved-navigation-implementation.md) records
source changes, preservation evidence, the static production check and the remaining interactive
checks. Broader catalogue/article/trust repairs are a
separate subproject, not approval inferred from the navbar preview.
[**Earlier preview handoff**](docs/handoff/2026-11-19-navigation-preview-first.md) preserves the resolved
stale-checkout/Pakistan finding as historical context. Future UK/Pakistan visa publication remains separate.

### Existing master-plan reference

[**MASTER PLAN — international positioning, honest tools, live rates, free AI**](docs/MASTER-PLAN-2026-11-06.md)
is the single authoritative plan as of 6 November 2026. It records twelve verified findings (including three live
defects), nine work packages in execution order, the rejected alternatives with reasons, licence constraints and a
verification matrix. **Nothing in it is applied** — each package needs owner go-ahead, and the open decisions are
listed in its Part 8. It consolidates the earlier dated material in
[docs/01-technical-seo-aeo/](docs/01-technical-seo-aeo/PLAN-international-and-tool-audit.md) and
[docs/02-content/2026-11-06-international-planner-proposal-review.md](docs/02-content/2026-11-06-international-planner-proposal-review.md).

## Design system v2 — Phase 0 landed (24 December 2026)

The design audit and strategy are in [`docs/design/`](docs/design/README.md): the
[deep audit](docs/design/10-deep-audit-2026-12-24.md) and the
[strategy](docs/design/11-design-strategy-2026-12-24.md). The landed Phase 0 slice — the
updated `DESIGN.md`, the St George's red tokens in `src/index.css`, and the evidence
folder — was merged to `main` by PR #208 (`4df5e58`). **Docs and tokens only: no page is
restyled, no component exists yet, and nothing is deployed.** The record of the merge,
what it does not authorise and the open visual sign-off question is
[`docs/handoff/2026-12-24-design-system-v2.md`](docs/handoff/2026-12-24-design-system-v2.md).
Phases 1–4 each need their own go-ahead, branch and `lint` + `build` + `verify:build` gate.

## Design system v2 — foundation code layer landed (24 December 2026)

The code layer for the Phase 0 contract is in `main` (PR #210, `a44140e`): additive
shape/elevation/easing/motion tokens in `src/index.css`, the shared primitives in
`src/components/ui/` (`Button`, `Badge`, `Card`, `FilterTabs`, `CheckedStamp`,
`DeadlineStrip`, `CrossRule`, `Accordion`, `DataTable`), shared CSS in `src/styles/ui.css`,
the lazy internal living catalogue (`?admin&design`, e.g. `/tools?admin&design`), the
`verify:build` design-system guards and the `DESIGN.md` "System in code" section.
**Not adopted on any public page yet; the repo-wide 12px floor and `transition-all` gates
are still non-blocking; legacy radii are untouched; nothing is deployed.** Map and adoption
order: [`docs/design/12-design-system-code-layer.md`](docs/design/12-design-system-code-layer.md).
Merge facts, verification, the open visual sign-off and what the merge does not authorise:
[`docs/handoff/2026-12-24-design-system-foundation.md`](docs/handoff/2026-12-24-design-system-foundation.md).

## Design system v2 — palette correction: one red token (24 December 2026)

The owner's one-red-token ruling landed in `main` (PR #212, `b04de61`): every
existing brand colour stays and `brand-red #CE1124` is the only red token, used
for shapes and ≥24px text. The four derived red variants (`brand-red-dark`,
`brand-red-ink`, `brand-red-soft`, `brand-red-on-navy`) were removed from
`src/index.css`, the primitives and `src/styles/ui.css`. The Checked Stamp
square and cross, the Cross Rule and the deadline top rule and calendar mark
stay red shapes; the stamp line, deadline text and prose-link text are navy
(ivory on navy), and the prose link carries a red underline. Guards assert the
single token and that shared CSS never uses it as a text colour. **No public
page is restyled and nothing is deployed.** Record, verification and scope
limits: [`docs/handoff/2026-12-24-design-system-one-red-token.md`](docs/handoff/2026-12-24-design-system-one-red-token.md).

## Design system v2 — critical reset layer fix (24 December 2026)

The unlayered inline critical-CSS universal reset in `index.html` — which outranked
Tailwind v4's `@layer utilities` and zeroed every `.border*` width utility (border-colour
utilities lost to `currentColor`) — now sits inside `@layer base` (PR #214, `d4e0e8a`).
A new `verify:build` guard asserts the single reset stays layered; **all 678 checks
passed**. The Checked Stamp square and cross, the deadline top rule, cards and inputs
now render their intended borders in the browser, and the same fix restores existing
public-page border utilities. **No token, primitive, content or copy change and nothing
is deployed.** Record, verification and scope limits:
[`docs/handoff/2026-12-24-design-system-critical-reset-layer.md`](docs/handoff/2026-12-24-design-system-critical-reset-layer.md).

## Design system v2 — Phase 1 codemod landed (26 December 2026)

The mechanical floor-and-rhythm codemod is in `main` (PR #221, `1225295`): 442 sub-12px
utilities became `text-xs` with a 1.5 line height, 107 `transition-all` uses became named
transitions at ≤200ms, 990 legacy radius classes/variables moved to the 6/10/12/16/24/pill
scale, and the legacy `:root --radius-*` declarations were removed. Converted labels are
sentence case and tracking-free; the two page eyebrows and the QuickAnswer label keep the
12px/600/0.12em uppercase step. The repo-wide 12px-floor, named-motion and radius guards
are now blocking in `verify:build` (**all 683 checks passed**), and 52 mechanical
body-hash changes are recorded in the route manifest. **No page redesign, no copy,
content or partner change and nothing is deployed.** Phases 2+ each need their own
go-ahead; the owner's red/gold and Checked Stamp visual sign-off is still open. Record,
verification and scope limits:
[`docs/handoff/2026-12-26-design-system-phase-1-codemod.md`](docs/handoff/2026-12-26-design-system-phase-1-codemod.md).

## UK-led homepage refinement — review only (26 November 2026)

The owner explicitly does **not** want a massive homepage change. See the
[minimal refinement review record](docs/handoff/2026-11-26-uk-homepage-minimal-refinement-review.md)
for the narrowed proposal: remove duplicated hero elements, repurpose the existing
post-hero strip into useful guide links, and review international empty-field airport
suggestions. Preserve layout, section order, brand, URLs and Bangladesh usefulness.
Broader editorial reordering, UK-hub redesign and promotion execution are deferred.
This is an independent-review entry point, **not implementation or deployment approval**.

## Read order and authority

1. The current owner task defines the permitted scope.
2. [00 — Current audit](00-URAL-CURRENT-AUDIT.md) is the primary diagnostic baseline: the comprehensive 25 October 2026 audit of `4f052a6`, including production and build evidence. Reverify time-sensitive facts when work resumes.
3. [AGENTS.md](AGENTS.md) supplies repository/implementation rules; [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md) retain product and brand constraints.
4. [URAL — Content Optimization Guide](URAL-CONTENT-OPTIMIZATION-GUIDE.md) is the authoritative editorial-method synthesis. The standing acceptance contract retains field-level and build requirements.
5. [URAL — Social Content Ecosystem](URAL-SOCIAL-CONTENT-ECOSYSTEM.md) contains the proposed existing-content programme, inventory, production copy and calendar. Its [search-evidence record](docs/03-social/SEARCH-EVIDENCE.md) supersedes earlier conflicting historical-query lists for this task, while keeping the two properties separate.
6. Use the relevant sector below. Supporting research provides evidence and hypotheses; historical plans never override the current guide or owner task.

## Sector map

| Sector | Entry point | Role |
|---|---|---|
| 00 — Baseline | [Current audit](00-URAL-CURRENT-AUDIT.md) | Current diagnostic reference, with unresolved findings preserved |
| 01 — Technical / SEO / AEO | [Technical references](docs/01-technical-seo-aeo/README.md) | Implementation references, supporting research and historical diagnostics |
| 02 — Content | [Master optimization guide](URAL-CONTENT-OPTIMIZATION-GUIDE.md) · [Supporting references](docs/02-content/README.md) | Reconciled working method, standing acceptance contract, URL/intent map and source evidence |
| 03 — Social media | [Master social ecosystem](URAL-SOCIAL-CONTENT-ECOSYSTEM.md) · [Production files](docs/03-social/README.md) | Existing-content map, proposed eight-week programme and native production drafts; former calendars remain historical |
| 04 — Monetization / affiliate | [Monetization references](docs/04-monetization/README.md) | Affiliate implementation references and qualified research |
| 05 — Future / research | [Future research](docs/05-future-research/README.md) | **FUTURE / NOT CURRENT STRATEGY** |

## Standing contracts and historical material

- The [master optimization guide](URAL-CONTENT-OPTIMIZATION-GUIDE.md) reconciles editorial methods. The [article acceptance standard](docs/growth/10-CONTENT-UPGRADE-STANDARD.md) and [publishing-source instructions](content/blog/README.md) retain implementation requirements; the [evidence workflow](docs/growth/CONTENT-OS.md) and [authoring prompts](docs/growth/AI-WRITING-PROMPTS.md) provide supporting execution detail. They do not select the next task.
- [SEO-KEYWORD-MAP.md](SEO-KEYWORD-MAP.md) preserves existing URL/intent boundaries as supporting hypotheses, not a ranked work queue.
- [docs/growth/](docs/growth/README.md) retains stable contract and evidence paths cited by source code and tests. Its former master index and work queue are archived.
- **Everything in [docs/history/](docs/history/README.md) is historical, never current implementation instruction.** The [25 October archive manifest](docs/history/2026-10-strategy-baseline/README.md) records the exact moves and reasons. Legacy pointer files contain navigation only.

Preserve source evidence and existing live content. Do not revive an old calendar, freeze trigger, domain migration, UK pivot or publishing sprint merely because it appears in a retained document.
