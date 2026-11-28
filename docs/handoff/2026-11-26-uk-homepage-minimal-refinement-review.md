# UK-led homepage positioning — minimal refinement for independent review

Date: 26 November 2026
Status: BRAINSTORM / REVIEW ONLY. Documentation requested by the owner; no application implementation, wireframe execution, publication, merge or deployment approval.

## Owner direction and latest clarification

The owner wants international recognition with UK-led promotion, while preserving concentrated Bangladesh guidance, Bengali support and existing content. UK relevance should be understated through useful pathways and ordering, not repeated UK labels or exaggerated claims.

The owner's latest concern is explicit: they do NOT want a massive homepage change. This clarification narrows the preceding conversational proposal. Retain the current homepage structure, section order, brand, imagery, typography, search position and overall character. Do not interpret the earlier broader strategy as permission to redesign.

This document is the review entry point for this specific proposal. Existing repository contracts still apply. Other agents should read this document and inspect the current source, then return an evaluation, NOT apply changes.

## Why refinement was proposed

Source review during this conversation found:
- The hero uses “Plan Your Trip / From Anywhere”, with flight/hotel shortcuts and four benefit pills.
- Similar capability messages appear in the post-hero strip; flight search is already available below the hero.
- The hero has a Bangladesh doorway but no UK equivalent.
- The flight widget's empty-field suggestions need review for Bangladesh-heavy initial ordering.
- `/uk` exists as an English-only hub; Bangladesh has actual EN/BN hub routes.

These are source observations, not a fresh production/browser audit. Reinspect current source and live rendering before confirming defects or proposing exact dimensions. The owner's stated duplication is the problem to evaluate; do not assume identical functionality solely from matching words.

## Proposed smallest useful change set — NOT approved for implementation

### 1. Simplify the existing hero in place

- Keep the existing headline: “Plan Your Trip / From Anywhere”.
- Keep the existing hero background, alignment, branding and visual treatment.
- Remove the four hero feature pills if review confirms they repeat the post-hero capabilities.
- Review flight and hotel shortcuts separately, not as one removal decision. Flight messaging repeats across the hero/strip, but a shortcut can still provide useful navigation. The hotel shortcut is NOT proved redundant merely because a hotel section exists lower down. Retain either shortcut unless a desktop/mobile before/after review shows its removal preserves discoverability. Do not remove functionality or introduce a replacement panel.
- Move the separate Bangladesh doorway into the repurposed strip below rather than repeat it in both places.
- Optional shorter supporting sentence for review: “Practical travel guides to help you decide what to arrange before you book.” No copy change is mandatory merely to create a visible difference.
- Do not add a UK hero link as well as a UK strip link; use one nearby regional doorway.
- Remove only spacing belonging to removed elements. Do not arbitrarily shrink/recompose the hero or move the search form. Check the before/after fold and remaining whitespace in a wireframe before implementation approval.

### 2. Repurpose the existing post-hero strip, not add a section

Proposed navigation, in this order:
1. UK travel guides → `/uk`
2. Bangladesh guides → `/bangladesh`, or `/bn/bangladesh` in Bengali
3. Planning tools → `/tools`, or `/bn/tools` in Bengali. These routes are confirmed in the current App route handling and navigation registry; live availability still needs checking before release.

- Retain the strip's location and established container styling; propose only the minimum visual adjustment needed to make links clearly interactive.
- Use three compact, styled navigation tiles: one icon, one descriptive label and one restrained directional arrow each. This supersedes the earlier plain-link-only wording. No oversized cards, supporting paragraphs or separate nested buttons.
- UK first, but the same component quality, label prominence and interaction affordances for Bangladesh and tools. Do not assign a different colour to every tile. The existing strip is navy: choose a coordinated URAL surface/contrast treatment in context, not a predetermined pale emerald tile that clashes with its neighbours.
- These navigate, so implement as semantic anchors if later approved, not action buttons. One whole-tile link with an accessible name; no nested anchors, decorative icons hidden from assistive technology, visible focus and comfortable touch targets. Gold should not become the fill of every tile or compete with the primary search action.
- Desktop: compact row. Mobile: wrap/stack as needed, without clipped Bengali text, horizontal scrolling or a forced fixed height. Evaluate total height against the existing stacked strip rather than assuming stacking is always compact.
- No repeated flight-search button, trust statistics, flags, extra paragraphs or carousel.
- UK first in reading order provides restrained emphasis without forcing every visitor into a UK journey.
- On the Bengali homepage, link to actual `/uk` and disclose English content where appropriate. Do not invent `/bn/uk`.
- “Source-backed guides” is better demonstrated in articles than turned into an ambiguous button without a real dedicated destination.

