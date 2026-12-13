# Handoff — Stage 2 repository cleanup — 2 December 2026

**Goal:** Leave the brand-check fix ready for GitHub review, then hand the remaining workbook takedown and gated Bangkok pilot to the owner and Claude Desktop.

**Unit:** E0 follow-up. **Branch:** local `fix/stage-2-brand-check`, based on GitHub `main` at `50746ba`. Keep it local. Existing untracked owner files are out of scope; do not stage, move or delete them.

## State and evidence

- E0 (`56bdc8b`) and the plan were already on GitHub `main`. The red Actions check was a false positive on `Stars` in a Klook product name. `npm run test:brand-mark` reproduced it; the new product-text test failed for the same reason before the fix. After the fix, all 16 checks passed, including the four banned icon names in imports and component references.
- `npm run verify:klook` passed all 36 checks. It validates the snapshot structure, not product availability. The 2 December 2026 data includes 2,633 activity placements ending on 31 December and 25 that start after the snapshot date.
- The Windows sweep passed 55 of 57 workflow npm commands on Node 24.18.0, including `npm run lint`, `npm run build` (317 canonical routes) and `npm run verify:build` (657 assertions). Hotel and visa routing timed out during Vite module loading, before assertions. Both unchanged test scripts passed on the project-pinned Node 22.16.0. GitHub has not run the fix.
- All three known workbook blobs are absent from the current tree, index, `public/` and freshly built `dist/`. Neither output directory contains spreadsheet workbook files or the legacy `/KLOOK/` directory. The build did not change the committed sitemap XML, sitemap text or RSS feed.
- At the 2 December HEAD-only recheck, the successful `c3b4d6f` Pages deployment returned `404` for all three workbook paths. The custom domain and the older `bfeb1b2` deployment both returned `200` with spreadsheet headers. No workbook was downloaded. The route/cache cause on the custom domain is not established.

## Files changed

- [`scripts/test-brand-mark.ts`](../../scripts/test-brand-mark.ts) — checks TypeScript syntax instead of matching words in raw source. Product strings, comments and JSX text no longer fail the guard. Other brand checks are unchanged.
- [`KLOOK-PARTNER-ASSETS.md`](../04-monetization/KLOOK-PARTNER-ASSETS.md) — corrected the hosting incident and separated it from public Git history.
- [`STAGE-2-EXPANSION-PLAN.md`](../04-monetization/STAGE-2-EXPANSION-PLAN.md) and [`STAGE-2-EXECUTION-REGISTER.md`](../04-monetization/STAGE-2-EXECUTION-REGISTER.md) — corrected the snapshot, expiry, tracking and owner gates. E0 inventory and site code were not changed.

## Decisions and dead ends

- Do not rename the Klook product, exempt the data directory or skip CI. It is the test's distinction between words and code that needed fixing.
- The failed check was on later commits. Reverting `c3b4d6f` would undo the repository cleanup; retrying its already-successful build does not address the observed routing difference or the old deployment.
- Tracked clicks measure referrals; a qualifying booking confirmed by the partner is the commission event. No projected earnings are evidence. Promo codes are uncleared and must not be used in copy, even though the strings are already in public Git.

## Next step — paste into Claude Desktop

```text
Guide me through stopping public access to three URAL Travel partner workbooks. Do not ask me to upload a workbook, share credentials or connect my repo. Do not retrieve or reproduce the download URLs or workbook contents, including from Git history.

First guide me to Cloudflare → Workers & Pages → my Pages project → Deployments and Custom domains. On 2 December 2026, HEAD returned 404 on the successful cleanup deployment for c3b4d6f but returned 200 with spreadsheet headers on uraltravel.co.uk and the old deployment for bfeb1b2. Help me identify what serves the custom domain and propose a narrow /KLOOK/ takedown there, plus a way to remove or restrict the old deployment without removing anything active. I will make any approved changes and verify only the three known paths with HEAD. Treat public Git history separately; do not rewrite or force-push.

The brand-check fix is already on my local fix/stage-2-brand-check branch. Do not redo it, push it, merge it or deploy anything. I will approve any GitHub step separately.

Stop before content work. Once I have contained both live exposures, GitHub CI is green, and I say “Start E1,” ask for the sanitized Bangkok shortlist, writing sample and CLAUDE-CONTENT-BRIEF.md. Draft only a small English/Bengali pilot for /destinations/thailand-guide and /hotels/bangkok-hotels and their /bn counterparts, with Bangladesh as the priority market. Review existing hotel picks before suggesting new ones. Separate availability, campaign dates, and hotel stay versus booking dates. Omit unverified prices, discounts, uncleared codes and any imagery without confirmed rights. No quotas, new routes, navigation, code or publishing.
```

## Open owner decisions

- Public takedown is open on the custom domain and old Pages deployment. `bfeb1b2` also remains reachable in public Git history. No Cloudflare setting, push, deployment or history rewrite was performed. Get separate owner approval for each external change.
- GitHub has not tested the local fix. An approved pull request from the fix branch can run CI without merging to `main`. Confirm Cloudflare Pages preview behaviour separately before any push.
- E1 is not started. After containment and green GitHub CI, the owner must explicitly say **Start E1**. The content reviewer still needs a verified Bangkok shortlist, an exemplar, image rights and a Bengali QA decision. Handle Japan drafting and inventory refresh for China separately.

## Getting back to work locally

```powershell
git status --short --branch
git log -3 --oneline
npm run test:brand-mark
npm run verify:klook
npm run lint
npm run build
npm run verify:build
```
