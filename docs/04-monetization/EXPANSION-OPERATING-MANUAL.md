# Expansion operating manual — how anyone works on Stage 2

**Lifecycle: CURRENT. Created 2 December 2026.**
**Audience: the owner, any AI tool (Claude, Codex, Gemini, Cursor, Copilot), and any human
contributor. This document is tool-agnostic by design — it describes the work, not the software.**

Read this before touching Stage 2. Read [`STAGE-2-EXPANSION-PLAN.md`](STAGE-2-EXPANSION-PLAN.md)
for what is being built and in what order, and
[`STAGE-2-EXECUTION-REGISTER.md`](STAGE-2-EXECUTION-REGISTER.md) for the calendar, tracking
specification, risk register, rollback procedure and decision log. Read
[`KLOOK-PARTNER-ASSETS.md`](KLOOK-PARTNER-ASSETS.md) for what the source files are and what may
not be done with them.

---

## 0. Where these documents are

All five Stage 2 documents are **committed to `main`** in `docs/04-monetization/`:

| Document | Purpose |
|---|---|
| `STAGE-2-EXPANSION-PLAN.md` | What is built, in what order, with which gate |
| `EXPANSION-OPERATING-MANUAL.md` | This file — roles, rules, workflow |
| `STAGE-2-EXECUTION-REGISTER.md` | Calendar, tracking spec, risks, rollback, decisions |
| `CLAUDE-CONTENT-BRIEF.md` | The brief handed to the writer |
| `KLOOK-PARTNER-ASSETS.md` | Provenance of the raw partner files |

**How a tool finds them:**

- **A tool working inside this repository** (Claude Code, Codex, Cursor, Copilot, OpenCode) reads
  them from disk at `docs/04-monetization/`. Tell it: *"Read `docs/04-monetization/EXPANSION-OPERATING-MANUAL.md`
  and follow it."* It needs nothing else.
- **A browser chat tool with no repository access** (claude.ai, ChatGPT) cannot read them. Copy
  `CLAUDE-CONTENT-BRIEF.md` into the chat and paste the unit's data block. That is why the brief is
  written to be self-contained and to assume no repo access.
- **A human contributor** reads the manual, then the plan, then the register.

The documentation commit carries `[CF-Pages-Skip]`, so publishing these files does not trigger a
site build.

---

## 1. What this stage is called

**Stage 2 — Expansion.**

Internally, work units are numbered **E0–E11**. "E" is the expansion series, following the
international foundation series **F01–F09** that landed on 24 November 2026.

When you refer to a piece of work, use its unit number: *"this is E3"*, not *"the Malaysia thing"*.
The number tells every tool and every person exactly which gate applies.

---

## 2. Who does what

Three roles. No role does another role's job. This is the single most important rule in this
document, because it is what stops an AI tool from shipping something nobody checked.

| Role | Who | Does | Never does |
|---|---|---|---|
| **Owner** | The site owner | Approves tier order, approves each unit, approves deployment | Does not need to read code or run commands |
| **Writer** | Claude (or any content tool) | Writes article bodies, metadata, Bengali copy, image briefs, social copy. Produces **files**, not commits | Never edits `src/` logic, never changes registry values, never commits, never deploys |
| **Reviewer / implementer** | The coding agent (currently OpenCode) | Parses data, writes the typed modules, wires components, runs verification, reviews the writer's output against the six gates, prepares the commit | Does not approve its own deployment |

**The separation that matters:** the writer produces *content*; the implementer produces *code*;
the owner approves *both*. A writer that also commits is unreviewed. An implementer that also
approves its own deploy is uncontrolled.

---

## 3. Where everything lives

| Path | What | Committed? | Served publicly? |
|---|---|---|---|
| `data/partners/klook/` | Raw partner spreadsheets | **No — gitignored** | **No — never** |
| `src/data/klook/` | Derived, verified, typed data modules | Yes | Via components only |
| `src/components/AffiliatePartners.tsx` | `AFFILIATE_LINKS`, `AFFILIATE_OFFER_REGISTRY`, `isPromoActive`, `sanitizeExpiredPromoText` | Yes | — |
| `src/components/KlookHotelOffers.tsx` | `buildKlookDeepLink`, `buildKlookSearchLink`, `KLOOK_CURATED_HOTEL_PICKS` | Yes | — |
| `src/components/KlookHotelSpotlight.tsx` | Hotel block used by hotel pages | Yes | — |
| `src/data/evisaProgram.ts` | eVisas campaigns `uae` / `morocco` / `thailand` | Yes | — |
| `src/data/blogContent.ts` | Article bodies | Yes | — |
| `src/constants.ts` | English article metadata: references, internal links, affiliate CTA, dates | Yes | — |
| `src/data/bengaliContent.ts` | Bengali overrides | Yes | — |
| `content/blog/*.md` | Scheduled posts with YAML frontmatter | Yes | — |
| `docs/04-monetization/` | This manual, the plan, the register, the Claude brief | Yes | No |
| `dist/` | Build output | No | — |