### 3. Refine empty-field airport suggestions on the international homepage

Suggested heading: “Suggested airports” (avoid implying measured popularity).
Proposed initial list:
- London Heathrow, United Kingdom — LHR
- Manchester, United Kingdom — MAN
- Dhaka, Bangladesh — DAC
- Kathmandu, Nepal — KTM
- Jeddah, Saudi Arabia — JED
- Madinah, Saudi Arabia — MED
- Dubai, United Arab Emirates — DXB

Behaviour to review:
- Empty From/To fields show a compact curated list; typing restores relevant worldwide matching.
- Sylhet/ZYL and Chattogram/CGP leave the initial international list, NOT the searchable airport directory.
- Do not silently select London or any airport on focus.
- Exclude the selected origin from destination suggestions.
- Use city/airport labels, not countries as airport values.
- Preserve keyboard navigation, touch access, swap, matching and valid partner handoffs.
- Preserve origin-based currency and manual overrides; language does not imply nationality or departure.
- Limit the international suggestion policy to the approved homepage context. Dedicated Bangladesh pages retain appropriate local usefulness. Inspect shared-widget callers before proposing implementation.
- Review result count, dropdown height and mobile viewport; seven entries must not mean seven permanently visible rows or an enlarged search bar.

## Selective external design reference — reviewed 26 November 2026

The owner supplied Perk HTML excerpts and a style-reference description, and explicitly stated URAL branding must never change and nothing should be applied without asking. Permission in the latest message covers updating this review record and checking the decisions, not implementing the design.

### Reference 1: animated number heading

- Borrow only the general ideas of a clear statement and reserving space to prevent layout shifts where genuinely needed.
- Do NOT introduce animated visitor/business/guide/savings counters, borrowed statistics or an oversized social-proof section. The supplied “12,000+ businesses” is another brand's claim, not URAL evidence.
- No counter is needed for this slice; do not build animation infrastructure just to use the reference.

### Reference 2: horizontal editorial card and directional action

- Borrow disciplined alignment, a clearly named destination, tonal surface separation and a restrained arrow.
- Reduce the full image/eyebrow/title/description/CTA pattern to the compact navigation tiles specified above. Do not import photographic cards into the strip.
- No duplicated title link plus separate CTA to the same destination inside a tile. No eyebrow repeating “UK” or “Bangladesh” above a label already naming it.
- Optional subtle arrow feedback only; respect reduced motion. No loaders, animation libraries or new dependencies.
- Treat supplied markup as inspiration, not production-ready code: Astro-specific attributes, repeated SVGs, tracking fields and loader machinery are not requirements for URAL.
- Do not copy the finance image or other third-party assets without appropriate rights.

### Brand boundary

Preserve URAL's existing navy, emerald, ivory and gold tokens, Inter/Source Serif/Bengali typography, logo and component conventions. Do not import Perk's electric lime, OTSono, fixed 28px radii, huge type, large spacing rules or whole-site no-shadow policy. Tonal separation can be applied locally without removing existing shadows elsewhere. Do not shrink typography or remove focus styling to mimic the reference.

## Self-review: corrected assumptions and open decisions

