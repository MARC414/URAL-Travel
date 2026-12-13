# UK Outbound Topical Cluster Plan

**Date:** 13 December 2026 · **Authority:** owner task "Start C" (build topical clusters around UK outbound destinations using the existing silo linker, with six-gate acceptance per article).
**Method sources:** [URAL Content Optimization Guide](../../URAL-CONTENT-OPTIMIZATION-GUIDE.md) · [10 — Content Upgrade Standard](../growth/10-CONTENT-UPGRADE-STANDARD.md) (six gates) · [Strategy index](../../00-URAL-STRATEGY-INDEX.md).

## 1. Scope and priority rule

Owner rule: **countries where a UK passport needs visa help come first, and countries already listed on the site are prioritised within that.**

- Pillar: `/uk` (English-only market hub; no `/bn/uk` page is generated).
- Spokes: articles and existing destination/visa pages linked from the pillar.
- Every new article must pass the six gates (body, ≥3 primary references, ≥4 internal links with ≥2 blog→blog and ≥1 hub/money, one relevant affiliate CTA, Bengali parity where the article serves Bengali readers, build proof). The `/uk` hub itself remains English-only by design.
- **English-only articles are a first-class option (owner rule, 13 December 2026).** An article written for readers the Bengali surface does not serve (UK passport holders, for example) ships with **no** Bengali twin; its slug goes in `src/data/englishOnlyBlogs.ts`, which drives the language switcher, sitemap alternates, `/bn` route generation and the `verify:build` gate. A Bengali twin is required only where the article is meant for Bangladeshi readers.
- Visa status for each country is a **claim to verify against the responsible official source at writing time** and to date in the article. Nothing here asserts a current rule from memory.
- No money figure ships without a date and a source (Number rule). No fixed FX constants in `src/`.

## 2. Existing inventory that anchors the clusters

| Surface | Existing URL |
|---|---|
| UK market hub | `/uk` (8 UK Umrah/Hajj/ATOL/UK261 articles) |
| Destination guides | `/destinations/{thailand,malaysia,dubai,singapore,maldives,nepal,kashmir,italy,paris,new-york,london}-guide` (11 live; China hub merged via PR #192, Shenzhen/Zhuhai hotel pages via #193; Japan hub still in an unmerged branch) |
| Visa guides | `/visa/{thailand,malaysia,dubai,singapore,maldives,nepal,saudi-arabia}-visa` (7 live; **no Pakistan, China or Japan visa page**) |
| Flight hub | `/flights` + hosted white-label search (`flights.uraltravel.co.uk`, GBP for UK airports) |
| Money/partner surfaces | eVisas campaign blocks (`src/data/evisaProgram.ts`), Klook hotels, Aviasales/Kiwi handoffs |

The silo linker already enforces first-occurrence semantic contextual links in `src/routes/BlogPostRouteView.tsx` (`CONTEXTUAL_INTERNAL_LINK_RULES`, the Koray Tugberk silo rule). New cluster links are added there, one rule per target URL, never duplicated.

## 3. Cluster priority (UK passport, site-listed countries)

Order follows the owner rule: visa help needed first, then site coverage, then commercial value.

### Cluster 1 — Pakistan (Kashmir) · advance visa required
- Hub: `/destinations/kashmir-guide` (+ `/visa/pakistan-visa` is **missing** and is the natural money page).
- Spokes (write first): UK-reader Pakistan e-visa walkthrough (published 13 December 2026); **Kashmir itinerary for UK readers (published 13 December 2026)**; Pakistan travel cost for UK readers (dated figures only).
- Internal links: spokes → kashmir-guide → pakistan visa page → `/uk` → flights.

### Cluster 2 — China · advance visa required
- Hub: China Destination Hub (merged, PR #192/#193) + Shanghai/Beijing/Shenzhen/Zhuhai hotel pages.
- Spokes: UK-passport China visa walkthrough; China trip planning for UK readers; city guides.
- Internal links: spokes → China hub → `/uk` → flights.

### Cluster 3 — Saudi Arabia (Umrah/Hajj) · existing cluster to deepen
- Hub: `/umrah` pillar + the eight `/uk` Umrah articles.
- Spokes: eVisa/ETA/Nusuk steps already exist; add the UK+eVisa panel work from Unit B and connect to `/visa/saudi-arabia-visa`.
- Keep Fard Hajj separate and linked.

### Cluster 4 — Thailand · long-stay and onward travel
- Hub: `/destinations/thailand-guide` + `/visa/thailand-visa`.
- Spokes: UK readers' Thailand entry options (short stay vs long stay vs DTV), Bangkok/Krabi planning.

### Cluster 5+ (later, lower priority because UK entry is typically short-stay friendly)
UAE, Malaysia, Singapore, Maldives, Nepal, Japan, and the Europe/US destinations. Confirm the current UK entry rule from the official source before writing; several are likely visa-free or visa on arrival, so these are travel-utility clusters rather than visa-help clusters.

## 4. Six-gate acceptance per article (normative)

1. **Body** answers one reader decision with dated primary sources.
2. **Sources** ≥3, primary first (`name`, `nameBn`, `url`).
3. **Links** ≥4 internal: ≥2 blog→blog, ≥1 hub/money; no dead/duplicate/self targets.
4. **Commerce** one relevant `affiliateCTA` (or a recorded decision that none is relevant).
5. **Locale parity** Bengali twin with the same facts, caveats and its own explicit links — **only where the article serves Bengali readers**. A UK-passport-only article is registered in `ENGLISH_ONLY_BLOG_SLUGS` instead.
6. **Build proof** `npm run lint`, `npm run build`, `npm run verify:build` exit 0 and the new anchors exist in `dist/` for every locale the article ships in.

A green build satisfies only gates 2 (structurally) and 6; it cannot prove 1, 3, 4 or 5.

## 5. Execution order

1. Cluster 1 (Pakistan) first: UK passport needs an advance visa and the site already has a Kashmir guide but no Pakistan visa page.
2. Cluster 2 (China) second: visa required, hub and hotel pages already merged.
3. Cluster 3 (Saudi) is enrichment of the existing UK Umrah cluster, not a new build.
4. Re-evaluate 4+ after 1–3 are measured.

Each article ships as its own unit: brief → draft EN → BN parity (or an `ENGLISH_ONLY_BLOG_SLUGS` entry) → gates → `verify:build` → report. Nothing is pushed or deployed without separate approval.

**Written and verified 13 December 2026 (branch `feat/uk-cluster-kashmir-spoke`, PR #194):**

- Cluster 1 spoke 1 — `/blog/pakistan-evisa-uk-passport-nadra-online-visa-walkthrough` (English-only; Pakistan High Commission London + NADRA sources checked 13 December 2026).
- Cluster 1 spoke 2 — `/blog/kashmir-itinerary-uk-passport-holders-azad-kashmir-visa-guide-2026` (English-only; FCDO Pakistan travel advice + entry requirements checked 13 December 2026; highlights the FCDO warning against all but essential travel to Azad Jammu and Kashmir).

## 6. Out of scope

- New destination hubs or locale variants not required by a cluster.
- Domain, language or deployment changes.
- Reviving archived calendars or UK-pivot plans.
- Removing or rewriting the unmerged Japan/China worktrees; they are separate branches.
