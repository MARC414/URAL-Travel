# 16 — Content backlog, ordered (20 December 2026)

**Goal:** work through every pending content item in one ordered queue, so nothing is
started and then forgotten.

**Done when:** every item below is either shipped or explicitly dropped with a reason.

**Authority:** subordinate to `AGENTS.md`, `15-PAGE-BY-PAGE-EDITORIAL-PLAN-2026-12-19.md`,
`13-CONTENT-UPGRADE-PLAN-REDDIT-AUTHORITY.md`. This file is the queue, not a new strategy.
The owner's direction (20 Dec 2026): focus on **UAE** as the cluster, across BD and UK.

## Constraints

- One item at a time. Finish and verify before starting the next.
- Each item ends with `npm run build` + `npm run verify:build` green.
- No money figure without a date and source. No Reddit claim as a threshold.
- Bilingual items need both bodies; the contract is in `AGENTS.md` §2b.
- Nothing is pushed until its item is complete and verified.

---

## The queue

Ordered by: money first, then live accuracy risk, then cluster depth.

### Tier 1 — UAE cluster (owner's focus; highest eVisas value)

| # | Item | State checked 20 Dec | Why now |
|---|---|---|---|
| 1 | `/visa/dubai-visa` deep upgrade: question H2s, fee table, 6+ FAQs, eVisas panel | **Done 20 Dec 2026** — 7 FAQs (up from 3), 5 keyFacts, fee field carries no undated figure, eVisas panel already wired in `evisaProgram.ts` (`getUaePanel`) | The cluster's money page is its weakest page. eVisas offers 12 UAE packages from USD 322 |
| 2 | UAE cluster pillar page | **Done 21 Dec 2026** — `/blog/uae-visa-bangladesh-reconciliation-2026` reconciles u.ae (no AED fee), the eVisas bundle (USD 322), budget guides and Reddit; 6 FAQs, 3 AEO facts, 4 curated links, FAQPage schema in both locales. Claims fetched from u.ae + GOV.UK 20 Dec 2026 | Nothing owned "UAE visa Bangladesh" as a hub |
| 3 | Emirates ID explainer | **Dropped 23 Dec 2026** — u.ae publishes no new-card fee and no validity, deferring both to ICP, whose service pages could not be read | Unsourceable as an explainer. Re-open only if an ICP page is supplied |
| 4 | Golden Visa explainer | **Done 24 Dec 2026** — `/blog/uae-golden-visa-bangladesh-guide-2026`, built from u.ae (updated 28 Jul 2026): 5 categories, durations, the AED 2m / AED 250,000 figures, and an explicit "no fee published" reconciliation. PR #206-era branch `content/fix-halal-london`; scheduled for 24 Dec | High-intent UAE search, entirely absent |
| 5 | Abu Dhabi vs Dubai comparison | **Done 21 Dec 2026** — `/blog/abu-dhabi-vs-dubai-which-to-visit-2026`, PR #206 | Second city, no comparison page |

### Tier 2 — Live accuracy risk (unsupported claims shipping now)

| # | Item | State checked 20 Dec | Why now |
|---|---|---|---|
| 6 | **Thailand e-Visa owner page upgrade** | **"verified in late 2026 / actively enforced" still in `blogContent.ts` (2 hits); 267 pseudo-headings** | The source page is dated 30 Nov 2022. The claim of 2026 enforcement has no evidence behind it |
| 7 | Thailand Bengali parity | Same structure needed | §2b requires identical tables, FAQ and sources |
| 8 | **Malaysia eVisa upgrade** | **Unsupported BDT 80,000–120,000 threshold and BDT 3,800–4,200 fee still present (9 hits)** | No official source publishes either figure |

### Tier 3 — New URLs (after Tier 1–2 are green)

| # | Item | State checked 20 Dec | Why here |
|---|---|---|---|
| 9 | `/visa/sri-lanka-visa` | **Does not exist** | Largest BD gap. Combo itinerary mentions the ETA without answering the visa question. eVisas: $129 from |
| 10 | `/visa/kenya-visa` | Does not exist | eVisas: $79 from, eTA required |
| 11 | `/visa/cambodia-visa` | Does not exist | eVisas: $99 from |

### Tier 4 — UK (owner agreed, after BD)

