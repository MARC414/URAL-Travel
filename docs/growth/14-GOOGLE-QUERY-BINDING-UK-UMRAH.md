# 14 — Google Query Binding: UK Umrah Content Sprint

**Lifecycle: CURRENT WORKING PLAN — created 18 December 2026.**
Subordinate to [`AGENTS.md`](../../AGENTS.md), the
[master content guide](../../URAL-CONTENT-OPTIMIZATION-GUIDE.md), the
[acceptance contract](10-CONTENT-UPGRADE-STANDARD.md), the
[publication standard](11-PUBLICATION-STANDARD-V2.md), the
[AI answer-layer method](12-AI-ANSWER-LAYER-METHOD.md) and the
[Reddit authority plan](13-CONTENT-UPGRADE-PLAN-REDDIT-AUTHORITY.md).

**It authorises no deployment.** The owner's current task selects the work.

**Direction.** URAL is international. The UK Umrah cluster is an expansion, not a pivot. The
Bangladesh cluster stays. Each article still serves one market; this sprint serves the UK reader
while keeping the Bangladesh pages intact.

---

## 0. What changed, and why this is a new sprint

The earlier plan selected pages by the strength of their existing content gap. This sprint selects
them by **observed Google demand**. The owner supplied four Google “People also ask” blocks and two
“People also search for” blocks for UK Umrah on 18 December 2026. Those queries are the brief.

The result is narrower and more commercial than the earlier calendar: **12 existing articles**, not
12 new URLs. Seven are direct UK Umrah owners; five are supporting pages that already answer part of
the question. Nothing new is published until the citation baseline proves a gap.

**What this sprint does not do.** It does not create a page for every query. It does not turn URAL
into a package seller. It does not copy a competitor's price. It does not repeat an unverified fee.

---

## 1. Source log

| Source | What it supplied | Date | Status |
|---|---|---|---|
| Owner-supplied Google “People also ask” blocks | 10 unique questions across UK Umrah, Birmingham and 7-day packages | 18 Dec 2026 | **Observed query evidence** |
| Owner-supplied Google “People also search for” blocks | 16 unique terms, including Birmingham, 2026/2027, London, family and all-inclusive | 18 Dec 2026 | **Observed query evidence** |
| Live web validation searches | Current answer pages and their price claims for the same queries | 18 Dec 2026 | **Competitor claims, not verified facts** |
| URAL published inventory | 75 English articles and their rendered headings, tables and word counts | 18 Dec 2026 build | **Measured** |
| `dist/site-search-index.json` | Live titles, paths and summaries | 18 Dec 2026 build | **Measured** |

The transcript method (exact-phrase Google search, freshness, low reply count, answer from
experience, soft link) is the harvesting method. The difference here is that the query set is
already in hand; the work is to bind it to the right URL and settle the contradictions.

---

## 2. The query set, deduplicated

**24 unique queries.** They fall into seven intent buckets. A query is only useful if one page can
own the decision; a query that spans several pages becomes a section, not a new URL.

| # | Query, verbatim | Source | Intent bucket |
|---|---|---|---|
| 1 | Can I go to Umrah from the UK? | PAA | Feasibility |
| 2 | How much does a 7 days Umrah package from the UK cost? | PAA | Package cost |
| 3 | Can I wear a bra during Umrah? | PAA | Women's clothing/fiqh |
| 4 | How much does a 1-month Umrah visa cost? | PAA | Visa cost |
| 5 | How much do Umrah packages cost in Birmingham? | PAA | Package cost — Birmingham |
| 6 | Which travel agents in Birmingham offer Umrah packages? | PAA | Agent selection |
| 7 | How much does Umrah cost in the UK? | PAA | Total cost |
| 8 | What is the cheapest way to perform Umrah from the UK? | PAA | Cheapest route |
| 9 | What is the average cost of Umrah from the UK? | PAA | Total cost |
| 10 | How much is the cheapest Umrah? | PAA | Cheapest route |
| 11 | Birmingham umrah package price | Related | Package cost — Birmingham |
| 12 | Birmingham umrah package | Related | Package cost — Birmingham |
| 13 | Cheap Umrah packages | Related | Package cost |
| 14 | Umrah packages 2026 | Related | Seasonality |
| 15 | Umrah packages UK | Related | Package cost |
| 16 | Birmingham to Jeddah | Related | Flights |
| 17 | Umrah packages 2026 UK | Related | Seasonality |
| 18 | Hidayah Umrah | Related | Named-agent vetting |
| 19 | Cheapest umrah from uk 2027 | Related | 2027 cost |
| 20 | Family Umrah packages | Related | Family |
| 21 | Cheap Umrah packages 2027 | Related | 2027 cost |
| 22 | Umrah packages 2027 from UK | Related | 2027 cost |
| 23 | Umrah packages from London | Related | Departure airport |
| 24 | Umrah packages all-inclusive | Related | What is included |

