# URAL design strategy — 24 December 2026

**Status:** current. Direction, brand colour system and phased plan.
**Companion documents:** [`10-deep-audit-2026-12-24.md`](10-deep-audit-2026-12-24.md) (what is measured wrong), `DESIGN.md` (the contract this plan changes), `docs/design/README.md` (precedence and waivers).
**Authority:** this document proposes. Nothing here deploys or merges to `main` without the owner's explicit instruction. Deployment needs a separate explicit approval, per `AGENTS.md`.
**Owner ruling, 24 December 2026 (one red token):** every existing URAL brand colour stays; the only red token is `--color-brand-red: #CE1124`, used for **shapes and text at 24px and above only**. The four derived red variants originally listed below were withdrawn and removed from code; § 3, § 6.4 and § 6.5 are amended in place.

## 1. Reading order

1. § 2 sets the direction (what URAL should feel like).
2. § 3 answers the red-beside-gold question with tokens and measured contrast.
3. § 4 settles the type-floor question.
4. § 5 fixes space and rhythm.
5. § 6 lists the components that make the system hold together.
6. § 7 and § 8 cover copy and guidance.
7. § 9 and § 10 say how the pages change and which skills did the work.
8. § 11 is the execution order, § 12 says where and with which model to run it.

## 2. The direction (Unslop)

Unslop derives a direction from the product, not from a mood board. URAL's product is a **dated travel-intelligence handbook**: answers with a date and a source, written for a traveller leaving from Bangladesh and for the diaspora, in English and Bengali.

| Unslop question | URAL's answer |
|---|---|
| **Product** | A travel-intelligence handbook kept by someone who actually flies: costs, rules, dates, sources. |
| **Character** | Exact, well-travelled, a little formal. It shows its work. It does not sell the holiday. |
| **World** | Passport stamps and border ink; route maps and departure boards; a ledger with a date in the margin; an editor's red pen. |
| **Moments** | (a) A photograph behind every door page. (b) A stamped verification line the reader can click to see sources. (c) One cost estimator styled like a ledger, not a dashboard. (d) A departure-board strip for deadlines. |
| **Signature** | **The Checked Stamp** — a red ink stamp: "Checked 24 Nov 2026 · 3 sources". It replaces the invisible date and becomes the thing readers screenshot. |

The one-line brief to hold in mind for every screen:

> A field notebook you can trust: ivory paper, navy ink, a gold highlighter, and the editor's red stamp.

What URAL refuses: purple gradients, glowing cards, gradient text, glass blur, emoji icons, nine competing CTAs, tracked caps on every label, type you need a magnifier for.

## 3. Brand colour: **Gold highlights. Red verifies.**

### 3.1 The red

The red is the red of the flag of England — the St George's Cross, Pantone 186 C family. Working hex: **`#CE1124`**. It is a warm, slightly orange red that sits well on ivory and navy, and it is a red people already read as a flag or a seal.

It is used the way an editor uses a red pen and a captain uses a wax seal: **a few percent of the screen**, to mark that something is verified, required, or due. It is never a second action colour. Gold remains the one colour that means "do this".

### 3.2 Tokens (added to `src/index.css` `@theme` and `DESIGN.md` front matter)

| Token | Hex | Role |
|---|---|---|
| `--color-brand-red` | `#CE1124` | The flag red: shapes (seals, rules, crosses, icons, underlines, fills) and text at 24px and above only |

Measured contrast for `#CE1124` on the WCAG 2.x formula: 5.63:1 white, 4.99:1 ivory, 3.27:1 navy — the shape use on navy clears the 3:1 non-text bar. **It is the only red token**: the earlier derived `red-dark`, `red-ink`, `red-soft` and `red-on-navy` variants were withdrawn by the owner on 24 December 2026. No tints, no shades, no separate on-navy red, and no small red text on any surface.

### 3.3 The rules

