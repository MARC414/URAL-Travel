---
name: URAL Travel Intelligence
description: Bilingual editorial travel-intelligence platform for Bangladeshi travellers — navy/emerald/ivory/gold, Inter + Source Serif 4.
colors:
  navy: "#0B1426"
  navy-mid: "#1E293B"
  navy-soft: "#334155"
  navy-ramp-1: "#0F1F3D"
  navy-ramp-2: "#152844"
  navy-ramp-3: "#1A3055"
  emerald: "#0F4A3F"
  ivory: "#F5F1E8"
  ivory-subtle: "#FBF9F4"
  gold: "#F6B73C"
  gold-dark: "#D4941A"
  gold-ink: "#8A5A00"
  gold-light: "#FDF0CC"
  red: "#CE1124"
  surface-white: "#FFFFFF"
  surface-soft: "#F1F5F9"
  text-secondary: "#475569"
  text-muted: "#64748B"
  border-faint: "#F1F5F9"
  border-subtle: "#E2E8F0"
  border-default: "#CBD5E1"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Cambria, Times New Roman, serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  page-title:
    fontFamily: "Source Serif 4, Georgia, Cambria, Times New Roman, serif"
    fontSize: "clamp(1.75rem, 1.5rem + 1.4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  hero:
    fontFamily: "Inter, Noto Sans Bengali, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 4.5rem)"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, Noto Sans Bengali, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0"
  label:
    fontFamily: "Inter, Noto Sans Bengali, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0"
  eyebrow:
    fontFamily: "Inter, Noto Sans Bengali, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.12em"
  data:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  md: "10px"
  button: "12px"
  lg: "16px"
  xl: "24px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "80px"
  section-sm: "48px"
  section-lg: "128px"
  container-max: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    rounded: "{rounded.button}"
    padding: "14px 24px"
  button-secondary:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  card:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.lg}"
    padding: "20px"
  panel:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.xl}"
    padding: "24px"
  badge:
    backgroundColor: "{colors.gold-light}"
    textColor: "{colors.emerald}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  quick-answer:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.navy}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: URAL Travel Intelligence

## Overview

URAL is a **Read-first, Persuade-second** product. Readers arrive with a concrete
question ("what does a Thailand tourist visa cost me, and how long does it take?") and
the interface earns their trust by answering it plainly, then offering the next action.

The visual world is **editorial travel journalism on a navy ground**: a deep navy that
reads as credible rather than corporate, ivory/soft-neutral reading surfaces that keep
long-form text comfortable, and gold used as a *highlighter* — small, warm, decisive —
never as a large fill. Emerald is the quieter brand voice; it carries trust marks,
verified states and section identity.

Beside gold sits **St George's red** `#CE1124` — the red of the flag of England. Gold
highlights; red verifies. Red is the editor's pen and the wax seal: prose links, the
Checked Stamp, one cross rule per page and a deadline strip where a dated rule requires
it. It is never a second action colour. Gold stays the one colour that means "do this".
The full system is in [`docs/design/11-design-strategy-2026-12-24.md`](docs/design/11-design-strategy-2026-12-24.md) § 3.

Two typefaces carry two jobs, and this split is the point of the system:

- **Inter** is the product's voice — UI, body copy, navigation, every control.
- **Source Serif 4** is the publication's voice — section and page headings only.

Nothing else is a third voice. The rule that produced this document: **a family may not be
named in `--font-*` unless its file ships in `public/fonts/`.** Lora and Playfair Display
were previously named and never shipped, which silently rendered 205 headings in
Georgia/Cambria/Times — or an unpredictable Android serif. That class of bug is invisible
in code review and only appears on real devices.

## Colors

### Primary
- **Navy** `#0B1426` — the grounded base. Hero ground, footer, dark panels, primary text.
- **Navy ramp** `#0F1F3D → #152844 → #1A3055` — the hero diagonal gradient's intermediate
  stops (`135deg` from `navy`). These are documented brand values, not drift: the hero
  ground is a ramp, and the pre-hydration critical CSS re-expresses it as
  `rgba(15,30,56,.75)` / `rgba(21,38,68,.85)` overlays over the hero photograph.
- **Gold** `#F6B73C` — the editorial highlight. Primary CTA fill, active states, icons and
  rules on navy. On light surfaces gold is **fill, border, icon or rule only — never text**.

### Secondary
- **Emerald** `#0F4A3F` — brand trust voice. Section eyebrows, verified/checked marks,
  quiet authority where gold would be too loud.
- **Red** `#CE1124` — the flag red. Marks that something is *verified* or *required*.
  One token only: `red` (`#CE1124`) for shapes — seals, rules, crosses, icons, fills
  and underlines — and for text at **24px and above only**. There are no derived red
  tints or shades. Red takes 3–4% of a page, never becomes a primary button, never
  appears as small text, and never sits directly on gold.

### Neutral
- **Ivory** `#F5F1E8` — the warm light surface, used sparingly (alternate sections).
- **Soft white / surface-soft** `#FBF9F4` / `#F1F5F9` — default alternating section fills.
- **Text secondary / muted** `#475569` / `#64748B` — both chosen against measured contrast,
  not by eye. Muted is 4.76:1 on white.

### Named Rules
- **The Gold Ink Rule.** `#F6B73C` is 1.79:1 on white and `#D4941A` only 2.61:1 — neither
  is legible as text. Any gold-toned *text* on a light surface must use **gold-ink
  `#8A5A00`** (5.93:1 on white, 5.26:1 on ivory). This token exists for this reason only.
- **The Red Shape Rule.** `#CE1124` is 5.63:1 on white, 4.99:1 on ivory and 3.27:1 on
  navy. Red is a shape colour: borders, rules, crosses, icons, underlines and fills —
  on navy it clears the 3:1 non-text bar. Red *text* is allowed at 24px and above
  only; there is no small red text on any surface and no separate red text token.
  One token (`--color-brand-red`), no tints and no shades.
- **Gold highlights; red verifies.** Gold is the one action colour. Red has exactly two
  meanings — *verified* (the prose-link underline, the Checked Stamp, the Cross Rule)
  and *required / due* (dated deadline rules, form-error borders). Nothing decorative
  is red, and a red fill is never a primary button. One red device per viewport.
- **The Red Pen Rule.** Inline links inside prose keep navy text, weight 500, and are
  always underlined in red at 4px offset (underline 1.5px, 2px on hover); visited
  stays navy with the same red underline. Links in navigation, footer and cards are
  never red. Red is never the only signal for a link — the underline is always present.
- **The St George Rule.** The red cross is an editorial mark drawn inside the Checked
  Stamp and the Cross Rule divider. It is not a flag, not a badge, not a Union Jack and
  not a country marker anywhere in the layout.