**What the set proves.** The reader is not asking “what is Umrah”. They are asking whether they can
go, what it costs, which airport, which agent, what the visa costs, what to wear, and whether a
package is genuinely all-inclusive. Those are decision questions, and most competing pages answer
them with an undated “from £X” headline.

---

## 3. The binding rule

One primary owner per query. The owner is the page a reader should land on after the query. A second
page may support it, but it must not repeat the same answer block.

| If the query is about… | Primary owner | Supporting owner |
|---|---|---|
| Whether Umrah is possible from the UK | UK Umrah hub | UK visa guide |
| Total cost, average cost, cheapest route | UK Umrah hub | UK packages guide |
| 7-day, Birmingham, London, all-inclusive packages | UK packages guide | UK flights guide |
| Agent or brand selection | UK packages guide | UK fraud guide |
| Visa cost, 1-month visa, ETA/e-visa/waiver | UK visa guide | UK hub |
| Birmingham to Jeddah, airports, connections | UK flights guide | UK packages guide |
| 2027 dates and Ramadan pricing | Ramadan Umrah 2027 guide | UK packages guide |
| Family rooms, elderly access, quad rooms | Family/elderly hotels guide | Accommodation guide |
| Women's clothing, bra, ihram | Women's Umrah guide | Ihram/miqat guide |

---

## 4. The 12 sorted articles

**12 of 75 published English articles qualify for this sprint.** The other 63 are not deleted or
deprioritised forever; they are outside this query set.

### 4.1 Direct UK Umrah owners — 7

| # | Title | Slug | Queries owned | Current state (measured) | Upgrade job |
|---|---|---|---|---|---|
| 1 | **Umrah and Hajj from the UK (2026): Visas, Nusuk & ATOL** | `umrah-hajj-guide-united-kingdom-2026` | 1, 7, 8, 9, 10, 14, 15, 17, 19, 20, 21, 22, 23, 24 | 3 tables, ~3,930 words | Add a dated “what it costs” table and a one-line answer to “can I go?”. Reconcile the £449–£1,195 range. |
| 2 | **UK Umrah Packages (2026): ATOL, Agent Checks & Costs** | `uk-umrah-packages-atol-operator-checks` | 2, 5, 6, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24 | 1 table, ~3,930 words | Add Birmingham, London and 7-night price tables; define “all-inclusive”; add a named-agent vetting section (no directory). |
| 3 | **Umrah Visa for UK Passports (2026): ETA vs e-Visa vs Waiver** | `uk-passport-umrah-visa-eta-evisa-waiver-step-by-step` | 1, 4 | 2 tables, ~3,800 words | Add a dated fee table for ETA, e-visa, waiver and a 1-month/30-day stay; separate government fee from agent service fee. |
| 4 | **UK to Saudi Flights for Umrah (2026): Direct Routes and Dated Fares** | `uk-to-saudi-flights-umrah-direct-or-connecting` | 16, 23 | 3 tables, ~3,855 words | Add a Birmingham-to-Jeddah block (no non-stop; realistic connections) and a London/Manchester/Birmingham comparison. |
| 5 | **Ramadan Umrah 2027 From the UK: Dates and Dated Fares** | `ramadan-umrah-2027-uk-dates-fares-last-ten-nights` | 19, 21, 22 | 4 tables, ~4,340 words | Add an off-peak 2027 baseline so “cheapest 2027” is not answered only with Ramadan prices. |
| 6 | **Madinah First or Jeddah First? UK Umrah Routings Compared** | `madinah-first-uk-umrah-routings-open-jaw-stopover` | 16, 23 | 4 tables, ~4,120 words | Add a Birmingham-origin routing line and a “which airport should I use?” summary table. |
| 7 | **UK Hajj & Umrah Fraud: Checks, Cases & Money Recovery** | `uk-hajj-umrah-fraud-guide` | 6, 18 | 2 tables, ~4,140 words | Add a “how to vet a named Birmingham agent” checklist and a brand-name caution. Do not create a brand page. |