**Never put a partner file in `public/`.** `public/` is Vite's static root: anything there is
copied to `dist/` and served at `https://uraltravel.co.uk/<path>`. That is how a spreadsheet of
another partner's commercial data would become a public download.

---

## 4. The non-negotiables

These come from `AGENTS.md` and the repo's own guards. They are not preferences.

### 4.1 Links

- Never hardcode a `.tpo.li` URL in a component. Import `AFFILIATE_LINKS` and resolve through
  `resolvePartnerUrl(...)` or `<PartnerLinkButton />`.
- Never paste a bare `klook.com/...` URL into content. It carries no tracking and earns nothing.
  Rebuild it through `buildKlookDeepLink(targetUrl, subId, "klook")`.
- Every outbound affiliate `<a>` carries `target="_blank" rel="noopener noreferrer sponsored"`.
- Every placement gets its own `sub_id`, so a click can be attributed to the surface that earned it.

### 4.2 Dates and money

- **The Number rule:** every published money figure carries a date and a source, or it does not
  render. No fixed exchange-rate constants in `src/`.
- Never type an offer end date into prose. Put it in `AFFILIATE_OFFER_REGISTRY` and let
  `isPromoActive()` decide. Route rendered text through `sanitizeExpiredPromoText()`.
- Dates are evaluated in Bangladesh time (UTC+06:00), not the build machine's timezone.

### 4.3 Content

- An article is "done" only when it passes **six gates**: body, ≥3 primary references,
  ≥4 internal links (≥2 blog→blog, ≥1 hub/money), one relevant affiliate CTA, **full Bengali
  parity**, and build proof.
  **Exception (2 December 2026):** a **UK-audience** article replaces the Bengali-parity gate with
  an **English-only registration** gate — the slug must be added to `ENGLISH_ONLY_BLOG_SLUGS`
  (`src/utils/localeRoutes.ts`) in the same change. Five gates plus registration, not five gates
  plus nothing.
- Bengali is not a translation of the English. Same structure, same features, same destinations,
  same commercial actions, natural Bengali prose. Technical and industry terms stay in English
  where that is the accurate word. Bengali links have **no fallback** — author them explicitly.
- Any new `category` / `categoryBn` string must be grouped in `src/utils/blogCategories.ts` in
  the same change, or the post is invisible except under "All Guides".

### 4.4 Third-party data

- Nothing from the KKday workbook (`[EXT] 2026 New Year Product List.xlsx`) may be published,
  quoted, screenshotted or attributed to URAL. It informs internal priority only.
- No hotlinked Klook images. Official creative goes to social/paid only, after export, unmodified,
  with attribution.

### 4.5 Deployment

- **Deployment requires the owner's separate, explicit approval.** A merged commit is not a
  deployment approval. A documentation commit is not a UI approval.
- Never remove `[CF-Pages-Skip]` from a commit message without being asked.

---

## 5. The workflow every unit follows

```
  ┌─────────┐   ┌─────────┐   ┌──────────┐   ┌────────┐   ┌────────┐   ┌──────┐
  │  INTAKE │──▶│  DRAFT  │──▶│  REVIEW  │──▶│  WIRE  │──▶│ VERIFY │──▶│ SHIP │
  │  owner  │   │ writer  │   │ reviewer │   │ review │   │  tool  │   │owner │
  └─────────┘   └─────────┘   └──────────┘   └────────┘   └────────┘   └──────┘
```

### Step 1 — Intake
The owner says which unit to run: *"start E3"*. Nothing starts without this. A tool that begins
work because it seemed useful has broken the process.

### Step 2 — Draft (writer)
The writer receives the unit number and the brief in `CLAUDE-CONTENT-BRIEF.md`. It produces files
in the three-file contract. It does not touch code, registry values or git.