- **The Taka Rule.** ৳ (U+09F3) renders on English pages and is deliberately excluded from
  every web-font `unicode-range` — it falls back to the system font. Adding it back pulls
  57 KiB of Bengali onto English routes. Guarded by `scripts/verify-build.ts`.
- **Never gray on colour.** Secondary text on navy is a tinted white (`white/75`–`white/80`),
  never a neutral gray.

## Typography

### Hierarchy

The 24 December 2026 ruling replaces the old 10px floor. Eight steps, nothing below 12px.

| Step | Face | Size | Weight | Line height | Tracking | Used for |
|---|---|---|---|---|---|---|
| Meta | Inter | 0.75rem (12px) | 500–600 | 1.5 | 0 | Labels, chips, table notes, stamp, tab labels, counts |
| Eyebrow | Inter | 0.75rem (12px) | 600 | 1.5 | 0.12em | The one uppercase page eyebrow |
| Caption | Inter | 0.875rem (14px) | 400 | 1.5 | 0 | Secondary prose, card excerpts, form hints |
| Body | Inter | 1rem (16px) | 400 | 1.6 | 0 | Prose, navigation, controls |
| Body-lg | Inter | 1.125rem (18px) | 400 | 1.55 | 0 | Lead paragraphs, QuickAnswer body |
| Card title | Inter / Source Serif 4 | 1.25rem (20px) | 600 / 700 | 1.35 | 0 | Card and list titles |
| Section | Source Serif 4 | `clamp(1.5rem, 1.25rem + 1vw, 2rem)` (24–32px) | 700 | 1.2 | −0.01em | Section headings (H2) |
| Page title | Source Serif 4 | `clamp(1.75rem, 1.5rem + 1.4vw, 2.5rem)` (28–40px) | 700 | 1.15 | −0.01em | Route H1 |
| Hero | Inter | `clamp(2.25rem, 6vw, 4.5rem)` (36–72px) | 900 | 1.08 | −0.02em | Homepage H1 only |
| Data | system mono | 0.75rem (12px) | 600 | 1.5 | 0.02em | Airport codes, prices, dates, counts |