### 4.2 Supporting cluster pages — 5

| # | Title | Slug | Queries supported | Current state (measured) | Upgrade job |
|---|---|---|---|---|---|
| 8 | **Hajj 2027 From the UK: Dates, Registration and Costs** | `hajj-2027-uk-dates-nusuk-registration-cost` | 19, 21, 22 (season context) | 7 tables, ~4,570 words | Add one “Hajj is not Umrah” boundary line and link the 2027 Umrah page. Do not merge the two. |
| 9 | **Family and Elderly Umrah Hotels: Ground Access and Quad Rooms (2026)** | `family-elderly-umrah-hotels-ground-access` | 20 | 0 tables, ~3,340 words | Add a family-package vs DIY table: what a package includes, what it does not, and when a quad room is not suitable. |
| 10 | **Umrah for Women: Visa, Rawdah & Religious Guidance** | `umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates` | 3 | 0 tables, ~3,800 words | Add a direct “can I wear a bra?” answer with a clothing table and a clear “this is guidance, not a fatwa” line. |
| 11 | **Ihram & Miqat Rules: Dhaka to Jeddah Flights** | `wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules` | 3 (support) | 0 tables, ~4,025 words | Add a women's-clothing row and link the women's guide. Keep the Bangladesh departure focus. |
| 12 | **Hajj and Umrah Accommodation Guide: Makkah and Madinah (2026)** | `hajj-umrah-accommodation-guide-makkah-madinah` | 20, 24 (support) | 0 tables, ~3,250 words | Add an “all-inclusive package vs room-only” table and a family-room check. |

### 4.3 What was not sorted

- **63 other English articles** do not own a query in this set. They stay live and unchanged.
- **No new URL is approved.** The two earlier candidates (visa-on-arrival with a US/UK/Schengen
  visa; Umrah from the UK with children) remain parked.
- **No page for “Hidayah Umrah”.** A brand query is not a reason to publish a brand page; it is a
  reason to teach the reader how to vet any named agent.

---

## 5. The gap map: what the current pages do not answer

These are the query-level gaps that justify the upgrades. They were checked against the rendered
pages, not guessed from titles.

| Query | Current gap | Where the answer goes |
|---|---|---|
| Can I wear a bra during Umrah? | No page contains the word “bra”; the women's guide has no table | Women's guide: direct answer + clothing table |
| How much does a 1-month Umrah visa cost? | UK visa guide compares routes but has no 30-day cost row | UK visa guide: dated fee table |
| How much do Birmingham packages cost? | UK packages guide has one table and no Birmingham block | UK packages guide: Birmingham table |
| Which Birmingham agents? | No agent directory, by design | UK packages guide: vetting checklist, not a list |
| Birmingham to Jeddah | Flights guide covers airports but the Birmingham decision is buried | Flights guide: Birmingham block |
| 7-day package cost | No dated 7-night range | UK packages guide: 7-night table |
| Average cost / cheapest | UK hub has no single reconciliation table | UK hub: cost reconciliation |
| All-inclusive | The phrase is used by competitors, not defined | UK packages guide: inclusions/exclusions table |
| 2027 cheapest | Ramadan page is the only 2027 cost page | Ramadan page: off-peak 2027 baseline |
| Family packages | Family hotels page is about rooms, not packages | Family hotels: package vs DIY table |

---

## 6. The contradiction ledger (recorded 18 December 2026)

**These are claims by third-party pages, not verified facts.** They are recorded to show why the
reader is confused. URAL does not copy them into copy; it publishes its own dated, sourced figure or
it publishes no figure.

### 6.1 Seven-night UK package claims