1. Earlier conversational diagrams simplified the order too much. Current source has the hero, the capability/stats strip, then the partner-logo strip before the main content/search area. Preserve the partner strip and other intervening content; do not claim the form is directly adjacent to the hero or move it to make a diagram true.
2. Similar words do not establish identical function. Removing repetitive benefit copy is different from removing a useful scroll-to-search link. Hero shortcut removal remains conditional; hotel-shortcut removal is especially unproven.
3. Plain links underspecified the owner's wish for a polished Bangladesh doorway. The current recommendation is the shared compact tile family, not an incidental underlined sentence and not a new card section.
4. Retain the existing navy strip by default. Earlier suggestions of a pale emerald Bangladesh-only surface were tentative and risk making one item look unrelated. Review all three together in the actual background context.
5. `/tools` and `/bn/tools` exist in source; this is no longer an unknown route. Do not confuse source existence with live deployment proof.
6. Empty dropdown suggestions currently depend on the first 14 directory entries, with merged results capped at 10. The curated proposal must not reorder the global airport directory as a shortcut. Scope the empty-query suggestion policy explicitly; inspect airport/city-code semantics and exact data entries before wiring it.
7. Seven airports are a proposed shortlist, not a seven-row minimum or a proven optimal count. Validate scrolling, on-screen keyboard, matching, exclusions and keyboard focus. Do not hide legitimate typed matches for the sake of UK positioning.
8. UK prominence is a design hypothesis, not a guarantee of UK acquisition or recognition. Broader editorial/distribution work remains deferred, not silently cancelled or approved.

Review evidence: read-only source inspection of the hero/strip/partner ordering in `src/App.tsx`, tools routes in App/navigation, and empty-query filtering in `TravelpayoutsWidget.tsx`. No browser usability measurement was performed. The reference was evaluated from the owner's supplied excerpts, not a verified full visual inspection of the external site.

## Explicitly outside the minimal homepage slice

The following were broader brainstorming ideas, not implementation instructions, and are DEFERRED pending separate review/approval:
- Reordering homepage sections or moving the flight-search form.
- New UK hero panel, journey chooser, planning checklist or regional-card section.
- Redesigning the UK hub or replacing its article layout.
- Changing homepage featured-guide membership, article titles or editorial ordering.
- New imagery, large background changes, navigation overhaul or a new top-level menu item.
- Article research/rewrites, new guides, Bengali UK hub creation or campaign production.
- Newsletter sending, outreach, social posting, paid promotion or analytics account changes.

A later UK promotion strategy can evaluate the existing UK Umrah/flight/logistics collection, verify volatile claims, choose one useful reader journey and distribute it with permission. That strategic direction does not authorise a larger homepage change now.

## URL and content preservation

Default recommendation: NO URL changes, redirects, domain migration or new `/uk/` article prefixes. The owner's earlier wording about URLs was ambiguous; renaming page addresses was not approved.

Preserve `/uk`, `/bangladesh`, `/bn/bangladesh` and every existing article URL. Preserve Bangladesh content, Bengali access, relevant DAC/BDT defaults and specialist guidance. No automatic geolocation, forced London departure, blanket GBP display or passport inference.

## Questions an independent reviewer should answer

1. Does the smallest proposal actually remove duplication without hiding useful actions?
2. Is the existing post-hero strip suitable for these three navigational links without structural redesign?
3. Are flight and hotel actions sufficiently discoverable after any hero shortcut removal, at desktop and mobile widths?
4. Are UK relevance and Bangladesh access clear without repeated labels?
5. Does the airport proposal fit the real widget's matching, focus and keyboard behaviour, and can its scope avoid changing specialist pages?
6. Are all link destinations real and language labels honest?
7. Is any proposed change unnecessary? Prefer omission to adding another component.
8. What are the precise affected files/components and the smallest before/after difference? Return findings, not edits.

Suggested source entry points: `src/App.tsx` (hero and post-hero strip), `src/data/homePositioning.ts`, `src/components/TravelpayoutsWidget.tsx`, `src/components/UkHubView.tsx`, `src/data/navigation.ts`, existing widget/home-positioning tests. Inspect actual ownership rather than assuming these are the only files.

## Approval gates

1. Owner reviews this minimal scope and independent evaluation.
2. If authorised, prepare a static before/after desktop/mobile wireframe and final copy only. No app edits yet.
3. Owner approves the exact wireframe, changed elements and implementation scope.
4. Only then implement and test the approved slice.
5. Publication/deployment needs explicit separate approval.

No forecast of rankings, recognition, traffic or revenue is a measured result. No implementation tests or builds were run for this documentation-only request.

## Separation from prior work

This proposal is separate from the exchange-rate/flight-notice changes discussed earlier and PR #167. Existing worktree changes belong to that earlier task; do not discard, bundle, commit or push them as part of reviewing this proposal. This document does not establish the current GitHub PR or deployment status; verify those if needed under a separately authorised task.