1. **Gold is the verb, red is the seal.** A primary action is gold fill with navy text, or navy fill with white text. A red fill is never a primary button — the only exception is a destructive action (delete, clear), which does not appear on reader pages.
2. **Red is a shape colour, or large type.** Red marks borders, rules, crosses, icons, underlines and fills at any size; red text is allowed only at 24px and above. Small red text never appears — not on light, not on ivory, not on navy. The prose link keeps navy text and carries a red underline.
3. **On navy, red stays a shape.** Borders, the cross mark and icons may use `#CE1124` (3.27:1, above the 3:1 non-text threshold). The stamp line on navy is ivory with a gold border and a red cross. There is no separate on-navy red token.
4. **Red never sits directly on gold, and gold never sits on red.** The two are separated by navy, ivory or a rule.
5. **Red has exactly two meanings:** *verified* (the stamp, the cross rule, red-underlined links) and *required / due* (deadlines, missing prerequisites, form errors). Nothing decorative gets red.
6. **One red device per viewport.** The stamp, the cross rule and a deadline strip do not share a screen.
7. **Red is not a country.** The St George's Cross is used as an editorial mark (a red cross inside a square stamp, the cross-break rule), not as a flag or a badge anywhere in the layout. No Union Jack, no flag emoji, no national framing.

### 3.4 The creative devices that use it