| Claim | Publisher type | What it appears to include | Date seen |
|---|---|---|---|
| from £449 | UK agent | 7 nights, visa, flights, hotels, transfers | 18 Dec 2026 |
| from £490 | UK agent | 7 nights, 3-star, flights | 18 Dec 2026 |
| from £500 | UK agent | 7 nights, four sharing | 18 Dec 2026 |
| from £535 | UK agent | 7 nights, 3-star | 18 Dec 2026 |
| from £543 | UK agent | 7 nights, four sharing, Manchester | 18 Dec 2026 |
| from £549 | UK agent | 7 nights, 3-star, all-inclusive | 18 Dec 2026 |
| from £594 | UK agent | 7 nights, 3-star, London | 18 Dec 2026 |
| from £602 | UK agent | 7 nights, 3-star | 18 Dec 2026 |
| from £645 | UK agent | 7 nights, all-inclusive | 18 Dec 2026 |
| from £695 | UK agent | 7 nights, 3-star | 18 Dec 2026 |
| from £723 | UK agent | 8 nights, flights and hotels | 18 Dec 2026 |
| around £1,000 | UK agent | “very basic” package | 18 Dec 2026 |
| £1,195 | UK agent | 7 nights, 5-star | 18 Dec 2026 |

**Why they differ:** room occupancy (quad vs double), star rating, airport, season, whether flights
and visa are included, and whether “from” is a real departure date or a teaser. The page must state
those variables, not pick a winner.

### 6.2 Birmingham package claims

| Claim | Publisher type | What it appears to include | Date seen |
|---|---|---|---|
| from £500 | UK agent | 7 nights with flights, shared quad | 18 Dec 2026 |
| from £540 | UK agent | 5 nights, 3-star | 18 Dec 2026 |
| from £559 | UK agent | 7 nights, 3-star, four sharing | 18 Dec 2026 |
| from £611 | UK agent | 7 nights, 3-star, four sharing | 18 Dec 2026 |
| from £621 | UK agent | live deals, four sharing | 18 Dec 2026 |
| from £665 | UK agent | 7 nights, four sharing | 18 Dec 2026 |
| from £695 | UK agent | 7 nights, 3-star | 18 Dec 2026 |
| from £699 | UK agent | 7 nights, 3-star | 18 Dec 2026 |
| from £765 | UK agent | 12 nights, 3-star | 18 Dec 2026 |
| from £830 | UK agent | 7 nights, 4-star, four sharing | 18 Dec 2026 |
| up to £1,115 | UK agent | 12 nights, 5-star | 18 Dec 2026 |

### 6.3 One-month Umrah visa claims

| Claim | Publisher type | What it appears to cover | Date seen |
|---|---|---|---|
| £100–£160 | visa agent | 1-month visa, processing method varies | 18 Dec 2026 |
| £100–£130 | UK agent | 30-day visa | 18 Dec 2026 |
| SAR 535 (about £114) | charity guide | e-visa, application and medical insurance included | 18 Dec 2026 |
| $80 + $10.5 + $10.5 + insurance | official Saudi portal snippet | visa fee, digital services, insurance services | 18 Dec 2026 |
| SAR 300 (about £64) | ministry FAQ cited by a guide | visa fee only, insurance extra | 18 Dec 2026 |
| SAR 50 (about £10) | visa guide | ETA for British citizens | 18 Dec 2026 |

**Why they differ:** government fee vs agent service fee vs insurance vs processing speed. The page
must separate the three lines. A single “visa costs £X” sentence is the error.

### 6.4 The clothing question

Live answers converge on: women may wear ordinary undergarments, including a bra, during Umrah;
women do not wear the men's ihram garment; modesty and comfort are the constraints. One commercial
page adds a “pilgrimage bra” with no metal underwires. **This is a religious ruling, not a price.**
URAL must cite a recognised scholarly or official source before publishing a definitive answer, and
must state that it is guidance, not a fatwa.

---

## 7. The upgrade method, per article

Every one of the 12 follows the same sequence. This is the “another kick” — the binding is only the
first step; the page still has to be rebuilt to the acceptance contract.

### Step 1 — Freeze the page's job in one sentence

