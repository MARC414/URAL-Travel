# Homepage photographic cards — implementation and review handoff

Status: implementation and integration checks complete; prepared for PR review. Owner visual acceptance, merge and deployment remain separate gates.
Evidence date: 29 November 2026 (workspace execution date).

## Authority and boundaries

The owner approved only the bounded homepage-card completion plan in this conversation. Hero, UK navigation, airport suggestions, other index pages and unrelated incoming work are excluded. The current session branch remains `arena/e7c8bb14-ural-travel`; the plan's historical suggestion to use another branch was not followed.

Before edits, pre-existing tracked/untracked session work was preserved in a Git stash named `Preserve pre-existing session work before bounded homepage cards`. The shallow clone was unshallowed, then the current branch fast-forwarded to fetched `origin/main` at `c4a00d8` (PR #170). No unrelated work was discarded and no stash was blindly reapplied. The owner-supplied uploads remain untouched in `/tmp/arena-coding-uploads/`; selected production JPEG masters are in `src/assets/optimized-social/`.

## Implemented

- Completed the existing `EditorialCard` and `HomeEditorialCardsSection`; did not add a second section or change its App slot.
- All four records in both languages use the selected owner uploads: checklist, application envelope, extracted budget scene, aircraft at gate.
- Records remain in the existing section module, avoiding a parallel data source solely to match a historical file map.
- Compact 88×66 mobile / 112×84 tablet thumbnails; desktop retains side-by-side photo/text cards in a two-column grid. Descriptions are not clamped and Bengali wraps naturally.
- Updated the copy to the revised 29 November plan: independent choices, optional private paid help, own-quote budget, no implied global currency support.
- Gold eyebrow rule, emerald topic icons and small hover/focus arrow nudge use existing brand tokens and fonts.
- One-time 14px/400ms opacity/transform reveal via IntersectionObserver. Visible without JS/observer; reduced motion skips animation, runtime preference changes clear it, focused links never fade, and cleanup disconnects the observer. No scroll hijack, carousel or new runtime dependency.
- Shared component rendered into saved EN and BN homepages; English marker is required and fails the build if absent.
- Registered the actual 1200w image heights: 900 / 675 / 789 / 800. Added source rows, not fabricated source/licence claims. No visible captions or text overlays.
- Added card/section/reveal suites to package scripts and CI after the build.

## Asset preparation and deliberate departures

The owner explicitly selected the lower-left budget scene from `Cards All.png` and instructed using the supplied material rather than requesting another budget original. This overrides the earlier candidate/reshoot recommendation for this task. The production master is a crop of that scene, not the entire contact sheet; it includes cash as supplied, not an exchange-rate graphic or a quoted numeric price. It is upscaled from 760×500 to 1200×789; no claim is made that extra detail was recovered. This remains the least sharp source and the most appropriate asset for a future optional replacement.

ImageMagick was used directly for this isolated four-image batch. The existing bulk optimiser was not repaired or run against unrelated assets: `cwebp` was unavailable and its `set -e` counter increments need separate attention. No new image dependency or encoder was added to package.json.

Each selected image has 640/960/1200 WebP and AVIF derivatives. Measured AVIF sizes:

| Base | 640w bytes | 1200w bytes |
| --- | ---: | ---: |
| home_visa_checklist | 19400 | 52561 |
| home_application_help | 14136 | 32381 |
| home_trip_budget | 10154 | 18944 |
| home_flights_gate | 14564 | 29639 |

All meet 640w ≤30 KB and 1200w ≤150 KB targets.

## Verification

- RED check: strengthened section test initially failed because only two photos existed; it passes with four.
- `npm run lint` passed.
- `npm run build` passed with the existing bundle-size advisory.
- `npm run verify:build`: all 657 checks passed, including CI suite wiring and route preservation.
- `npm run test:editorial-card`, `test:home-editorial-section` (reads built EN/BN HTML), `test:home-card-reveal` passed.
- `npm run test:trip-estimator`: 42 checks passed; `test:home-positioning` passed.
- Real headless Chromium checks: EN/BN at 390/768/1280, four loaded photos, no horizontal overflow and no page errors. Normal-motion reveal, runtime reduced-motion switch and no-JS Bengali links passed. External network requests were blocked for deterministic inspection; partner functionality/field CWV are not inferred from this run.
- Browser evidence: `docs/handoff/evidence/homepage-cards/` contains six section screenshots and measured JSON. Local browser tooling was installed without saving package/lock dependencies, then `npm ci` restored the lockfile-pinned dependencies before the final build and verification.
- Measured EN section heights: 1170 / 983 / 623px; BN: 1137 / 960 / 600px at 390 / 768 / 1280. These are results, not proof of a particular reduction versus a locally measured baseline. No claim of zero CLS or field LCP improvement is made.

## Unit-plan reconciliation

| Units | Current result |
| --- | --- |
| U0 | Branch safely reconciled and explicit owner scope recorded here. Fresh pre-change browser/CWV baseline was not captured; no comparative performance claim. |
| U1 | Existing component completed, red photo test observed, component and reveal regressions pass. |
| U2 | Four selected photos prepared/registered and source records added; no homepage placeholders. Existing inline EN/BN records retained. |
| U2b | Inspected: English costs hub remains Bangladesh/BDT-specific, estimator unchanged. Revised 29 November plan treats hub reframing as optional/separate; card now only says use your own quotes. No costs-hub rewrite in this slice. |
| U3 | Existing App integration retained; both saved locales now contain four photographic links; CI suites registered. |
| U4 | Local build, regression and browser checks passed; owner visual acceptance still pending. Full field CWV/real-device matrix not claimed. |
| U5 | Deferred/out of scope: four other index pages require separate approval and PRs. |
| U6 | This handoff records actual implementation. Merge and deployment require separate explicit approval. |

## Next review

Open the running homepage preview and inspect this section in both languages, especially the narrow-screen text and budget crop. Owner may approve this slice or request a focused adjustment. No hero/UK-entry edits should be added to this release as a shortcut to a different outstanding task.

## Integration with subsequent merged homepage work

At the owner's request, fetched `origin/main` again and integrated `0f7b186` (photo-free guide strip, Visa assistance tile and homepage airport shortlist). Card changes were temporarily stashed, the current branch fast-forwarded, then the card stash reapplied cleanly. The pre-existing preservation stash was left intact.

- No card-branch diff in `src/App.tsx`, `HomeGuideNavigation.tsx`, `TravelpayoutsWidget.tsx`, `homePositioning.ts` or `CostPlanningGuide.tsx` against that merged base.
- Shared `index.html`, `scripts/prerender.ts` and CSS changes auto-merged without conflicts; saved homepage and discoverability regression suites pass together with the card suites.
- Fresh lockfile-pinned lint/build passed; all 657 build checks and **all 53 package.json test suites** passed against the integrated source. `git diff --check` passed.
- Browser screenshots and measurements above were captured before `0f7b186`; they document this unchanged card section, not a new visual audit of the merged hero or guide strip. No claim that unrelated costs/index redesigns landed is made solely from the owner's status report; this PR preserves fetched source and does not recreate those changes.
- PR creation authorised by the owner; merge/deployment not authorised by this request.