| Device | What it is | Where it goes | Frequency |
|---|---|---|---|
| **Checked Stamp** | 28px square, 2px radius, 1.5px `brand-red` border, a red cross drawn inside; beside it a 12px/600 sentence-case line in navy: "Checked 24 November 2026 · 3 sources". Clicking the line opens the source list (the page's references). On navy, the border is gold, the cross stays red and the line is ivory. | Guides, hubs, visa pages, the cost estimator — next to the H1 or after the QuickAnswer | Once per guide |
| **Cross Rule** | A 1px `border-subtle` full-width hairline interrupted near the left by a 14px red cross. | Between the answer and the "next step" block at the end of a guide | At most once per page |
| **Prose link** | Body links keep navy text with a 1.5px red underline at 4px offset; hover thickens the underline to 2px. The text never turns red; visited keeps the red underline. | Prose only (guide bodies, quick answers, FAQ answers) | As many as the editor wrote |
| **Deadline strip** | `bg-bg-subtle` surface, 2px `brand-red` top rule (never a left stripe), a small red calendar mark, navy 14px/600 text: "eVisa required · apply 7 days before departure". | Beside the visa section or the traveller checklist where a date genuinely constrains action | Only where a sourced deadline exists |
| **Editor's cross** | The same cross at 12px, used inside the QuickAnswer label and on the table header row that carries verified figures. | QuickAnswer, official-fee tables | One matrix only |

### 3.5 Proportion

Across a page: navy and ivory carry the surface (about 90%), neutrals carry structure, gold takes 5–6% (the primary action, the active state, the highlight rule), red takes 3–4% (stamp, links, one rule). If red looks like a second brand, there is too much of it.

## 4. Type: the 12px floor and an eight-step scale

**Ruling: 12px is the floor. The 10px and 11px steps are abolished.**

### 4.1 Why not keep 10px, and why not jump to 14px

- 12px is the practical minimum for Inter at 400–600 on a mid-range Android at 1× and it is Unslop's own "small labels, meta, counts" line.
- 10px and 11px are two names for the same thing; 11px is a rounding error on a scale. The 442 arbitrary sub-12px usages in `src/` are drift, not a design.
- 14px as the floor would inflate the already-long pages or force content cuts. Raising type is not the same as adding words.
- Bengali needs more room than Latin at the same nominal size, so BN gets its own floor row (see 4.4).

### 4.2 The scale

| Step | Size | Line height | Weight | Role |
|---|---|---|---|---|
| Meta | `0.75rem` (12px) | 1.5 (18px) | 500–600 | Labels, chips, table notes, stamp, tab labels when a bar is six or more tabs |
| Caption | `0.875rem` (14px) | 1.5 | 400 | Secondary prose, card excerpts, form hints |
| Body | `1rem` (16px) | 1.6 | 400 | Prose, navigation, controls |
| Body-lg | `1.125rem` (18px) | 1.55 | 400 | Lead paragraphs, QuickAnswer body |
| Card title | `1.25rem` (20px) | 1.35 | 600 (Inter) or 700 (Source Serif 4) | Cards, list titles |
| Section | `clamp(1.5rem, 1.25rem + 1vw, 2rem)` (24–32px) | 1.2 | 700 (serif) | Section headings H2 |
| Page | `clamp(1.75rem, 1.5rem + 1.4vw, 2.5rem)` (28–40px) | 1.15 | 700 (serif) | Route H1 |
| Hero | `clamp(2.25rem, 6vw, 4.5rem)` (36–72px) | 1.08 | 800 (Inter 900 only on the home hero) | Homepage H1 |

`text-xl`, `text-2xl`, `text-3xl` remain for legacy pages; the table is the target, and a page is normalised to it when it is next edited.

### 4.3 Tracking and case

- Letter spacing is **0 under 16px**; `-0.01em` from 28px; `-0.02em` from 40px; `-0.03em` only for the 56px+ hero.
- Uppercase is limited to the one page eyebrow and the QuickAnswer label. Tags, table heads, metadata, chips and buttons are **sentence case**. (Ruling already recorded in `07-labels.md`; this extends it.)
- One tracked-caps eyebrow per page, not per section. Section identity comes from size, weight and the serif, not a label above every heading.

### 4.4 Bengali delta

- BN body 16px/1.65–1.75; BN headings `line-height` 1.45 and `letter-spacing: 0`; BN labels 12px, weight 600, tracking 0.
- Bengali never gets uppercase or tracking. Where the Latin sheet uses a tracked eyebrow, the Bengali uses the same words at 12px/600 without tracking.
- Every template PR checks both locales at 390px.

### 4.5 The weights waiver

`DESIGN.md` has serif headings at 800/900. Unslop's default is 400–500. **Ruling: Source Serif 4 section headings at 700, page H1 at 700, and 800 only for the hero; Inter headings 600.** This is recorded as a waiver in `docs/design/README.md` with its reason: the editorial voice is the brand, and a bold serif at 24–40px reads as a masthead rather than as a slogan. Black (900) is retired on desktop headings.

## 5. Space and rhythm

- **Section rhythm tokens:** `--section-py: 5rem` (80px) desktop / `3.5rem` (56px) mobile; `--section-py-sm: 3rem` (48px) / `2.5rem` (40px); `--section-py-lg: 8rem` (128px) / `5rem` (80px) for the one major break per page (for example, between the hero and the first working section).
- **No section invents its own vertical padding.** `py-6 sm:py-8`, `p-6`, `space-y-N` on top-level blocks all map to one of the three tokens. The measured 291px–1,888px spread closes to within one step.
- **Gaps group; borders separate only when the grouping failed.** Cards in a grid share a gap (`24px` desktop / `16px` mobile). A section that needs a line gets a hairline, not a box.
- **Content gap inside a card:** label to title 8px, title to excerpt 8px, excerpt to meta 12px. Unslop's 12–24 grouping rule holds between groups.
- **Vertical padding inside cards:** 20px (16px mobile). Panels 24px. Nothing between.
- **Prose measure:** 65–75ch on desktop; card excerpts clamp to two lines; body paragraphs never run past 75ch.
- **Orphans:** grids use four columns only when the item count is a multiple of four or the last row is centred; 13 items in four columns becomes 12 + a full-width featured card or three columns of five. No single-item last row.

## 6. Components: rules that make the system hold

### 6.1 One primary action per screen

A screen is the first viewport. Inside it there is **one** gold-filled or navy-filled button (the primary). Everything else is secondary: a 1px `border-default` outline on white/transparent, navy text, same 44–48px height. A page's later sections may each carry one primary action of their own only after a full section break, and never two of the same weight inside one section. On `/tools`, the tool the reader came for is the primary; the other cards become outlined or text actions.

- Primary: min-height 48px (44px on mobile), horizontal padding 20–24px, label 14px/700, radius 12px.
- Secondary: min-height 44px, label 14px/600.
- Text action: 14px/600 with an arrow, a 44px tap height, no fill.

### 6.2 FilterTabs (replaces the four clipped strips)

One component, one look:

- **Container:** single row, `gap: 4px`, `padding: 4px`, radius 12px, background `surface-soft`, 1px `border-subtle` hairline. No shadow.
- **Tab:** height 36px (40px if the bar is used as the page's main navigation), padding 0 14px, label 13px/600, sentence case, tracking 0, radius 8px. Rest: transparent, `text-secondary`. Hover: white fill, navy text. Active: `brand-navy` fill, white text. Pressed: `brand-navy/90`. Focus: 2px `brand-gold-dark` ring, 2px offset.
- **Overflow affordance:** when the row is wider than its box, the right edge carries a 32px fade to the container background plus a 32px chevron button ("More topics") that scrolls one tab-width; the fade disappears at the end. On touch, edge fade only, and the strip is `scroll-snap-type: x proximity`.
- **Never wrap to two rows, never shrink a label to make it fit.** If more than six tabs never fit, choose a different control (select) for that surface.
- **Markup contract:** `role="tablist"`, each tab `role="tab"` with `aria-selected` and `aria-controls` pointing at its panel; the panel is `role="tabpanel"` with `tabindex="0"`. Arrow keys move between tabs. Shared from `src/components/FilterTabs.tsx`; used by `/blog`, both `/experiences` strips and the home "Travel Essentials" strip.
- **Counts:** a tab may carry a count after the label in 12px/500 at 70% opacity (not a separate badge).

### 6.3 Cards

- **Geometry:** radius 16px, 1px `border-subtle` hairline, white surface on ivory or `surface-soft` sections, 16px padding (20px on desktop). No shadow at rest; the hover shadow is the single card shadow step in 6.7. No card inside a card.
- **Contents, in order and with clamps:** eyebrow/meta row 12px (category · date, no uppercase) → title 20px serif 700 (or Inter 600 for tool cards), **clamp to 2 lines** → excerpt 14px/400 `text-secondary`, **clamp to 2 lines** → optional one fact line 12px (e.g. "Checked 24 Nov 2026") → the card is one anchor, so the whole card is the action, and the title carries the underline on hover.
- **Card heights in a row differ by no more than one text line.** If the excerpt clamp is not enough, the title is too long — shorten the card title (not the guide's H1).
- **Never** restate the category in the title; never show "8 min read" as the largest element in the metadata.

### 6.4 Links in prose

- Inline links in guide prose and QuickAnswer bodies keep navy text, weight 500 (not 600), underlined with a 1.5px red underline at 4px offset. Hover: underline 2px. Visited: stays navy with the red underline (URAL is a reference site; visited state should not look like dead text). Inline links never depend on colour alone — the underline is always present, and red is the underline (a shape), never the text.
- Links in navigation, footer and cards are not red. The red is the editor's pen on prose and the seal, nothing else.
- Link text is descriptive ("Thailand e-Visa fee page", not "click here") and is never the only content of a footer.

### 6.5 The Checked Stamp (signature component)

`src/components/ui/CheckedStamp.tsx` (shipped in the foundation code layer; adoption in PR 3; spec):

- **Form:** 28×28px square (2px radius, 1.5px `brand-red` border), inside a 14px St George cross drawn in `--color-brand-red` on both tones; on navy the border is `--color-brand-gold`, the cross stays `brand-red` (3.27:1 clears the 3:1 non-text bar) and the line is `brand-ivory`.
- **Text:** 12px/600, sentence case, navy (`text-primary`) on light and `brand-ivory` on navy: "Checked 24 November 2026 · 3 sources". The date is the guide's real `updatedAt`; the count is the guide's real reference count. **No guide gets a stamp without both values from data.** If the count is zero, omit the count, do not write a number.
- **Behaviour:** a button with `aria-expanded` that reveals the guide's reference list (anchors to the source links already on the page, or an inline list), or an anchor straight to the sources section when one exists. Minimum height 32px as a whole control.
- **Placement:** beside the H1 block (directly after the QuickAnswer on guide pages; under the H1 on hubs and visa pages). One per page.
- **Do not** invent a "Checked" date on a page with no dated content; pages without dates do not get a stamp.
- **The date on the stamp is a real source date.** Undated or approximate pages get the stamp only when `updatedAt` exists in the page record.

### 6.6 Header and first visit

- **Height budget:** 56–64px single row on mobile (wordmark, menu, search or lang switch, no more), one 64px primary row plus a 40px utility row on desktop (104px total). Shrink the current 114/116px sticky block by at least 30% and make the header shrink (hide the utility row after 120px of scroll).
- **Email Updates leaves the gold fill.** It becomes a utility-row text link. Gold in the header is reserved for the active primary task's underline or a small dot — not for a subscription link.
- **Consent sheet:** on a first mobile visit it becomes a compact bottom sheet (max height 34% of the viewport, one sentence, two buttons) that **never overlaps a hero action**; the page's primary CTAs stay above the sheet or are scrolled clear. Consent copy stays the same; this is layout only and needs consent-owner review.
- **WhatsApp floating button:** 44px, bottom-right, 16px inset, hides while the consent sheet is open, never covers a primary CTA.
- **Focus order:** skip link → header → first action → consent if open. Nothing sticky may take more than 15% of the viewport at any breakpoint.

### 6.7 Radii, shadows, borders, motion

- **Radius:** 6px (chips, tags, tiny controls) / 10px (inputs, tabs, secondary buttons) / 16px (cards) / 24px (panels, hero search) / pill (status badges only). Retire 20px and the `rounded-3xl` cards. Nested radius follows `inner = outer − padding`, never below 4px.
- **Shadows (three, total):** `shadow-rest: none` (cards are border-defined on light, step surfaces on navy); `shadow-card: 0 1px 2px rgba(11,20,38,0.05)`; `shadow-float: 0 12px 32px rgba(11,20,38,0.10)` for sticky drawers, popovers and card hover only. **No shadow on chips, tabs, inputs, or anything inside a card.** Dark surfaces use surface steps + a 1px white/8% hairline, not shadows.
- **Borders:** hairlines are 1px `border-subtle` on ivory and `white/10` on navy. **No coloured left or right stripe, ever** (already a Don't). The deadline strip in § 3.4 uses a top rule because a left stripe is refused.
- **Motion:** named properties only (`color`, `background-color`, `border-color`, `box-shadow`, `transform`, `opacity`), 150ms–200ms, `cubic-bezier(0.16, 1, 0.3, 1)` on enter, `ease-out` on state changes. `transition-all` is banned in new code. Card hover lift `translateY(-2px)` at most. Existing bounce/elastic is removed wherever touched. Reduced-motion stops all of it.

### 6.8 Imagery and visual moments

- **Every door page gets one photograph in the first screen** (`/destinations`, `/tools`, `/visa`, `/experiences`, `/flights`, `/hotels` — the pages whose H1 currently sits at y=160–190 with nothing but text). 16:9 desktop, 16:10 mobile, served from responsive `srcset`, `loading="eager"` for the LCP image only, with a real descriptive alt. The photograph is part of the page ground (with a navy gradient for legibility), not a card thumbnail.
- **One mid-page visual moment per long guide:** a route or border map, a dated fee table, or a photograph — never a decorative illustration. Where no real image exists, a plain-edged data table is the moment.
- **No emoji as image or icon, anywhere in UI.** City tiles drop the flag emoji and are typographic (`London` at 20px serif over a 12px country line). Emoji in article bodies stay if they are prose, per the existing `08-emoji-triage.md`.
- **Image budget:** no page loads more than 3 eager images; all others lazy. Photographs must be compressed to WebP/AVIF at the displayed size (the existing optimised derivative pipeline is the mechanism).
- **Alt text** is a factual description ("Boudhanath Stupa at sunset, Kathmandu"), not keyword stuffing.

## 7. Copy: creating space without deleting content

The rule you gave is the contract: **space comes from the type floor, capped line lengths and gaps doing the grouping — not from removing facts.** Copy-editing and humanizer skills are applied to *framing*, not to information. Work on the copy with these rules:

### 7.1 Nothing factual gets smaller by an edit

Protected, always intact: every price and currency, every date and "last checked" date, every official requirement, every exception or qualification, every source link, every affiliate/commission disclosure, every safety or legal warning. An edit that changes one of those is not a copy edit; it is an unpublished claim.

### 7.2 What counts as clutter (and can go)

| Clutter | Example shape | Replace with |
|---|---|---|
| The restating opener | "In this comprehensive guide, we will walk you through everything you need to know about…" | Open with the answer: "A Thailand tourist e-Visa costs…" |
| The summary of the summary | A card excerpt repeating the H1 and the section title | The guide's direct answer, ≤ 18 words |
| Doubled qualifiers | "may potentially be able to help" | "can" — then the real condition, once |
| The hedge stack | "generally, in most cases, usually, typically" | one honest hedge at the front: "Usually," |
| The label + the heading saying the same thing | Eyebrow "Visa Requirements" over H2 "Visa Requirements for Bangladeshi Travellers" | Drop the eyebrow, keep the heading; one eyebrow per page |
| AI cadence | "It's not just a checklist, it's a journey"; "No stress, no guesswork, no surprises"; three-item adjective triads | The plain sentence: "A checklist." |
| Stock vocabulary | unlock, discover, navigate (as verb for understanding), elevate, delve, embark, seamless, robust | the plain word |
| The rhetorical question heading | "Wondering which visa you need?" | "Which visa you need" |
| The exclamation / the salute | "Start your journey today!" | an action label: "Open the visa guide" |
| Repeated navigation sentence | "Click the button below to…" three times in a section | one link with descriptive text |
| Hypothesis lede | "Planning a trip can be overwhelming…" | delete; it carries no information |

The humanizer rules apply to any sentence being rewritten: no "not X but Y" reveals, no one-line closing punch, no staged openers, no forced triads, no sales adjectives.

### 7.3 Length targets (space, not loss)

- Card excerpt: 1 sentence, max 18 words, clamp 2 lines at 14px.
- Card title: max 8 words; section heading: max 6 words, sentence case; H1: max 10 words (page H1, not the guide's title).
- Guide introduction: lead with the direct answer in the first 40 words, then one scope sentence. The rest is the body, with headings, not framing.
- One idea per sentence; sentences over 30 words split.
- FAQ answer: the answer in the first sentence; the second sentence carries the condition; no third.
- Bengali: keep every fact and qualification; tighten only the repeated English framing. Bengali is not a word-for-word mirror of the English wording — same meaning, natural Bangla, technical and aviation terms kept in English where that is the accurate word.

### 7.4 Where to apply it first

Card copy on `/blog`, `/destinations`, `/visa` (the 708–866px card problem), home section intros, and the QuickAnswer on the ten longest guides. Page-body rewrites follow the intake order in `URAL-CONTENT-OPTIMIZATION-GUIDE.md` and the content gates in `AGENTS.md`; they are editorial tasks, not a codemod.

## 8. Guidance: easy, elegant, no confusion

The reader lands with one job: "tell me what I need to do for my trip, and what it costs." The page should answer that before offering anything else. The Unslop/CRO structure of a page, top to bottom:

1. **The H1 says the job** in plain words (no cleverness, no question).
2. **The QuickAnswer** (16px, 3–5 lines) gives the direct answer with its date, and the Checked Stamp sits beside it.
3. **The primary action** — one gold or navy button, directly under the answer. On a tool page it is the tool; on a guide page it is the next step that actually helps (a calculator, the official portal, a checklist), never a partner link before the answer.
4. **"In this guide"** — a compact sentence-case jump list (14px, two columns desktop, hidden below `sm` behind a disclosure), so a reader can see what is below without scrolling 12 screens.
5. **The body** — sections grouped by gap and hairline, one red device at most.
6. **Cross Rule → "Next step"** — one recommendation (a guide or a tool), with the reason in one line. This is where the reader is inspired, after being answered.
7. **Footer** — the existing footer stays.

Page-type deltas:

- **Home:** after the hero, a three-intent row ("Visa & entry · Trip budget · Getting there") — three link cards, no competing buttons. The primary CTA in the hero stays the only gold fill above the fold. The email subscription moves out of the header into the footer band.
- **Hub pages (`/destinations`, `/visa`, `/experiences`):** H1 + one-sentence promise, photo hero, then the filter tabs (6.2) or a flat list of exactly what is in the catalogue. No dead-end grids: the last row is never one card.
- **Guide pages:** per the structure above. The stamp is the first thing after the quick answer.
- **Tool pages (`/tools`, `/costs`):** one tool per viewport; the estimator is the page's centrepiece, styled as a ledger (labelled rows, mono for figures only, a total line with a top rule). No more than one gold button in view.
- **Contact/support:** the shortest page on the site; a single form or channel list.

Navigation: the header gives the reader the four tasks they actually arrive with (Destinations, Visa, Flights, Budget tools) plus search; everything else is utility. Active task is marked by a 2px gold underline, not a gold fill. "Email Updates" moves to the footer.

## 9. Where the strategy lands, route by route

| Route | Hero photo | H1 clamp | Tabs | Stamp | Red device | Cards |
|---|---|---|---|---|---|---|
| `/` home | keep existing | 36–56 mobile, 56–72 desktop | Travel Essentials → FilterTabs | no | none on the fold | 2-line clamp |
| `/destinations` | **add** | 28–40 clamp | none | no | none | 3-col grid; orphan fixed |
| `/visa` | **add** | 28–40 clamp | none | no | deadline strip only if dated | 3-col; orphan fixed |
| `/experiences` | **add** | 28–36 clamp (titles are long — rewrite shorter) | 2 → FilterTabs | no | none | 2-line clamp |
| `/blog` | existing hero | 28–36 clamp; title rewrite to ≤ 10 words | 9 → FilterTabs with More button | no | none on index | 2-line clamps; card height ≤ 400px |
| Guide pages | existing cover | 28–38 clamp | none | **yes** | red links, Cross Rule | related cards |
| `/tools`, `/costs` | **add** | 28–40 clamp | none | no | none | one primary per tool |
| `/contact` | none | 28–36 clamp | none | no | none | form only |

## 10. Skills combined in this strategy

The strategy is the combination of these skills, each doing its own job rather than being stacked for show:

| Skill | What it contributed | Where in this document |
|---|---|---|
| **unslop** | The direction method (product → character → world → moments → signature), the light-slop diagnosis, the tells to remove (glows, uppercase labels, emoji, too many sizes, pills, shadows, tracking) | § 2, audit § 3, § 6.7, § 7.2 |
| **design-system** | Three-layer token architecture (primitive → semantic → component), the red family as tokens rather than hexes, the component table pattern | § 3.2, § 4.2, `DESIGN.md` |
| **ui-styling** | Component state model (rest / hover / focus / pressed / disabled), accessible tab markup, reduced-motion handling | § 6.2, § 6.7 |
| **ui-ux-pro-max** | UX guidelines for tab overflow affordances, touch target sizes, line length and responsive checks | § 6.2, § 6.6, § 5 |
| **copy-editing** + **humanizer** | The clutter table, the protected-facts rule, sentence-case and plain-word rewrites, no AI cadence | § 7 |
| **cro** | Answer-first page structure, one primary action per viewport, card hierarchy, next-step guidance | § 6.1, § 8 |
| **design** | The stamp and cross-rule as marks with a single meaning; a disciplined, limited visual world | § 3.4, § 6.5 |

Two skills were deliberately **not** used and that is a decision, not an omission: `banner-design` and `slides` (nothing here is a banner or a deck), and `ad-creative` (paid creative is out of scope for a design-system change).

## 11. Execution: four phases, each with a gate

Work happens on branches off `main`, never in the owner's dirty `docs/growth/` working tree. Every phase must pass `npm run lint`, `npm run build` and `npm run verify:build` with exit 0 before it is reported as done, and must not touch partner data, prices, disclaimers, the consent text or any number in `src/` unless the task is explicitly editorial.

- **Phase 0 — the contract (this PR, docs + tokens only).** `DESIGN.md` updated (red family, 12px floor, new scale, FilterTabs/Card/Link/Stamp/header specs, new Don'ts), tokens added to `src/index.css`, audit and strategy in `docs/design/`, waiver annex updated. No page is restyled. The build is unaffected because nothing consumes the new tokens yet.
- **Phase 1 — the floor and the rhythms (mechanical, low risk).** Swap every `text-[10px]` and `text-[11px]` for the 12px meta utility (or `text-xs`), via a scripted codemod over `src/` and `scripts/prerender.ts`; replace `transition-all` with named transitions; collapse card radii to the scale; add the `verify:build` assertion for sub-12px classes. Gate: build/verify pass; the ten routes still render; screenshot diff at 390px shows no clipping from the larger labels. This is the phase where DeepSeek is useful (§ 12). *Landed 26 December 2026 (PR #221, `1225295`): 442 sub-12px utilities → `text-xs` with a 1.5 line height, 107 `transition-all` → named ≤200ms transitions, 990 legacy radius hits → the semantic scale, legacy `:root --radius-*` removed, floor/motion/radius guards blocking (`verify:build` 683 checks). No manual 390px screenshot diff was recorded for this merge; the owner's visual check is still open. Record: [`docs/handoff/2026-12-26-design-system-phase-1-codemod.md`](../handoff/2026-12-26-design-system-phase-1-codemod.md).*
- **Phase 2 — the components.** Build `FilterTabs` and `CheckedStamp`, replace the four tab strips with FilterTabs, apply the stamp to guides that have a real `updatedAt` and references, restyle prose links to red, add the card clamps, and fix the header (single row mobile, utility demotion of Email Updates). Gate: build/verify plus the component tests (`test:site-header`, `test:blog-locale-gate`, `test:home-editorial-section`, `preflight:fast`), manual 390/768/1280 check, no consent regression.
- **Phase 3 - the visual moments.** Photo heroes on `/destinations`, `/visa`, `/experiences`, `/tools`, `/costs` using existing optimised photography; the ledger restyle of the cost estimator; city tiles without emoji; the mid-page visual on the three longest guides. Gate: performance (the LCP image only eager, compressed derivatives), visual check by the owner, EN/BN screenshot parity. *Landed 27 December 2026 on branch `design/phase-3-visual-moments` (pending owner visual sign-off and merge): photo heroes on `/destinations`, `/experiences`, `/tools` and `/costs` (with AVIF LCP preloads; `/visa` already carried its directory hero photo); cost-ledger styling for `TripCostEstimator` and `UmrahBudgetCalculator`; blog-body FAQ accordion, tables and `.ural-prose-link` links via the shared `src/utils/blogBody.ts` parser in React and prerender; two-line card clamps; `.ural-section-py*` rhythm adoption; T5 uppercase/tracking label normalisation. The mid-page figure item was not applicable: the three longest guides carry no `inlineFigure` data and adding one would be new image/caption copy; the existing `[[figure]]` posts already had EN/BN parity and gained a guard. City tiles without emoji was not in the owner's Phase 3 scope list. Record: [`docs/handoff/2026-12-27-design-system-phase-3-visual-moments.md`](../handoff/2026-12-27-design-system-phase-3-visual-moments.md).*
- **Phase 4 — the copy pass.** Apply § 7 to card excerpts, intros and the QuickAnswer on the ten longest guides, in EN and BN, following the content gates in `AGENTS.md`; no claim, number or disclosure changed.

Sequencing note: Phases 1 and 2 are where the audit's P0/P1 items land. Phase 3/4 are the P2 items. Do not start a phase before the previous gate passes, and do not mix the content pass into a component PR.

## 12. Where to run it, and with which model

### 12.1 Claude Desktop or OpenCode

- **Claude Desktop is the reviewer's seat, not the builder's.** It is where you (the owner) paste screenshots and pages, look at a rendered page against this strategy, and get a second opinion on a visual decision. Its strengths here are conversation and images. It cannot see this repository's build, run `npm run verify:build`, or make the 56-file codemod with a gate after it. Skills synced to Claude Desktop (including Unslop) help it read the same playbook.
- **OpenCode is the builder's seat.** Phases 1–4 need file edits across `src/`, `scripts/prerender.ts`, `src/index.css`, test runs, `git` branches, a commit and a PR with a `verify:build` proof. That is an agentic coding loop; OpenCode is already set up here (branch, `origin`, `gh`), and it is the only one of the two that can prove a phase passed. This session is doing Phase 0 from OpenCode.
- **Recommendation:** run Phases 1–4 in OpenCode, with the strategy and audit open as its briefs; use Claude Desktop as the QA/critique partner on screenshots and copy. Do not split a phase across both apps.

### 12.2 Model choice for the design work

| Model | Best for here | Verdict |
|---|---|---|
| **Claude Sonnet** | Phase 1–2 execution: the codemod, the FilterTabs/CheckedStamp components, the test loop, EN/BN parity checks. Fast, strong at code, good with screenshots for spot checks. | **Default driver for Phases 1–2.** |
| **Claude Opus** | Phase 0 and the design-judgement passes: the initial review of `DESIGN.md`, the tab/header overhaul, the visual comparison of before/after at 390px, the copy tone on the longest guides. Slower and costlier, but better at the "does this look like a designed page" call. | **Use for the first pass of Phase 2 and the final QA of Phases 3–4, not for every edit.** |
| **DeepSeek** | Phase 1's bulk mechanical edits (the `text-[10px]`→meta swap, `transition-all`, radius normalisation) where the rule is unambiguous and the diff is large. Cheap and effective when the spec is exact. | **Good for the mechanical codemod; do not use it for the visual or copy judgement.** |
| **GPT ("astra")** | Not something I can verify in this workspace's model list, and a design-system change should not depend on an unverified model. If it is available to you and you want a cross-check on the strategy prose, use it as a third opinion. | **Optional cross-reader; not the driver.** |

### 12.3 One-sentence answer

**OpenCode with Claude Sonnet driving Phases 1–2, Opus brought in for the visual and copy QA, DeepSeek for Phase 1's mechanical codemod, and Claude Desktop as your screenshot-and-critique seat — with every phase gated on `npm run verify:build` before it counts as done.**