> This page helps a [reader] decide [decision] when [condition], and tells them when the advice
> changes.

If the sentence needs “and also”, the page is trying to own two decisions.

### Step 2 — Put the direct answer in the first 40–80 words

No history, no “planning a trip can be exciting”. Answer the query, date the answer, and state the
scope. The Quick Answer block stays markdown-free.

### Step 3 — Add the reader line and the change condition

> **Who this is for:** …
> **When this advice changes:** …

For the UK cluster, the change condition is usually passport (British vs Bangladeshi vs other),
residence (UK vs abroad), Hajj season, and whether the reader is booking a package or DIY.

### Step 4 — Turn every H2 into the reader's question

The measured pages still use numbered headings such as “1. The short answer”, “2. What ATOL actually
protects” and “3. What ATOL does not cover”. Replace them with the query language:

- “Can I go to Umrah from the UK?”
- “How much does a 7-day Umrah package actually cost?”
- “How much do Birmingham packages cost?”
- “Which Birmingham agents are safe to book with?”
- “How much does a one-month Umrah visa cost?”
- “Can I wear a bra during Umrah?”
- “Is an all-inclusive package really all-inclusive?”

### Step 5 — Make every comparison a table

The measured gaps are concrete: the family, women's, ihram and accommodation pages have **0 tables**;
the packages page has **1**. A table is the answer layer an AI engine can extract. Minimum tables:

| Page | Table to add |
|---|---|
| UK hub | Total-cost reconciliation: package vs DIY, 7 vs 10 vs 14 nights |
| UK packages | Birmingham / London / Manchester × 7-night × star rating; inclusions/exclusions |
| UK visa | ETA vs e-visa vs waiver × fee × validity × stay × insurance |
| UK flights | Birmingham / London / Manchester × non-stop? × connection × dated fare |
| Ramadan 2027 | Off-peak vs Ramadan × 7 nights × 3/4/5 star |
| Madinah-first | Routing × airport × time × fare × ihram implication |
| Fraud guide | Agent check × what it proves × what it does not |
| Family hotels | Package vs DIY × what is included × family suitability |
| Women's guide | Clothing item × permitted? × condition × source |
| Ihram guide | Garment × men × women × exception |
| Accommodation | All-inclusive vs room-only × inclusions × family check |
| Hajj 2027 | Hajj vs Umrah × visa × permit × season |

### Step 6 — Reconcile, do not repeat

Where the ledger shows a range, the page prints the range, the variables and the date. It does not
print one competitor's “from £X” as if it were the price. If URAL cannot verify a figure, it says so
and links the official source.

### Step 7 — One CTA, one handoff

The CTA must match the decision: flight search for the flights page, ATOL checker for the packages
page, Nusuk for the permit step, visa handoff for the visa page. No article CTA promises a visa.

### Step 8 — Locale decision

The UK Umrah cluster is English-only where the article serves a UK passport holder. The women's and
ihram pages already have Bengali twins; keep them bilingual and add the same answer in both. Do not
create a Bengali twin for a UK-passport-only guide.

### Step 9 — Verify, then release

`npm run lint`, `npm run build`, `npm run verify:build` must exit 0. Inspect the rendered EN and BN
HTML, not just the source. Then release one URL per day.

---

## 8. Release sequence — 12 days, one URL per day

Day 1 (`/visa-free-countries`) shipped 18 December 2026. The UK sprint's Day 1 (the UK hub) was pulled forward to 18 December 2026, and its Day 2 (the UK packages guide) was upgraded locally on the same date; the remaining days keep their order and planned dates. This sprint does not cancel the earlier Wave 1; it moves the UK cluster ahead of it because the queries are now observed. The earlier Wave 1 resumes after Day 12.

**Day 1 status (18 December 2026).** The UK hub upgrade is complete and merged in PR #200 (merge commit `46965a39`): English-only per the owner correction (no Bengali twin route or Bengali metadata), answer-first question H2s, dated cost reconciliation, Hajj 2027 status, ATOL/FCDO checks, non-duplicate FAQs and dated sources. Local `npm run lint`, `npm run build` and `npm run verify:build` pass. Production deployment awaits explicit owner approval. The citation baseline (§10) remains an owner-run step.