| # | Item | State checked 20 Dec | Why here |
|---|---|---|---|
| 12 | Egypt destination + visa page | **Live 1 Jan 2027** — `/destinations/egypt-guide` (English-only UK guide; no `/visa/egypt-visa` by design). Dropped the "eVisas $99" line: GOV.UK publishes US$30 cash visa on arrival and a US$36 card-only Cairo digital visa from 1 Aug 2026 | UK needs a visa, zero Klook hotels so nothing competes |
| 13 | India destination + visa page | **0 pages** | Same as Egypt |
| 14 | UK Umrah visa guide: apply English-only decision | **Applied 1 Jan 2027** — `uk-passport-umrah-visa-eta-evisa-waiver-step-by-step` is English-only: `englishOnly: true`, every Bengali front-matter field and the `<!-- lang:bn -->` body section removed, slug added to `ENGLISH_ONLY_BLOG_SLUGS`, `/bn/blog/uk-passport-umrah-visa-eta-evisa-waiver-step-by-step` approved in `allowedRemovedPaths`. Build 195 EN + 179 BN; `test:blog-locale-gate` 6/6 (11 English-only) | Owner decided English-only on 19 Dec; applied on doc 17 row 28. The English article is unchanged |

### Tier 5 — Explicitly dropped

| Item | Why dropped |
|---|---|
| Thailand campaign removal | Not dead. `getThailandPanel` already puts the official portal first and discloses the Bangladesh exclusion. Correctly built |
| eVisas T&Cs enquiry | Owner: forget it |
| 30-day placement baseline | Owner: 21 visits so far, nothing notable to measure |
| UK passport eVisas coverage check | Done. API: **20 destinations, not 29**. UAE not offered to UK at all |

---

## Notes — verified facts for this work

**eVisas live data (API, 20 Dec 2026):**

- BD passport: 16 destinations, all eligible. UAE **12 packages, from USD 321.99, 60-day max stay**, single and multiple entry.
- UK passport: **20 destinations**, all eligible. **Saudi Arabia and Thailand are not offered.**
- The repo's `docs/evisas-gb-catalogue.md` says 29 — it is out of date.
- No package-level endpoint exists, so the government/service fee split is not public. One email is with the owner for that.

**eVisas commission:** 30% of the service fee, 1.5× for the first 180 days. The reader pays the same with or without an affiliate link; the commission comes from eVisas' margin. The earlier note that it "comes from the reader's pocket" was wrong and is withdrawn.

**UAE official facts (u.ae, checked 20 Dec 2026):**

- UAE embassies do not issue tourist visas.
- Apply direct via ICP or GDRFA Dubai.
- Airline visas require flying that carrier.
- 5-year multi-entry: 90 days per visit, extendable 90, all nationalities. Requires USD 4,000 balance, 180-day insurance, onward ticket.
- GCC resident eVisa: 30 days, extendable once.
- **u.ae publishes no AED fee.** The fee table must say "set at application" rather than invent an amount.

**Thailand source:** Royal Thai Embassy Dhaka, page dated 30 Nov 2022. BDT 60,000 pp / 120,000 family, or THB 20,000 / 40,000. Six-month statement plus solvency certificate. VFS PDF unopened (ECONNRESET). Embassy fee page renders fees as an image.

**Sri Lanka fee split (GOV.UK, checked 20 Dec 2026):** ETAs are issued **free of charge** and valid 30 days. eVisas' $129 starting price is therefore close to entirely service fee, which makes it the best-value BD eVisas product per dollar of commission. The commission is 30% of that service fee, so a Sri Lanka application through a referral link is the strongest earner on the BD list.

---

## Log

- **20 Dec 2026** — Plan written. Audited every item against the tree; all seven pending items confirmed still open. UAE visa page confirmed to have no eVisas panel despite 12 packages.
- **21 Dec 2026** — Tier 1 #2 shipped: `/blog/uae-visa-bangladesh-reconciliation-2026` (bilingual). Pillar is a site article, not a hub, per `13-CONTENT-UPGRADE-PLAN` §4. u.ae and GOV.UK claims re-fetched 20 Dec 2026; the under-25 age rule was dropped from the sourced claims because u.ae does not state it. Next in queue: Tier 1 #3 Emirates ID explainer, then #4 Golden Visa.
- **21 Dec 2026** — Tier 1 #5 shipped: `/blog/abu-dhabi-vs-dubai-which-to-visit-2026` (bilingual), PR #206.
- **23 Dec 2026** — Tier 1 #3 Emirates ID **dropped**: u.ae publishes no new-card fee and no validity, and the ICP service pages could not be read. Tier 1 #4 Golden Visa found sourceable (u.ae, updated 28 Jul 2026).
- **23 Dec 2026** — Fixed the `halal-london-city-guide` build debt (day 1 of `17-CONTENT-CALENDAR-REDDIT-PAA-2026-12-23.md`): five hosts registered, `City Guides` tab added, both routes in the manifest, search-index cap raised to 140 KB. verify:build 664/664 on `content/fix-halal-london`.
- **24 Dec 2026** — Tier 1 #4 Golden Visa shipped: `/blog/uae-golden-visa-bangladesh-guide-2026`, built only from u.ae (updated 28 Jul 2026), with an explicit "no fee published" reconciliation table. Same branch, `content/fix-halal-london`, scheduled for 24 Dec.