> **The 12px floor — the old micro steps are abolished.** `label-micro` (11px) and
> `label-micro-sm` (10px) are retired. **Nothing in the system sits below 12px**, and
> `text-[10px]` / `text-[11px]` / `text-[9px]` are defects, not steps. On 24 December
> 2026 the source held 442 arbitrary sub-12px usages across 56 files (270 at 11px, 169
> at 10px, 3 at 11.5px), and 60% of home-page text was ≤12px with 79 elements at exactly
> 10px. That is the measurement the floor answers; it is not a stylistic preference.
>
> | Step | Before | Now |
> |---|---|---|
> | `label-micro` | 11px | **12px** — merge into Meta (`text-xs`, weight 600) |
> | `label-micro-sm` | 10px | **retired** — Meta at 12px |
>
> Why 12 and not 14: 12px is the practical minimum for Inter 400–600 on a mid-range
> Android at 1× and it is Unslop's "small labels, meta, counts" line; 14px as the floor
> would inflate pages that are already 28 mobile screens long or force content cuts.
> Raising type is not the same as adding words.
>
> **Landed 26 December 2026 (Phase 1, PR #221):** the 442 sub-12px utilities are now
> `text-xs`, `--text-xs--line-height` is 1.5, and `verify:build` fails on any sub-12px
> arbitrary text utility in `src/` or `scripts/prerender.ts`.
>
> **Tracking and case.** Letter spacing is 0 below 16px, -0.01em from 28px, -0.02em from
> 40px, -0.03em only at 56px+. Uppercase is limited to the one page eyebrow and the
> QuickAnswer label: tags, table heads, metadata, chips and buttons are sentence case.
> Bengali never takes tracking or uppercase (`letter-spacing: normal`), headings use
> `line-height: 1.45`, body 1.65-1.75.
>
> **T5 normalisation (Phase 3, 27 December 2026).** Every pre-existing ≥12px uppercase
> utility and `tracking-wide|wider|widest|[...]` utility outside the allowlist (page
> eyebrows `EditorialPageHero`/`HotelHero`, `.section-eyebrow`, `QuickAnswer`, the internal
> `DesignCatalogue` samples and the admin diagnostics) was removed, literal ALL-CAPS labels
> became sentence case and CSS-only labels (`.eyebrow-badge`, mega-menu/drawer headings,
> hotel partner labels, partner marquee eyebrow) now use tracking 0 and no uppercase.
> `verify:build` scans for regressions.
>
> **Weights.** Serif section headings and page H1 are **700**; the hero is **800**
> (Inter 900 only on the homepage hero); Inter headings are **600**. Black (900) is
> retired on desktop headings. This is a recorded waiver of Unslop's 400–500 default —
> see `docs/design/README.md`.

Heading roles are **not** font-size-only: `text-2xl sm:text-3xl` remains the standard
section heading step for existing pages, and pages are normalised to the table above as
they are touched. A single heading at a different size in the same run is a defect, not a
variation — the invalid class `sm:text-3.5xl` once shrank one homepage section by 20%
against its siblings while type-checking cleanly.

### Named Rules
- **Two voices, two jobs.** Serif on headings; Inter on everything else. Do not set body
  copy in the serif, and do not set headings in Inter to "fix" a layout.
- **Headings are the serif — with two named exceptions.** 189 of 212 headings use Source
  Serif 4. The exceptions are deliberate and enumerable:
  1. **Tool, widget and admin surfaces** use Inter (21 headings in `InteractiveTools`,
     the Travelpayouts widgets, `WhatsAppSupport`, `AeoInspector`). A calculator's internal
     headings belong to the interface, not the publication. See *Visitor mode*: Operate.
  2. **The homepage hero H1** is Inter 900. It is the LCP element, and it is rendered twice
     — once in `index.html`'s pre-hydration hero and once in React — so switching it to the
     serif means either preloading Source Serif 4 onto the critical path (+50 KB competing
     with the hero image) or accepting a visible font swap on the largest text on the page.
     Neither is worth it for one heading.

  **Uppercase tracked label-headings stay in Inter.** Uppercase plus 0.1em tracking is
  muddy in a serif below ~14px, so a small uppercase element marked up as a heading is a
  *label* wearing a heading tag; it takes the Inter label role, not the display face.
- **The Declared-Is-Shipped Rule.** No font family may appear in a `--font-*` token unless
  the file is in `public/fonts/` and declared in `index.html`'s critical CSS.
- **A heading class carries its own face.** `.ural-page-title` and `.ural-section-title` set
  `font-family` themselves. Before that they set only weight, leading and tracking, so all
  16 of their unstyled usages silently rendered in Inter — which is how the Privacy Policy
  page came to look like a different site. Never reintroduce a title class that leaves the
  face to the caller. Respect the
  `unicode-range` comments in `public/fonts/fonts.css`; each records a measured reason.
- **Bengali falls back correctly.** Bengali glyphs in a `font-serif` heading resolve to
  Noto Sans Bengali (Source Serif 4 contains no Bengali). This is expected and correct.
- **Mono is for data, not decoration.** Airport codes, prices, dates and tabular figures
  earn monospace. Small uppercase *labels* belong to Inter's Label role.

## Layout

- Container max `1200px`; mobile side padding `24px`.
- **Section rhythm is three tokens and no others:** `--section-py` 80px desktop / 56px
  mobile; `--section-py-sm` 48px / 40px; `--section-py-lg` 128px / 80px for the one
  major break per page (for example between the hero and the first working section).
  The old 40px/28px route-stack gap remains only between stacked widgets inside one
  section. No section invents its own vertical padding (`py-6 sm:py-8`, `p-6`,
  `space-y-N` on top-level blocks all map to a token). The 24 December audit measured
  home section gaps from 291px to 1,888px; that spread is the thing this rule closes.
  **Adopted in Phase 3 (27 December 2026):** the `.ural-section-py`, `.ural-section-py-sm`
  and `.ural-section-py-lg` utilities in `src/index.css` read those three tokens and are
  used by the `<main>` frame, the home page wrapper and editorial cards section, the
  `/destinations`, `/experiences`, `/tools` and `/costs` door pages and the cost guides.
- Backgrounds alternate to separate sections; the navy hero and footer bracket the page.
- Prose measure is constrained to roughly 65–75ch in article bodies. Card excerpts
  clamp to two lines; body paragraphs never run past 75ch. Long-form guides breathe;
  dense search/tool surfaces stay spatially predictable.
- Gaps group, borders separate only when grouping failed. Card padding `20px` desktop /
  `16px` mobile; label→title 8px, title→excerpt 8px, excerpt→meta 12px.
- Grids have no single-item last row at ≥1024px: 13 items in four columns becomes 12 plus
  a full-width featured card, or three columns of five.
- Homepage hero is left-aligned from `sm:` up, centred below it.

## Elevation & Depth

- Cards lift on hover (`translateY(-2px)`) with **one** soft offset shadow
  `0 12px 32px rgba(11,20,38,0.10)` — the only floating shadow in the system.
- **Three shadows, total:** flat (no shadow — the default for bordered cards), card
  `0 1px 2px rgba(11,20,38,0.05)`, float `0 12px 32px rgba(11,20,38,0.10)` for drawers,
  popovers and card hover only. **No shadow on chips, tabs, inputs or anything inside a
  card.** The 24 December audit found 34 distinct shadow declarations, many of them
  `shadow-xs` on tab chips; that is the drift this rule removes.
- **Shadows carry an offset and a soft blur.** A zero-offset coloured halo is decoration,
  not depth — the gold CTA glow was replaced with a downward-offset, blurred shadow in
  brand gold at low alpha.
- Dark panels use a `1px` white-alpha border (`rgba(255,255,255,0.08)`) instead of a shadow.

### Named Rules (motion)
- **The One Moment Rule.** The hero plays **one** authored entrance (`.hero-enter`:
  0.7s, `cubic-bezier(0.16, 1, 0.3, 1)`, 20px of travel). It previously ran the same
  fade-up on three elements with three different delays, which reads as an effect applied
  to the page rather than a composition arriving. Do not re-stagger a hero.
- **Never bounce or elastic.** Decelerating ease-out only. A spring or overshoot curve is
  the one motion pattern this system refuses outright.
- **The No-Crawl-Without-Control Rule.** A continuously scrolling strip must have a pause
  affordance for whoever is watching it. `PartnerLogoMarquee` pauses on `:hover` and
  `:focus-within`, which covers a mouse and a keyboard — but neither exists on a touch
  screen, where the majority of this site's readers are. There is deliberately **no Pause
  button**; instead, on `@media (hover: none)` the strip stops animating and becomes a
  swipeable, snapping rail, so the reader sets the pace. Reduced-motion gets the same
  treatment. **If you ever re-enable the animation on touch, you must restore a control.**
- **Animate from a visible default.** Reach for `animation-fill-mode: both` rather than
  setting `opacity: 0` in the base rule. A base `opacity: 0` leaves the heading permanently
  invisible if the animation never runs.

## Shapes

Radius scale: `6 / 10 / 12 / 16 / 24 / 9999px`. Chips, tags and tiny controls `6px`;
inputs, tabs and secondary buttons `10px`; primary buttons `12px`; cards `16px`; large
panels and the hero search widget `24px`; status badges `full` only. The old 20px step
and `rounded-3xl` cards are retired — the audit found six radii and several
`rounded-2xl`/`rounded-3xl` cards doing the same job. Nested radius is
`inner = outer − padding`, never below 4px. **Corner radius is a deliberate signal: a
square box is a pull quote or a table marker; a rounded box with a thick side stripe is
not used anywhere in this system.**

## Components

### Buttons
- **One primary action per screen.** A screen is the first viewport: inside it there is
  **one** gold-filled or navy-filled button. Everything else is secondary (outlined) or
  a text action. On `/tools`, the tool the reader came for is the primary.
- **Primary:** gold fill, navy text, `rounded` 12px, `font-bold` (700), min-height 48px
  (44px mobile), horizontal padding 20–24px, label 14px. Hover deepens to `gold-dark`
  with the float shadow; pressed `gold-dark`; focus 2px `gold-dark` ring, 2px offset.
- **Secondary:** white/transparent fill with a 1px `border-default` outline, navy text;
  on navy, `white/10` fill with a `white/30` border. Min-height 44px, label 14px/600.
- **Text action:** 14px/600 with an arrow, 44px tap height, no fill.
- **Minimum height 48px** on the primary hero action.

### Chips / Badges
- `rounded-full`, `12px`–`14px` horizontal padding, `text-xs` weight 600, tracking `0.12em`
  when uppercase. Badge fills are `gold-light` on light surfaces and `gold/15` on navy.
- Badges are **labels, not sentences** — keep them under six words.

### Cards / Containers
- **Corner Style:** `rounded-card` (16px) standard, `rounded-panel` (24px) panels. The old `rounded-lg` / `rounded-xl` class names were retired in the Phase 1 codemod (26 December 2026, PR #221); the 6/10/12/16/24/pill scale is the only radius scale.
- **Background:** white on soft-white sections; `bg-brand-navy/5` for inset callouts.
- **Shadow Strategy:** see Elevation. Flat at rest (border-defined), soft offset lift on hover only.
- **Border:** `border-subtle` `#E2E8F0` where a boundary is needed. **Never a thick
  coloured side stripe** — see Do's and Don'ts.
- **Internal Padding:** `20px` card, `24px` panel, `16px` card on mobile.
- **Card contents, in order:** meta row 12px (sentence case, no uppercase) → title 20px
  with **2-line clamp** → excerpt 14px/400 `text-secondary` with **2-line clamp**
  (≤ 18 words) → optional one fact line 12px (e.g. a checked date). The whole card is
  one anchor; the title underlines on hover. The audit measured `/blog` cards at
  708–866px tall with 7-line headings; the clamps are what close that.
  **Adopted in Phase 3 (27 December 2026):** `line-clamp-2` titles and excerpts ship in
  `DestinationsRouteView` landing cards, `VisaDirectoryCards`, `HotelDirectoryCards`,
  `EditorialCard` and `BlogIndexRouteView` cards (and the prerendered destination cards).
- **Card heights in a row differ by no more than one text line.** If a clamp is not
  enough, the card title is too long — shorten the card title, not the guide's H1.

### Door-page photo heroes
- **Adopted in Phase 3 (27 December 2026):** `/destinations`, `/tools` and `/costs` open with
  the shared `EditorialPageHero` (navy panel, serif page H1, photograph with gradient
  overlay); `/experiences` keeps its navy hero panel with the photograph as an absolute
  background layer under a navy gradient. `/visa` already carried its directory hero photo
  before Phase 3.
- **Image source:** `src/data/doorPageHeroes.ts` (`DOOR_PAGE_HEROES`) centralises the four
  door hero images, sizes and EN/BN alt text. The hero image is the only eager LCP image
  (`fetchpriority="high"`, AVIF preload in prerender); legacy text-only Bengali hub bodies
  (`/bn/experiences`, `/bn/tools`) do not preload a photo they do not render, and the legacy
  `/bn/destinations` body keeps its first directory card as the preloaded LCP image.

### Cost ledger
- **Adopted in Phase 3 (27 December 2026):** `TripCostEstimator` (result panel and cost
  breakdown) and `UmrahBudgetCalculator` (result card) render as a ledger: `.ural-ledger`,
  `.ural-ledger__figure`, `.ural-ledger__value`, `.ural-ledger__row`, `.ural-ledger__total`
  in `src/styles/ui.css`; figures use mono/tabular numerals; the total line carries a top
  rule. No copy, number, currency or source-date rule changed; `data-trip-estimate-total`,
  `data-trip-estimate-source` and `data-umrah-budget-total` remain in place.

### FilterTabs (filter strips)

One component, one look — replaces the four clipped `overflow-x-auto` strips the audit
found on `/blog` (9 tabs, 1,308px in a 912px box), the two `/experiences` strips and
the home "Travel Essentials" strip.

- **Container:** single row, `gap: 4px`, `padding: 4px`, radius 12px, background
  `surface-soft`, 1px `border-subtle` hairline, no shadow.
- **Tab:** height 36px (40px if it is the page's main navigation), padding 0 14px,
  label 13px/600, sentence case, tracking 0, radius 8px. Rest: transparent,
  `text-secondary`. Hover: white fill, navy text. Active: `brand-navy` fill, white text.
  Pressed: `brand-navy/90`. Focus: 2px `brand-gold-dark` ring, 2px offset.
- **Overflow affordance is mandatory:** when the row is wider than its box, the right
  edge fades (32px to the container background) and a 32px chevron button ("More
  topics") scrolls one tab width; the fade disappears at the end. On touch, edge fade
  only with `scroll-snap-type: x proximity`. A clipped strip with no fade or arrow is
  a defect.
- **Never wrap to two rows and never shrink a label to fit.** If more than six tabs
  cannot fit at 390px, use a select for that surface.
- **Markup:** `role="tablist"`, tabs `role="tab"` with `aria-selected` and
  `aria-controls`; the panel is `role="tabpanel"` `tabindex="0"`. Arrow keys move
  between tabs. Shared as `FilterTabs`; counts may follow the label at 12px/500.
- **Design/audit record:** `docs/design/11-design-strategy-2026-12-24.md` § 6.2.

### The Checked Stamp

- **Purpose:** makes the dated-source claim visible. It is URAL's signature element and
  replaces the invisible "last updated" line.
- **Form:** 28×28px square, radius 2px, 1.5px `brand-red` border with a 14px St George
  cross drawn in `brand-red` inside; beside it a 12px/600 sentence-case line in
  `text-primary`: `Checked 24 November 2026 · 3 sources`. On navy: gold border, the
  same `brand-red` cross (a shape) and ivory text. Minimum 32px height as a whole
  control.
- **Data rule:** the date is the page's real `updatedAt` and the count is its real
  reference count. **No page gets a stamp without both values from data.** If the count
  is zero, omit the count — never write a number. Undated pages do not get a stamp.
- **Behaviour:** a button with `aria-expanded` that reveals the page's source list, or
  an anchor to the sources section where one exists.
- **Placement:** directly after the QuickAnswer on guide pages; under the H1 on hubs
  and visa pages. **One per page.**

### Deadline strip

- `bg-bg-subtle` (warm ivory) surface, a 2px `brand-red` top rule (a left stripe is
  refused), a small `brand-red` calendar mark, and navy (`text-primary`) 14px/600 text
  in the shape "eVisa required · apply 7 days before departure". Used only where a
  sourced dated rule genuinely constrains action, and never on the same viewport as
  the Checked Stamp or the Cross Rule.

### Cross Rule and Next step

- A 1px `border-subtle` full-width hairline broken near the left by a 14px red cross;
  it marks the transition from "the answer" to the "Next step" block. **At most once
  per page.**
- The Next step block is one recommendation (a guide or a tool) with the reason in one
  line — this is where the reader is inspired, after being answered. It is the place
  for one secondary action, never a second primary.

### QuickAnswer (AEO answer block)
- **Purpose:** the direct, extractable answer to the page's core question. It appears
  **before** any affiliate CTA — see PRODUCT.md, Product Principles #1.
- **Markup:** `src/components/QuickAnswer.tsx`. Props: `id` (preserve verbatim — GuideJumpNav
  and the guide-map checks depend on these anchors), `label`, `children`, `bodyClassName`.
- **Style:** `rounded-panel` (24px), `bg-bg-subtle` (the warm ivory surface), `p-5`, and a
  `ring-1 ring-brand-navy/[0.07]` edge. Label is Inter at the Meta size (12px/600),
  uppercase, `tracking-[0.12em]`; it is the one other permitted uppercase label beside the
  page eyebrow. **Landed 26 December 2026 (Phase 1, PR #221):** the component in
  `src/components/QuickAnswer.tsx` now renders this Meta step (`text-xs font-semibold
  uppercase tracking-[0.12em]`) and a build guard asserts it; the retired 11px
  `tracking-[0.1em]` label is gone (see `docs/design/12-design-system-code-layer.md`).
- **It has no side stripe.** The seven copies it replaced each carried a 4px left border,
  which is the most recognisable generated-UI tell and the most common detector finding on
  this repo. The tinted surface, the defined edge and the label carry the block instead.
- Variants: route-level blocks use the default body (`text-sm sm:text-base`); blog prose
  passes `bodyClassName="text-base leading-[1.75] text-slate-800"` because article measure
  runs larger.

### Callouts (blog body)
- Four semantic types — Pro Tip (emerald), Key Fact (sky), Heads Up (amber), Insider Insight
  (violet) — set in `src/routes/BlogPostRouteView.tsx`.
- **Colour carries the type**, so it stays. What changed: the 4px left stripe became a full
  1px border in the same colour, and the emoji that stood in for icons (💡 🔑 ⚠️ 🔎) became
  drawn Lucide icons at 14px. Emoji as an icon system is refused by this design system.

### Blog FAQ and tables (blog body)
- **Adopted in Phase 3 (27 December 2026).** The visible FAQ section renders through the
  shared `Accordion` primitive in React and as native `<details class="ural-accordion__item">`
  / `<summary class="ural-accordion__summary">` in prerendered HTML; the heading keeps
  `id="blog-article-faq-heading"`. Markdown pipe tables and the `UmrahBudgetTable` marker
  render through `DataTable` in React and as `.ural-table-wrap` + `<table class="ural-table">`
  in prerender. Both paths share one parser, `src/utils/blogBody.ts`
  (`splitBlogBlocks`, `parseMarkdownTableBlock`, `MD_TABLE_SEPARATOR`).
- **Inline figures:** the `[[figure]]` marker renders the post's `inlineFigure` in both
  locales; no marker renders in pages without `inlineFigure` data.

### Hotel partner panel (Klook)

- **Implementation:** `src/components/KlookHotelSpotlight.tsx` and
  `src/styles/hotel-partner.css`. The stylesheet is imported by `src/index.css`
  so the panel is styled before JavaScript runs. The component stays route-lazy.
- **Three token layers:** existing `@theme` brand/type/spacing primitives feed
  the semantic `--surface-inverse`, `--content-on-inverse-*`,
  `--border-on-inverse-*` and `--accent-on-inverse` roles. Scoped
  `--hotel-panel-*`, `--hotel-pick-*`, `--hotel-action-*` and
  `--hotel-focus-ring` aliases control this component. Tune the role instead of
  scattering palette values across the English, Bengali and static renderers.
- **Reading hierarchy:** heading 20–24px; shortlist heading 18px; hotel names,
  area-fit text and actions 14px; metadata, source notes and disclosures 12px.
  Names wrap in full. Labels use Inter/Noto Sans Bengali; Bengali labels have
  normal tracking and headings use relaxed line height.
- **Layout:** the navy panel has a quiet edge and 16px/24px padding. Area groups
  have named list headings. Pick grids respond to available width; single picks
  fill their row. Links are at least 56px high; the primary action is at least
  44px high and wraps onto a full-width row on narrow panels.

| State | Property row | Primary action |
|---|---|---|
| Rest | Raised navy surface | Gold fill, navy text |
| Hover | Lighter surface, gold border; property name underlined | Gold-dark fill |
| Keyboard focus | 2px white outline, 3px offset | Same visible outline |
| Pressed | Stronger raised surface, gold border | Gold-dark fill, light border |
| Programme/link paused | Panel omitted | Panel omitted |

Feedback changes colour rather than moving content. Touch devices avoid sticky
hover styling; the shared reduced-motion rule suppresses transitions.

`scripts/prerender.ts` renders this same component, so cached HTML matches the
hydrated view. The commission disclosure is evergreen in both paths: it says
URAL may earn a commission and never publishes URAL's rate or the boost end
date — those are deal terms, not booking information for the reader. Both paths
share the visual roles, property URLs, accessible link names, source note and
navigation targets. A design edit does not update the feed's checked date or
establish new hotel facts.

### Article affiliate next step

- **Implementation:** declared per post as `affiliateCTA` (`provider`, `headline`,
  `body`) in `src/constants.ts`, with the Bengali override in
  `src/data/bengaliContent.ts`. The React route renders the panel; `scripts/prerender.ts`
  renders the same fields into the static page through `renderBlogAffiliateCtaHtml`.
- **One action per block.** The headline and body come from the post's own fields —
  never re-worded in the renderer — and the button label comes from
  `getAffiliateCtaButtonLabel()` so the two renderers cannot drift apart. The label
  names what the partner actually shows (fares, transfer quotes, eSIM plans).
- **The static page must carry it.** Until 2026-11-05 only one hardcoded slug emitted
  this block, so 34 posts rendered their next step after hydration and nowhere else.
  `verify:build` now asserts the declared partner URL, with a sponsored `rel`, in both
  the EN and BN file on disk.
- **Disclosure is evergreen.** `BLOG_AFFILIATE_CTA_DISCLOSURE` says URAL may earn a
  commission and that the reader pays the partner's price. It never states URAL's rate
  or an offer end date. Same rule as the hotel panel above.
- **A paused partner is not a dead end.** The URL resolves through
  `resolvePartnerUrl`; if that yields nothing the block is omitted rather than shipped
  as a link to nowhere.
- **Exemptions are explicit.** A ritual walkthrough may carry no commercial block; each
  exemption is one named line in `scripts/verify-build.ts` with its reason, never
  inferred from a missing field.

### eVisas assistance and advertising

- `EvisaPanels.tsx` and `styles/evisa.css` use the existing navy, gold, type and
  spacing conventions. eVisas is labelled as a private paid application service.
- The homepage uses one prominent `EvisaHomeSection` directly below the flight
  search: a 28–46px serif H2, a short hook and introduction, then the supplied
  widget on the left and a native-size square creative on the right, with the
  section's single partner button under that creative. Below 1024px they stack.
  The quick airport-code reference moved below the destination cards; the old
  horizontal ad and lower handoff card are removed.
- One visual eVisas creative per selected page. Horizontal placements switch to
  square below 768px; skyscrapers switch to square below 1024px. The 120×240
  vertical belongs beside native assistance copy. Supplied artwork is not cropped
  or stretched beyond its native dimensions.
- Bengali placements use localized native copy with the same commercial action,
  rather than embedding the untranslated English artwork. Programme pause hides
  eVisas promotions while each guide's official-source section remains available.
- Link emphasis follows its role, independently of `sponsored`: the official
  Thai portal is primary and the passport-qualified eVisas alternative is a text
  link. Every ad is labelled beside the creative ("Advertisement · Private, paid
  visa service"); the commission statement lives in the sitewide footer and the
  privacy policy rather than being repeated in each block.
- The prerenderer uses the same components, including the homepage handoff.
  The remote widget is marketing-consent gated, with a direct link retained in
  the initial HTML. Bengali introduces the same English partner widget with
  localized instructions; its square promotion uses Bengali native copy.
  Placement scope and verification evidence live in
  [the eVisas reference](docs/04-monetization/EVISAS.md).

### Article header and reading navigation

- **Shared rendering:** `BlogArticleHeader.tsx` supplies the byline, canonical
  publication/update dates, localized H1, responsive cover and complete-summary
  `QuickAnswer`. `BlogArticleNavigation.tsx` supplies the curated planning list,
  related-reading cards and five planning hubs. Both the React article route and
  the English/Bengali prerender branches use these components.
- **Header typography:** the article H1 scales from 28px to 38px. Bengali uses
  1.45 line height and normal tracking. Scoped rules in `src/index.css` override
  the critical shell's generic H1 styling; utility classes alone cannot do that.
  Flex gap keeps the heading, cover and summary separated even when the shell
  resets heading margins.
- **Reading links:** descriptive labels wrap in full, with a minimum 44px link
  target, an emerald focus outline and color-based hover/pressed feedback.
  Each related card is one native anchor. Modified clicks retain browser behavior;
  fragment links retain native scrolling.
- **Selection and localization:** `getArticleRelatedPosts` in
  `src/utils/blogPresentation.ts` ranks up to three guides from the canonical
  English article graph, then supplies localized titles and URLs. Planning links
  resolve legacy currency-tool aliases and preserve filters/fragments; duplicate
  destinations and self-links are omitted from the rendered planning list.
- **Content sources:** `src/utils/blogCoverImages.ts` owns article/card cover
  selection; `src/utils/blogSnippets.ts` owns the existing card/share answers.
  The visible QuickAnswer uses the complete article summary. Social JPEG
  derivatives retain their separate prerender asset map.
- **Regression coverage:** `scripts/articlePresentationChecks.ts`, called by
  `verify:build`, checks every published EN/BN pair in saved HTML and the actual
  React route. These checks establish rendering fidelity; the authored link
  destinations and Bengali prose still require editorial review.

### Hosted flight-search handoff

- The existing flight controls retain their layout and brand styling. Their primary
  native anchor opens `flights.uraltravel.co.uk` in a new tab, with a visible handoff
  note and sponsored link attributes. Keyboard form submission opens the same URL.
- The main scanner names its count **Adults** because that is what its search code
  sends. It carries the selected cabin and includes a return only for round-trips.
  The compact form explicitly states **one-way, one adult, Economy**.
- The compact form uses its own container width: stacked on narrow panels, two
  columns from 36rem and a single search row from 56rem. Its action must not squeeze
  into a two-column span based only on the viewport width.
- Incomplete route/date inputs explain what needs correction. Validity checks run
  before the primary handoff. Children and infants are added on the provider page.
- The hosted Page is not an iframe. The noindex legacy bridge gives cached frames
  an explicit new-tab link and keeps the flight-planner return link localized.

### Inputs / Fields
- **Style:** white fill, `border-default` `#CBD5E1`, `rounded-md` 10px. Label 12px/600
  sentence case; hint 14px; error state uses a `brand-red` border and a navy message
  that says what is wrong (never red text and never red alone).
- **Focus:** visible ring in brand gold or navy at 2–3px with offset. Never remove outline
  without an equivalent.
- **Disabled / error:** must be defined wherever a field exists; the flight and hotel
  search widgets are the highest-risk surfaces.

### Prose links
- Inline links inside guide prose, quick answers and FAQ answers keep navy text,
  weight 500, underlined in `brand-red` at 4px offset (underline 1.5px, 2px on
  hover/active); visited stays navy with the red underline. Red is the underline (a
  shape), so the text never turns red. The underline is always present — colour is
  never the only signal.
- Links in navigation, footer, cards and tabs are never red. Link text is descriptive
  ("Thailand e-Visa fee page", not "click here").
- **Adopted in Phase 3 (27 December 2026):** the `.ural-prose-link` class is applied to
  inline prose links inside blog bodies in both `BlogPostRouteView.tsx` and the
  prerendered HTML (internal and outbound links), matching the red underline above.

### Navigation
- **Local implementation, 19 November 2026; deployment requires separate owner approval.**
  `SiteHeader.tsx` uses two sticky navy rows in the existing 1200px container with
  24px side padding. Home and About Us stay visible at every breakpoint; the
  desktop utility row also contains Partners, Contact, existing search, WhatsApp
  and EN/বাংলা. The genuine wordmark and existing font files remain unchanged.
- Seven primary tasks: Destinations, Things to Do, Flights, Hotels, Visa Guides,
  Umrah & Hajj, Guides & Tools. Only the four grouped tasks have disclosures.
  Inter/Noto Sans Bengali remains the UI face: 14px/600 links, 18px panel titles,
  12px group labels and secondary descriptions. These approved navigation steps
  supplement the general typography ramp; they are not a new editorial type system.
- Destinations has four columns in **Middle East → Europe & UK → Asia → Americas**
  order. Saudi Umrah/entry cross-links lead; London leads Europe & UK; Pakistan
  links to the existing Azad Kashmir guide. Other panels have three columns.
  The bilingual publication-aware records in `src/data/navigation.ts` supply
  desktop, mobile and saved-HTML navigation; unpublished visas stay absent.
- Desktop starts at 1280px. Narrower layouts use a 420px maximum drawer with
  independently scrolling groups, localized names, visible focus, keyboard
  containment and ≥44px touch controls. Native parent anchors and separate
  disclosure buttons preserve modifier clicks. Escape, outside interaction,
  route changes and breakpoint changes close navigation predictably; a
  locale-only switch preserves the selected panel. Desktop panel surfaces are
  capped to the remaining viewport and scroll internally, including native
  no-JS disclosures; lower links must stay reachable in short desktop windows
  such as 1280×600.
- Gold marks active primary tasks. Email Updates/ইমেইল আপডেট is a utility-row
  text link (and the same text link in the mobile drawer), not a gold fill; it focuses
  the existing subscription card rather than implying an account. Consent and full
  search take priority over navigation. Explicit first-party overlays carry
  `data-ural-overlay`; unmarked third-party spillover remains suppressed.
- **Phase 2/3 layout (26 December 2026, PR #224):** desktop is a 40px utility row plus a
  64px primary row (104px); below 1280px the header is a single 64px row and the utility
  row is hidden. Past 120px of scroll `.is-shrunk` hides the desktop utility row. Touched
  anchor utilities clear the shared `--ural-header-offset` (6.5rem desktop, 4rem mobile).
  The mobile consent sheet caps at 34dvh (85dvh from `md`) with Customize in the heading
  row, one-click Reject All / Accept All and unchanged copy; the WhatsApp launcher is a
  44px icon button at `bottom-4 right-4` that renders nothing while consent is open, with
  back-to-top raised to `bottom-[4.5rem] right-4`. `StaticSiteNavigation.tsx` supplies
  native `<details>` and real links without JavaScript, then React replaces the shell.
  Its directory link is not a simulated search; interactive search/signup require
  JavaScript.
- Fragment-bearing routing restores the real section after lazy/localized
  rendering and font readiness instead of scrolling to page top. Locale switching
  and Back preserve the query/fragment and section clearance; stale pending work
  is cancelled.
- This implementation preserves page bodies and existing commercial/footer
  support blocks. It does not resolve wider catalogue, article or analytics debt.

## System in code (design system v2)

This section maps the contract above to the code that implements it. The living
catalogue is the fast check: open any page with `?admin&design` (for example
`/tools?admin&design`). It is owner/operator only, lazy-loaded behind `isAdmin`,
never prerendered, and absent from every sitemap and the site-search index.

### Token layers — `src/index.css`

| Layer | Where | What |
|---|---|---|
| Primitives / theme | `@theme` | Brand navy, emerald, ivory, gold and the single St George's red token (`brand-red`, shapes and ≥24px text only); `--color-bg-*`, `--color-text-*`, `--color-border-*`, `--color-surface-soft`; shape, elevation and easing (`--radius-chip/control/action/card/panel/pill`, `--shadow-card/float`, `--ease-out-soft`). |
| Legacy scale | `:root` | `--text-*`, `--fw-*`, `--lh-*`, `--ls-*` and `--container-*`. The legacy `--radius-sm/md/lg/xl/2xl/full` declarations were **removed in Phase 1** (26 December 2026, PR #221); radius tokens now come only from the semantic `@theme` scale. |
| Rhythm | `:root` + `@media (max-width: 767px)` | `--section-py` (5rem / 3.5rem), `--section-py-sm` (3rem / 2.5rem), `--section-py-lg` (8rem / 5rem). **Consumed since Phase 3 (27 December 2026)** by the `.ural-section-py`, `.ural-section-py-sm` and `.ural-section-py-lg` utilities in `src/index.css`, adopted by the `<main>` frame, home, door pages and cost guides. |
| Motion | `:root` | `--motion-fast: 150ms`, `--motion-base: 200ms`. Components use Tailwind's `duration-150` / `duration-200`. |

Generated utilities the primitives use: `rounded-chip|control|action|card|panel|pill`,
`shadow-card|float`, `ease-out-soft`. Never put a raw hex in a primitive; add or use a token.

### Shared primitives — `src/components/ui/`

| Component | File | Spec | Notes |
|---|---|---|---|
| `Button` (+ `buttonClassName`) | `Button.tsx` | Buttons | `primary` (gold, 12px, 48px / 44px mobile), `secondary` (outlined, 10px, 44px), `text` (44px, no fill). Light / navy tone. |
| `Badge` | `Badge.tsx` | Chips / Badges | `rounded-full`, 12px/600, `gold` / `neutral` / `navy`, optional uppercase at `0.12em`. |
| `Card`, `CardMeta`, `CardTitle`, `CardExcerpt` | `Card.tsx` | Cards / Containers | 16px card or 24px panel; flat at rest; 2px lift + float shadow only when `interactive`; 2-line clamps. |
| `FilterTabs` | `FilterTabs.tsx` | FilterTabs | tablist / tab, roving tab index, Arrow / Home / End keys, 36px (40px main-nav) tabs at 13px/600, 32px edge fade + "More topics" chevron on hover-capable pointers, scroll-snap on touch. |
| `CheckedStamp` (+ `hasCheckedStampData`) | `CheckedStamp.tsx` | The Checked Stamp | 28px square and 14px cross beside 12px/600 `Checked <date> · N sources`. Red only on the square border and cross (navy tone: gold border, red cross, ivory text). No date renders nothing; a zero count omits the number; button with `aria-expanded` or anchor to sources. Adopted after QuickAnswer in `BlogArticleHeader` and `CostPlanningGuide` when real `updatedAt` + reference count exist. |
| `DeadlineStrip` | `DeadlineStrip.tsx` | Deadline strip | `bg-bg-subtle` surface, 2px `brand-red` top rule, `brand-red` calendar mark, navy 14px/600 text. |
| `CrossRule` | `CrossRule.tsx` | Cross Rule and Next step | 1px `border-subtle` hairline broken by a 14px `brand-red` cross; light / navy. |
| `Accordion` | `Accordion.tsx` | FAQ / Callouts | Native `<details>/<summary>`, 48px summary, rotating plus mark. **Adopted in Phase 3 (27 December 2026)** for the blog FAQ section in `BlogPostRouteView.tsx` (prerender emits the matching `details`/`summary` markup). |
| `DataTable` | `DataTable.tsx` | Tables | Styled wrapper over the `.ural-table` element defaults. **Adopted in Phase 3 (27 December 2026)** for blog-body markdown tables and `UmrahBudgetTable` in `BlogPostRouteView.tsx` (prerender emits `.ural-table-wrap` + `ural-table`). |

Shared CSS that Tailwind utilities cannot express lives in `src/styles/ui.css`
(imported from `src/index.css`): `.ural-prose-link`, `.ural-filter-tabs__*`,
`.ural-accordion__*`, `.ural-table*`, `.ural-ledger*` and the reduced-motion block.

### Guards — `scripts/verify-build.ts`

The design-system section of `verify:build` asserts that:

- the single red token (`--color-brand-red: #CE1124`, with no derived red variant
  anywhere in `src/`) plus the shape, shadow, easing, motion and section-rhythm token
  declarations are present in `src/index.css`, and no legacy `:root` `--radius-*`
  declarations remain (the 6/10/12/16/24/pill scale is the only radius scale);
- the primitive files exist; `src/styles/ui.css` never uses `brand-red` as a text
  colour; and `src/components/ui/**` contains no raw hex, no sub-12px arbitrary text
  class, no `transition-all` and no thick coloured side stripe;
- `CheckedStamp` keeps its data rule in code, and `FilterTabs` keeps tab semantics, the
  edge fade and the overflow control;
- `DesignCatalogue` stays lazy, gated behind `isAdmin + ?design`, ships as its own chunk,
  and appears in no built HTML, XML or site-search-index file;
- the built CSS actually emits the new radius, shadow and easing utilities and the motion
  variables;
- **Phase 1 (blocking since 26 December 2026, PR #221):** `--text-xs--line-height: 1.5`
  is declared; a repo-wide scan of `src/` and `scripts/prerender.ts` finds 0 sub-12px
  arbitrary text utilities, 0 `transition-all` and 0 legacy radius classes or
  `var(--radius-*)`; and the QuickAnswer label uses the Meta step.
- **Phase 3 visual moments (blocking since 27 December 2026):** the shared blog parser
  (`src/utils/blogBody.ts`) drives both `BlogPostRouteView.tsx` and `scripts/prerender.ts`;
  built EN and BN blog pages render `ural-accordion__item` FAQ details, `ural-table-wrap` +
  `ural-table` tables and `ural-prose-link` anchors, with no raw `[[figure]]` marker; the
  four door pages carry their AVIF LCP preload with `fetchpriority="high"` and hero markup
  while legacy text-only BN hubs do not preload unseen photos; the built CSS emits the
  `.ural-ledger*` helpers and both calculators keep their total/source data hooks; the card
  clamps and `.line-clamp-2` compile; `.ural-section-py*` read the rhythm tokens and are
  adopted; and the T5 scan finds 0 non-allowlisted uppercase/wide-tracking utilities with
  only `.section-eyebrow` keeping `text-transform: uppercase` in CSS.

The repo-wide 12px-floor, named-motion and radius gates are **blocking** since Phase 1
(PR #221): before the codemod the source held 442 sub-12px usages and 107 code
`transition-all` usages outside `src/components/ui/`; the codemod removed them and
`verify:build` fails on any regression
(`docs/design/12-design-system-code-layer.md`).

### Adoption status

- **Phase 1 (26 December 2026, PR #221):** type floor, named transitions and semantic
  radius scale applied and guarded.
- **Phase 2/3 surfaces (26 December 2026, PR #224):** `FilterTabs` on `/blog`,
  `/experiences` and Travel Essentials; `CheckedStamp` on dated guides; Email Updates
  demoted in the 40+64px shrinking header; compact consent sheet; 44px WhatsApp launcher.
- **Phase 3 visual moments (27 December 2026, branch `design/phase-3-visual-moments`,
  pending owner visual sign-off and merge):** door-page photo heroes, calculator ledger,
  blog-body FAQ accordion/tables/prose links through the shared parser, card clamps,
  section-rhythm utilities, T5 label normalisation. `DesignCatalogue` remains the internal
  catalogue only.
- **Not deployed.** Production deployment needs the owner's separate explicit approval
  (`AGENTS.md`). The adoption sequence is in
  `docs/design/11-design-strategy-2026-12-24.md` §11 and
  `docs/design/12-design-system-code-layer.md`.

## Do's and Don'ts

### Do:
- **Do** answer the reader's question before presenting any affiliate CTA.
- **Do** put one primary action in each viewport; gold or navy fill only for that one.
- **Do** use red only as a shape — the Checked Stamp square and cross, the Cross Rule,
  the prose-link underline, the deadline top rule and calendar mark — or as text at
  24px and above; keep prose-link text navy.
- **Do** keep type at 12px or above, sentence case, tracking 0 below 16px.
- **Do** let gaps and the three section rhythm tokens group the page; clamp card
  titles and excerpts to two lines.
- **Do** text a date, price or code with `tabular-nums` so digits keep their column.
- **Do** use the navy/ivory/gold/emerald/red tokens from `@theme`; if a value is genuinely
  missing, add a token rather than a hex literal.
- **Do** ship a font file before naming it in `--font-*`, and keep
  `index.html`'s critical CSS and `public/fonts/fonts.css` in sync.
- **Do** keep both locales in step — a feature that works only in English is unfinished.
- **Do** verify changes at 390px, 768px and 1280px, and honour `prefers-reduced-motion`.
- **Do** theme the browser's own surfaces — `::selection` is brand gold on navy text, links
  carry a 3px underline offset, and the scrollbar is tinted via `scrollbar-color` in
  `src/index.css`. This is the cheapest signal that a page was built rather than assembled.
- **Do** give every interactive element a pressed `:active` state, not just hover and focus.
  The gap between tap and result is where a reader on a slow connection needs reassurance.

### Don't:
- **Don't** name a font family that has no file in `public/fonts/`. This is the defect that
  made 205 headings render in an accidental typeface.
- **Don't** put gold `#F6B73C` or `#D4941A` text on a light surface — use `gold-ink`.
- **Don't** put red on gold, gold on red, or use red as text below 24px on any surface;
  there is one red token (`brand-red` `#CE1124`), no tints or shades. Red is never a
  primary button, never decorative, and never a second action colour.
- **Don't** use the St George's cross as a flag, badge, Union Jack or country marker —
  it is an editorial mark inside the stamp and the divider only.
- **Don't** use a thick coloured `border-left`/`border-right` on a rounded card, list item
  or callout. It is the most recognisable AI-generated-UI tell; the quick-answer blocks use
  a tinted surface with a label instead. The deadline strip uses a top rule for the same
  reason.
- **Don't** ship a horizontally clipped filter strip without an edge fade and a scroll
  control; use FilterTabs.
- **Don't** let a card be taller than its neighbours because the excerpt was not clamped.
- **Don't** set grey text on navy or on any coloured ground — tint from the surface colour.
- **Don't** use monospace for decorative labels, or as a costume for "technical".
- **Don't** let an emoji stand in for an icon. Emoji render as a different picture in every
  OS and font stack; use Lucide (already bundled) or an authored SVG, one stroke weight.
- **Don't** write `opacity: 0` as a resting state for animated content — a blocked stylesheet
  then hides it permanently. Use `animation-fill-mode: both`.
- **Don't** set type below 12px. `text-[10px]` and `text-[11px]` are defects, not steps.
- **Don't** add uppercase tracking to anything but the page eyebrow and the QuickAnswer
  label, and never to Bengali.
- **Don't** use `transition-all`; name the property and keep the duration at 200ms or less.
- **Don't** add another staggered entrance animation per hero element, and never bounce or
  elastic easing.
- **Don't** add gradient text, glass/blur as decoration, or a zero-offset coloured halo.
- **Don't** fabricate flight schedules, statistics, testimonials, savings claims — or a
  "Checked" date for a page that has no dated, sourced content.
- **Don't** restyle third-party review or affiliate widgets as URAL's own content.
- **Don't** use `sm:text-3.5xl`-style invented class names — verify a class exists in the
  built CSS before relying on it.