**Day 2 status (18 December 2026).** The UK packages guide local upgrade is complete: English-only (no Bengali twin route, metadata, sitemap or search entry), query-first H2s, dated 18 December 2026 package lead-in and KAYAK flight benchmarks, an explicit "no verified dated quote" airport/star grid, an all-inclusive definition, generic named-agent vetting and seven FAQs. `publishDate` remains 2026-11-13 and `updatedAt` is 2026-12-18. Local `npm run lint`, `npm run build`, `npm run verify:build` and all 58 `test:*` suites pass. The upgrade is prepared for review and merge; production deployment awaits explicit owner approval. The owner-supplied dated quotes and official fee pages (§9.1) remain absent.

| Day | Date | Article | Primary queries | Release |
|---|---|---|---|---|
| 1 | 2026-12-18 | UK Umrah hub | 1, 7, 8, 9, 10, 14, 15, 17, 23 | Merged in PR #200; English-only; deploy awaits owner approval; `updatedAt` 2026-12-18 |
| 2 | 2026-12-18 | UK packages | 2, 5, 6, 11, 12, 13, 18, 24 | Local upgrade complete; English-only; deploy awaits owner approval; `updatedAt` 2026-12-18 |
| 3 | 2026-12-20 | UK visa | 1, 4 | Deploy; `updatedAt` 2026-12-20 |
| 4 | 2026-12-21 | UK–Saudi flights | 16, 23 | Deploy; `updatedAt` 2026-12-21 |
| 5 | 2026-12-22 | Ramadan Umrah 2027 | 19, 21, 22 | Deploy; `updatedAt` 2026-12-22 |
| 6 | 2026-12-23 | Madinah-first routings | 16, 23 | Deploy; `updatedAt` 2026-12-23 |
| 7 | 2026-12-24 | UK fraud guide | 6, 18 | Deploy; `updatedAt` 2026-12-24 |
| 8 | 2026-12-25 | Hajj 2027 UK | 19, 21, 22 (boundary) | Deploy; `updatedAt` 2026-12-25 |
| 9 | 2026-12-26 | Family/elderly hotels | 20 | Deploy; `updatedAt` 2026-12-26 |
| 10 | 2026-12-27 | Women's Umrah guide | 3 | Deploy; `updatedAt` 2026-12-27 |
| 11 | 2026-12-28 | Ihram/miqat guide | 3 (support) | Deploy; `updatedAt` 2026-12-28 |
| 12 | 2026-12-29 | Accommodation guide | 20, 24 (support) | Deploy; `updatedAt` 2026-12-29 |

**Order rationale.** Hub first (it absorbs the most queries), then the commercial package page, then
the visa and flight decision pages, then the seasonal and routing pages, then trust, then the
supporting pages. The order follows the reader's decision path: can I go → what does it cost → which
visa → which airport → when → which agent → family/clothing.

**If a day slips:** keep the order, shift the rest by one day. Never compress two days into one.

---

## 9. What the owner must supply

### 9.1 Official sources — blocking

These are required before the page can make a claim. A URL alone is not enough; send a screenshot
with the date visible, or a PDF of the page/checklist.

| Topic | Required source | Why it blocks |
|---|---|---|
| Saudi visa fees | KSA Visa / Visit Saudi fee page; Saudi Ministry of Hajj and Umrah FAQ; Nusuk | The £100–£160, SAR 535, SAR 300 and $80 claims cannot be reconciled without the official fee lines |
| ETA / e-visa / waiver | Saudi official ETA and e-visa pages; FCDO Saudi Arabia entry requirements and pilgrimage advice | The “can I go?” answer depends on passport and route |
| Package claims | Three dated Birmingham quotes, three dated London quotes, three dated Manchester quotes, each with URL, date, occupancy, star rating, inclusions and exclusions | The £449–£1,195 range is meaningless without the variables |
| ATOL / agent checks | CAA ATOL register; ATOL certificate; Companies House record for any named agent | The agent-selection query needs a check the reader can repeat |
| Flights | Airline route pages for Saudia, British Airways and the main connecting carriers; Birmingham Airport departures | “Birmingham to Jeddah” has no non-stop; the page must show the real connection |
| Women's clothing | A recognised scholarly source or Saudi official guidance on women's ihram clothing | The bra question is a religious ruling, not a price |
| Family rooms | Hotel or operator confirmation of quad occupancy, extra-bed policy and access | “Family package” is not a standard product |