### Step 3 — Review (reviewer)
The reviewer checks the draft against the six gates and against the source data. Findings are
returned as a list, not as silent edits. **A draft that fails a gate is returned, not patched by
the writer's reviewer.**

### Step 4 — Wire (implementer)
Only after review passes. Components, routes, data modules, registry entries.

### Step 5 — Verify (tool, not opinion)
The commands in §6. Exit code 0 or the unit is not done. "It looks right" is not verification.

### Step 6 — Ship (owner)
Owner reviews the built page, then approves the commit. Deployment is a separate approval.

---

## 6. Verification commands

| Command | What it proves |
|---|---|
| `npm run lint` | TypeScript compiles; scheduled-blog modules regenerate cleanly |
| `npm run build` | Vite build + prerender produce `dist/` with every route |
| `npm run verify:build` | Metadata, sitemap `lastmod`, schema, rendered content, linking contract, Bengali in-locale links, category coverage |
| `npm run verify:klook` | (E0 onward) Offer data integrity: AIDs, hosts, windows, duplicates |
| `npm run verify:klook:live` | Existing live smoke test that tracked Klook links actually forward |

**`npm run verify:build` must exit 0 before any change is reported as shipped.** This is not a
formality — it is the check that catches the failures this repo has actually produced before:
false "no internal links" reports from grepping one of three files, unreachable blog categories,
and expired promos left in prerendered HTML.

**Verify in `dist/`, not in source.** An audit that greps only `src/data/blogContent.ts` will
report a fully linked post as unlinked.

**Every date-window unit must be verified in both saved HTML and the running page.**
A build that compiles is not proof the live page is correct — stale cache or an older
deployment URL can serve inventory whose window has already closed. For every unit whose
page depends on time-limited offers, the ship gate requires:
1. `npm run verify:build` exits 0 (structural assertions).
2. The built page's `dist/` HTML contains no card whose `endsOn` has passed as of today.
3. The mounted React page on the live domain renders no expired card — checked in a browser
   after deployment, not just by visiting `dist/`.
The register records what happened at each gate per unit. If a unit introduces a date-block
that can go dead, all three checks must pass before it ships.

## 7. The handoff format

Any tool handing work to another tool or to the owner must state, in this order:

1. **Unit** — e.g. E3
2. **What changed** — files touched, and what each one now does
3. **Evidence** — the exact commands run and their exit codes
4. **What is not done** — honest gaps, unverified claims, open questions
5. **What needs a decision** — anything the tool cannot decide itself

A handoff without evidence is a claim, not a delivery.

---

## 8. What never to do

- Never put partner files in `public/`.
- Never commit `data/partners/`.
- Never publish a promo code before permission is recorded in `KLOOK-PARTNER-ASSETS.md`.
  Even then, remember: deleting the promo-codes file from git does not erase the 14 strings
  from history. They remain reachable until GitHub expires the object (~90 days post
  force-push rewrite). Clearance with Travelpayouts/Klook is still open (Q1 target).
- Never publish a number from the KKday workbook.
- Never hotlink a Klook CDN image.
- Never type an expiry date into prose.
- Never add an xlsx runtime dependency — parse offline, commit typed data.
- Never start a unit the owner has not named.
- Never deploy because a commit merged.
- Never report "done" without an exit code.

---

## 9. Definition of done, per unit

A unit is done when **all** of these are true:

- [ ] Owner named the unit and approved the scope
- [ ] Writer's content passed the six gates, including full Bengali parity
- [ ] Data comes from `src/data/klook/`, not from a spreadsheet at runtime
- [ ] Every link resolves through the registry and carries a `sub_id`
- [ ] Every date comes from the registry and renders nothing when expired
- [ ] `npm run lint` exits 0
- [ ] `npm run build` exits 0
- [ ] `npm run verify:build` exits 0
- [ ] The built page was inspected in `dist/` or a browser, in both locales
- [ ] The handoff states evidence and remaining gaps
- [ ] Deployment approval requested separately

---

## 10. If something goes wrong

Stop. Do not patch forward. The repo's debugging discipline applies: reproduce, isolate, find the
cause, then fix. A change made to make a check pass, without understanding why the check failed,
is how a false report gets shipped.

Record what went wrong in the unit's handoff so the next tool does not repeat it.