### 9.2 Verified authentic evidence

- Screenshots of the official page with the date visible.
- PDFs of checklists and fee schedules.
- Dated package quotes with the full inclusion list, not a headline.
- Booking confirmations, receipts or refusal letters for first-hand claims (redact personal data).
- A note of what was checked, by whom, and on what date.

**Not acceptable:** “a reader told me”, an undated screenshot, a competitor's blog as the source of
a fee, or a price copied from an advertisement.

### 9.3 Real customer questions

The Google blocks are a start, but they are not first-party. Send **20–30 verbatim questions** from
WhatsApp, Instagram DMs, email, the contact form, Reddit or Facebook groups. For each one:

| Field | Example |
|---|---|
| Question, verbatim | “Bhai, Birmingham theke Jeddah direct nai?” |
| Channel | WhatsApp |
| Date | 2026-12-18 |
| Market / passport | UK / British |
| Decision it changes | Airport choice |
| Owning URL | UK flights guide |
| Verdict | SECTION |

The question log is `docs/growth/WHATSAPP-QUESTION-LOG.md`. It currently has zero rows; that is the
single biggest evidence gap in this sprint.

### 9.4 Authorisation and access

- Which of the 12 URLs may be upgraded.
- Deployment approval and the actual start date.
- Locale decision for each article.
- Permission to quote or link the supplied sources.
- GSC query-by-page export (last 3 months) and GA4 AI-referral segment, if available.
- Reddit account and disclosure wording, if the seeding step is authorised.

### 9.5 Decisions

| Decision | Recommendation |
|---|---|
| Run this 12-day UK sprint before the earlier Wave 1? | **Yes.** The queries are observed; the earlier pages are not going away. |
| Publish a “how we price Umrah” method note? | **Yes.** It is the defence when a competitor's number changes. |
| Create a Birmingham page? | **No.** A section in the packages page owns it. |
| Create a “Hidayah Umrah” page? | **No.** Vet agents generically; do not build a brand page. |
| Publish a definitive bra ruling? | **Only with a cited scholarly source.** Otherwise state the common position and link the source. |

---

## 10. Measurement

| Signal | Target at 90 days |
|---|---|
| 12 articles with question H2s and at least one table | 12 of 12 |
| Queries with a direct answer in the first 80 words | 24 of 24 |
| Articles earning an impression for their own query | 8 of 12 |
| Price claims carrying a date and source | 100% |
| New URLs created | 0 unless the citation baseline proves a gap |
| Customer questions logged | 20+ with channel and date |

Use the citation panel in [`CITATION-BASELINE-KIT.md`](CITATION-BASELINE-KIT.md) before and after the
sprint. Record citation rate and accuracy rate separately.

---

## 11. Hard stops

1. No undated money figure.
2. No competitor price copied as URAL's price.
3. No “from £X” without occupancy, star rating, airport, season and inclusions.
4. No definitive religious ruling without a cited scholarly source.
5. No brand page for a named agent.
6. No new URL where an existing page owns the query.
7. No same-day batch of unrelated articles.
8. No AI-only content or hidden text.
9. No Reddit link-drop, alt account or undisclosed affiliation.
10. No deployment without owner approval.

---

## 12. The next action

Day 1 (the UK hub) is merged in PR #200 (18 December 2026); its first job is the one-sentence answer
to “Can I go to Umrah from the UK?”, followed by the cost reconciliation table. Day 2 (the UK packages
guide) is upgraded locally on 18 December 2026 and awaits owner deployment approval; it answers the
package-cost, Birmingham and 7-night questions with dated flight benchmarks and explicit no-quote
cells. Both are English-only. The next owner-selected article is Day 3 (UK visa) in the plan's order.

The sprint cannot make a verified price claim until the owner supplies the dated package quotes and
the official fee pages in §9.1. Day 2 states that gap explicitly; structure can continue while the
claims wait for the evidence.
