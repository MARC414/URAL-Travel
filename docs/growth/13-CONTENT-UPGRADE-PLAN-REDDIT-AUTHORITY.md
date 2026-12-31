# 13 — Content Upgrade Plan: the Reddit Authority Stack for URAL

**Lifecycle: CURRENT WORKING PLAN — created 18 December 2026.**
This plan is subordinate to [`AGENTS.md`](../../AGENTS.md), the
[master content guide](../../URAL-CONTENT-OPTIMIZATION-GUIDE.md), the
[acceptance contract](10-CONTENT-UPGRADE-STANDARD.md), the
[publication standard](11-PUBLICATION-STANDARD-V2.md) and the
[AI answer-layer method](12-AI-ANSWER-LAYER-METHOD.md). Where they disagree, they win.

**It authorises no deployment.** The owner's current task selects the work; AGENTS.md records that a
documentation commit is not deployment approval.

**Direction (owner, 15 December 2026).** URAL is international. The UK pages are an expansion, not a pivot.
The Bangladesh pages stay. Each article still serves one market (contract rule 12.1); the programme serves
both. There is no market-priority conflict to resolve.

---

## 0. What this plan is

A three-step system adapted from a Reddit marketing tutorial:

1. **Harvest** the most common problems the audience needs to solve, in their own words.
2. **Build pillar content** that answers the problem better than anything on Reddit already does.
3. **Seed** that content wherever the problem is mentioned, by helping first.

The tutorial's examples are dog training. URAL's are visa refusals, lost money and medical decisions, so the
plan adds three things the tutorial omits: a dated source per claim, a reconciliation where published
numbers disagree, and a hard separation between helping and promoting.

**What it is not.** It is not a link-drop campaign, a vote campaign, an alt-account campaign or a reason to
publish 30 thin posts. The tutorial itself says the opposite: solve one problem completely, put no links in
the pillar post, and contribute more than you promote. That is the only version of this that survives
contact with a moderated community.

---

## 1. The tutorial, tested against this niche

| Tutorial claim | Verdict for URAL |
|---|---|
| Reddit is a huge, underused traffic source | **Partly true.** Reddit threads rank in Google and are retrieved by AI engines for these exact questions. The size claims in the transcript ("5 billion monthly users", "50,000 visitors per hour", "8th most visited site") are unsourced and not reproducible. Do not plan on them. |
| Reddit content is evergreen, unlike social | **True enough to act on.** A thread answering "Malaysia eVisa bank statement" keeps being found for months. A TikTok does not. |
| Find subreddits with 10,000+ members, recent posts, a culture of questions | **Keep.** Mid-sized, question-heavy subs beat giant general ones. Verify each sub's rules before posting. |
| Use the four search strings: "how do I", "does anyone else", "I can't figure out", "what's the best way to" | **Keep. This is the core.** Add niche failure words: "rejected", "refused", "bank statement", "endorsement", "VPA", "exit permit", "£35", "EVW", "which platform". |
| Sort by top, all time; look for the same problem across 5–15 posts | **Keep.** Frequency across threads is the signal, not one viral post. |
| Read the sub wiki/FAQ, top posts of all time, and the comments that say "what about X" | **Keep.** The complaints in the comments are the gaps the pillar fills. |
| Write the pillar in the community's voice, ~600 words, short paragraphs, no links | **Keep, with a URAL correction.** The pillar post and the site article are two artefacts. The site article is canonical and carries the sources. The Reddit post is a condensed, link-free version. |
| Title: "Here's everything I know about X after Y" | **Keep, adapted.** For URAL: "Malaysia eVisa from Bangladesh: the documents that pass, the ones that get refused, and why the bank-balance advice is wrong (checked December 2026)". |
| End with an open question | **Keep.** "What has your experience been? What did I miss?" is a real invitation, not engagement bait. |
| Monitor with F5Bot or Siphon | **Keep.** F5Bot is free and enough to start. |
| Answer in 3 paragraphs, let the answer stand alone, then one line referencing the pillar | **Keep.** This is the whole method. |
| Edit the link in a few days later | **Higher risk. URAL rule:** only where the sub allows it, only with disclosure, and only if the edit adds something. Never as a bait-and-switch. |
| "Mix promotional comments with normal ones; dilute your profile" | **Keep the ratio, reject the deception.** Contribute under a real identity, disclose the affiliation, link to other people's threads too. Do not build a fake persona. |
| A tool or workshop does it all | **Discard.** The research below needed no paid tool. |

**The one thing the tutorial gets wrong for this niche.** It treats Reddit as a traffic channel. For URAL,
Reddit is also a **question source** and a **retrieval surface**. The same thread that sends 40 visitors
today tells you what to write next month, and may be the page an AI engine reads when it answers the
question. Harvest and seeding are the same loop.

---

## 2. Why this niche is unusually suited to the method

Three findings from the 15 December research (recorded in
[`12-AI-ANSWER-LAYER-METHOD.md`](12-AI-ANSWER-LAYER-METHOD.md) §1):

1. **The questions are failure questions.** Not "how do I apply" but "why was I rejected", "can I show a
   loan", "what happens if my visa expires mid-trip". Failure questions are under-answered by official
   sites and over-answered by anecdote. That is the gap.
2. **The published numbers disagree.** Visa-free counts of 16, 17, 35, 37, 49 and 70; Malaysia balances of
   BDT 100,000–120,000; Thai balances of "60k BDT" and "£700"; a dual-currency claim of USD 18,000. A page
   that reconciles them with dates and sources is genuinely new information, not another list.
3. **URAL already owns most of the decisions.** The problem is structure and specificity, not coverage. The
   first twelve days of this plan are upgrades, not new URLs.

That is why the plan is a **reconciliation programme**, not a publishing sprint.

---

## 3. Step 1 — Harvest

### 3.1 The subreddit map

Member counts are deliberately omitted. Reddit's `about.json` endpoint was unreachable from this
environment, so a number here would be a guess. Verify the count in the sub header before investing time,
and read the rules before posting. A sub that bans self-promotion is still useful for harvesting.

| Subreddit | Why it matters | The decision it contains | URAL owner | Posting risk |
|---|---|---|---|---|
| `r/bangladesh` | Broadest BD audience; travel and visa questions appear weekly | Malaysia eVisa, Thailand e-Visa, visa-free counts, first trip | `/visa-free-countries`, Malaysia, Thailand | Medium. Read the wiki and the promo rule. |
| `r/Dhaka` | Local, practical, banking-heavy | Dual-currency cards, endorsement vs load, airport process | `dual-currency-card-endorsement-bangladesh`, Dhaka airport guide | Medium. |
| `r/bddevs` | Tech-savvy, card and banking detail | Which bank card actually works abroad; student cards | Dual-currency guide | Low volume, high specificity. |
| `r/ThailandTourism` | The Thai e-Visa evidence question lives here | Bank statement, business vs personal account, recent deposits | Thailand e-Visa guide | Medium. Tourist sub, strict on promotion. |
| `r/malaysia` | Local Malaysian view of eVisa and VDR | VDR errors, MDAC, entry at KLIA | Malaysia eVisa guide | Low. |
| `r/visas` | Rejection stories across countries | Malaysia refusal, Thailand refusal, document formats | Malaysia and Thailand guides | Medium. Global sub, rules vary. |
| `r/PassportPorn` | Passport-strength arguments | "How many visa-free countries?" and why counts differ | `/visa-free-countries` | Low. Hobby sub, no commercial links. |
| `r/travel` | Transit and connection questions | Transit visa trap, airline check-in rules | `/visa-free-countries` | High volume, strict. |
| `r/Umrah` | The UK Umrah visa and cost questions | £35 EVW, which platform, 11-day food and transport | UK visa page, UK cost page | Medium. Faith sub, zero tolerance for spam. |
| `r/MuslimUK` | UK Muslim audience, cost-of-living angle | "The real cost of Umrah from UK in 2026" | UK cost page | Medium. |
| `r/MuslimLounge` | Broader UK Muslim discussion | Umrah cost, family logistics | UK cost page | Medium. |
| `r/Hajj` | Hajj-specific | Hajj 2027 registration, Nusuk | Hajj 2027 page | Low volume. |
| `r/pakistan` | Pakistan visa from the applicant side | Approval time, form errors, VPA | Pakistan eVisa guide | Medium. |
| `r/Overseas_Pakistani` | The foreign-spouse-and-children case | Family applications, NADRA rules | Pakistan eVisa guide | Low. |
| `r/ukvisa` | UK passport and residence questions | UK passport Umrah route, BRP/eVisa | UK visa page, UK visa logistics | Medium. |
| `r/saudiarabia` | Saudi entry rules from inside | eVisa, EVW, stopover, Nusuk | UK visa page, stopover page | Low. |

**Do not post in all of these.** Pick two or three where the owner can genuinely contribute for a month.
A new account that appears only when a link is relevant is removed on sight.

### 3.2 The search strings

Run these in each sub's search bar, sorted by top and filtered to all time. The first four are the
tutorial's; the rest are this niche's failure vocabulary.

| Search string | What it surfaces | Typical owner |
|---|---|---|
| `how do I` | Beginner process questions | Visa pages |
| `does anyone else` | Frustrations and shared failures | Malaysia, Thailand, dual currency |
| `I can't figure out` | Genuine sticking points | Malaysia VDR, Pakistan form |
| `what's the best way to` | Decisions between options | Which visa platform, which card, which route |
| `rejected` / `refused` | Failure stories with detail | Malaysia, Thailand |
| `bank statement` | The evidence question | Malaysia, Thailand, Singapore |
| `endorsement` / `load dollar` | The dual-currency confusion | Dual-currency guide |
| `VPA` / `exit permit` | Pakistan visa edge cases | Pakistan guide |
| `£35` / `EVW` / `visa waiver` | UK Umrah visa confusion | UK visa page |
| `which platform` | Platform choice | UK visa page |
| `transit visa` | The visa-free trap | `/visa-free-countries` |
| `MDAC` | Malaysia arrival card | Malaysia guide |
| `Nusuk` | Saudi permit system | Umrah pages |

### 3.3 The harvest record

Every question gets a row. A harvest that produces five NEW pages is a failed harvest.

| Question (verbatim) | Where | Date | Market / stage | Decision it changes | Owning URL | Verdict |
|---|---|---|---|---|---|---|
| "Can I wear a bra during Umrah?" | Google PAA, UK, doc 14 #3 | 31 Dec 2026 | UK / packing | Answer plus an 8-row clothing table, guidance not a fatwa | `/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates` | **SECTION** — shipped 31 Dec (row 19) |
| "Is Nusuk not working today?" / app error and OTP complaints | Google suggest, 31 Dec 2026 | 31 Dec 2026 | UK + BD / booking | New troubleshooting URL, free slug `nusuk-app-error-fixes` | proposed `/blog/nusuk-app-not-working-error-fixes` | **NEW** — decision ① open |
| "What happened on Nusuk Hajj sales day?" | r/hajj threads, 27 Jan – 2 Feb 2026, read via search 31 Dec 2026 | 31 Dec 2026 | UK / booking | Attributed sales-day table on the Hajj page | `/blog/hajj-2027-uk-dates-nusuk-registration-cost` | **SECTION** — shipped 31 Dec |

Verdicts: **UPDATE / HEADING / SECTION / LINK / NEW / DEFER**.

### 3.4 The question bank (first pass, 18 December 2026)

These are recorded as evidence of what people ask, not as verified facts. Each one already maps to an
existing URL unless marked NEW.

| # | Question, in the reader's words | Source | Owning URL | Verdict |
|---|---|---|---|---|
| 1 | "How many visa on arrival or visa free countries?" | r/PassportPorn | `/visa-free-countries` | UPDATE |
| 2 | "ভিসা ছাড়া কোন দেশে যাওয়া যায় ২০২৬" | GSC (37 impressions, 0 clicks) | `/visa-free-countries` + BN | UPDATE |
| 3 | "Do I need a transit visa to reach visa-free countries?" | r/travel | `/visa-free-countries` | SECTION |
| 4 | "Is Sri Lanka visa-free for Bangladeshis?" | Search / r/srilanka | `/visa-free-countries` | HEADING |
| 5 | "Can I get a UAE visa on arrival?" | Search / r/UAE | `/visa-free-countries` | HEADING |
| 6 | "What document format did you upload for hotel proof?" | r/bangladesh | Malaysia eVisa | SECTION |
| 7 | "Can I get a personal loan and show that in the bank statement?" | r/bangladesh | Malaysia eVisa | SECTION |
| 8 | "Confirmed tickets before visa approval?" | r/bangladesh | Malaysia eVisa | SECTION |
| 9 | "Anyone had VDR problems with the Malaysia eVisa?" | r/malaysia | Malaysia eVisa | SECTION |
| 10 | "Malaysia eVisa denied despite a solid statement" | r/visas | Malaysia eVisa | FAQ |
| 11 | "Multiple cities in Malaysia on one eVisa?" | r/bangladesh | Malaysia eVisa | FAQ |
| 12 | "When do I submit MDAC?" | Search | Malaysia eVisa | HEADING |
| 13 | "60k BDT bank statement for Thai e-visa" | r/ThailandTourism | Thailand e-Visa | SECTION |
| 14 | "Business account vs personal account for Thai e-visa" | r/ThailandTourism | Thailand e-Visa | SECTION |
| 15 | "Can I deposit money a few days before the statement?" | r/ThailandTourism | Thailand e-Visa | SECTION |
| 16 | "Group application rejected 3 of 5" | BD Thailand-visa Facebook group | Thailand e-Visa | SECTION |
| 17 | "Is it £700 or 60k BDT?" | Conflicting sources | Thailand e-Visa | RECONCILE |
| 18 | "Did you only endorse but not load any dollar?" | r/Dhaka | Dual-currency | SECTION |
| 19 | "Four cards at four banks — which works?" | r/Dhaka | Dual-currency | TABLE |
| 20 | "Can a student get a dual-currency card?" | r/Dhaka | Dual-currency | SECTION |
| 21 | "Debit card refuses international payment" | r/Dhaka | Dual-currency | FAQ |
| 22 | "Is the limit USD 18,000 now?" | nsave claim, unverified | Dual-currency | RECONCILE |
| 23 | "VPA end date is during my travel — exit permit?" | r/pakistan | Pakistan eVisa | SECTION |
| 24 | "My VPA category disappeared" | r/pakistan | Pakistan eVisa | SECTION |
| 25 | "Travelling with a foreign-national wife and children" | r/Overseas_Pakistani | Pakistan eVisa | SECTION |
| 26 | "How long does Pakistan visa approval take?" | r/pakistan | Pakistan eVisa | HEADING |
| 27 | "Problem filling out the Pakistan visa form" | r/pakistan | Pakistan eVisa | SECTION |
| 28 | "The real cost of Umrah from UK in 2026" | r/MuslimUK | UK cost page | UPDATE |
| 29 | "The £35 one" (EVW) | r/Umrah | UK visa page | SECTION |
| 30 | "Which visa platform for Umrah from the UK?" | r/Umrah | UK visa page | SECTION |
| 31 | "Food and transport for 11 days of Umrah" | r/Umrah | UK cost page | SECTION |
| 32 | "Solo Umrah from the UK" | r/Umrah | UK cost page | FAQ |
| 33 | "No eVisa waiver for UK nationals — visa on arrival?" | r/Umrah | UK visa page | HEADING |
| 34 | "Saudi stopover visa, 96 hours" | r/Umrah | Stopover page | UPDATE |
| 35 | "Umrah visa for an Indian parent visiting the UK" | r/Umrah | UK visa page | SECTION |
| 36 | "Singapore visa: agent or local contact?" | Search | Singapore guide | TABLE |
| 37 | "How much bank balance for Singapore visa?" | Search | Singapore guide | SECTION |
| 38 | "Is Azad Kashmir safe? FCDO says what?" | Search | Kashmir guide | TABLE |
| 39 | "Do I need a permit for Azad Kashmir?" | Search | Kashmir guide | SECTION |

**What the bank proves.** Thirty-nine questions, thirty-seven owned by existing URLs. The work is depth,
not breadth. The two exceptions (17 and 22) are reconciliation jobs, not new pages.

---

## 4. Step 2 — Build the pillar

### 4.1 The pillar is a reconciliation, not a list

A competitor can copy a list. A competitor cannot copy a dated table with one source per row, a method note
and an explanation of why the other numbers exist. That is the information gain.

**Pillar title formula:**

> [Decision] for [reader]: the documents that pass, the ones that get refused, and why the published advice
> disagrees (checked [date])

**Opening, three sentences:**

1. Acknowledge the failure in the reader's words. "If your Malaysia eVisa was refused with a statement that
   looked fine, the problem is usually not the balance."
2. Answer. "The eVisa guidance asks for a six-month statement and a letter; it does not publish a minimum
   balance, and a loan credited shortly before the statement is the most common reason a strong-looking
   statement fails."
3. State the scope. "This is for a Bangladeshi passport applying from Bangladesh. It changes if you apply
   from a third country or hold a second passport."

Then the sections. Every H2 is a question. Under each, 40–60 words that answer, then the detail.

### 4.2 The two artefacts

| Artefact | Where | Length | Links | Job |
|---|---|---|---|---|
| **Site article** | URAL URL | 700–1,000 words per locale | ≥4 curated, ≥2 blog, ≥1 hub, one CTA | Canonical, dated, sourced, extractable |
| **Reddit pillar post** | One sub | ~600 words | **None** in the body; profile bio link | Help the community; prove the expertise; send the curious to the profile |

Do not paste the article into Reddit. Do not put the Reddit post on the site. They share the research, not
the text.

### 4.3 The site-article skeleton

```text
H1: [Decision] for [reader] ([year])
Quick Answer: answer in sentence 1, dated, no markdown, 40-80 words
Reader line: who this is for + when the advice changes
H2: [The first question a reader asks]
  Answer, 40-60 words
  Table: item x attribute x source/date
  Exception / caveat
H2: [The failure question]
  Answer
  Table: problem x what it means x what to do
H2: [The reconciliation]
  Answer
  Table: published figure x who publishes it x what it counts x why it differs
H2: [What happens next]
  Steps, then one CTA
H2: [FAQ]
  4-6 questions, none already an H2
Sources: >=3 primary, each dated
```

### 4.4 The Reddit pillar skeleton

```text
Title: states the problem and the promise, no clickbait
Opening: one line that shows you have lived the problem
H2: What actually gets checked
H2: The three documents that fail most often
H2: The bank-statement mistake almost everyone makes
H2: What to do if you are refused
Closing: "What did I miss? What was your experience?"
```

Short paragraphs. Bullets where a list is genuinely a list. No links. No prices you cannot date.

### 4.5 The "who this is for" line

Two sentences, in the opening block:

> **Who this is for:** a Bangladeshi passport holder applying from Bangladesh for a tourist eVisa.
> **When this advice changes:** if you apply from a third country, hold a second passport, or hold a valid
> US/UK/Schengen visa, the route and the evidence can be different.

This is what lets an engine match the page to the right reader. It is also the line that prevents the
"60k BDT vs £700" failure: both are true for different readers.

---

## 5. Step 3 — Seed without spam

### 5.1 Monitoring

- **F5Bot** (free): add problem phrases, not keywords. `"malaysia evisa" bank statement`, `"thai e-visa" 60k`,
  `"dual currency" endorsement`, `"pakistan visa" VPA`, `"umrah from uk" cost`, `"£35" umrah`.
- **Siphon** (paid): only if the free tool proves too slow. Not needed to start.
- **Manual**: one 20-minute pass a week through the five highest-value subs, sorted by new.

### 5.2 The reply sequence

1. **Read the whole thread.** Do not repeat an answer already there.
2. **Find the gap.** The comment that says "what about X" is the gap.
3. **Write three paragraphs, maximum five.** Solve the problem completely. The answer must stand alone even
   if the reader never clicks.
4. **Then, one line:** "I put the full document checklist and the refusal reasons in one place, if it helps."
   Link only where the sub allows it and only after the value.
5. **Disclose.** "I write for URAL Travel" in the profile, and in the comment where the sub requires it.
6. **Mix.** For every comment that references URAL, make five that do not. Link to other people's threads
   too. A profile that only ever links to one domain is removed.

### 5.3 What not to do

- No vote manipulation, no alt accounts, no "my friend wrote this".
- No link in the first comment on a new account.
- No posting the same link in five subs in a week.
- No arguing with a moderator. If a post is removed, ask what would be allowed, then follow it.
- No pretending to be a traveller who used the service if that is not true.
- No AI-generated comment that repeats the article. Reddit detects it and the community punishes it.

### 5.4 The honest expectation

A well-answered thread might send 20–200 visits over its life. A front-page post can send thousands, but it
is not plannable and the tutorial's numbers are not reproducible. The durable return is:

- the question bank improves the site,
- the threads become third-party mentions an engine can read,
- a small number of readers arrive already convinced.

Plan for the first two. Treat the third as a bonus.

---

## 6. The asset map

### 6.1 Selection rule

An asset qualifies only if all five are true:

1. An existing URL owns the decision (or no URL does, and the gap is real).
2. The intent is commercial or safety-critical.
3. At least three dated primary sources already exist, or can be obtained.
4. The answer layer is missing: prose headings, no table, no reconciliation.
5. There is a real next action (a checklist, a handoff, a booking step).

### 6.2 Wave 1 — the four pages with the strongest evidence

| Day | Asset | Market | The one decision | What to add | Evidence |
|---|---|---|---|---|---|
| 1 | `/visa-free-countries` + BN | BD | How many destinations can I actually use, and why do the counts differ? | Country × entry × stay × cost × reach × source table; "why the numbers differ" table; question H2s | Strongest GSC query (37 impressions, 0 clicks); EN 55/0, BN 54/0; 0 tables; competitors publish 16/17/35/37/49/70 |
| 2 | `malaysia-evisa-mdac-arrival-card-guide-bangladesh-klia-immigration` | BD | Will my documents pass, and what do I do if refused? | Document table; evidence table; sections on loan-funded statements, hotel-proof format, tickets before approval, VDR; FAQ | Repeated failure questions; commercial pages assert an unsourced BDT 100,000–120,000 |
| 3 | `thailand-evisa-bangladesh-thaievisa-document-bank-balance-guide` | BD | What financial evidence actually passes? | Evidence table; applicant-type table; sections on business vs personal account, recent deposits, group applications; reconciliation of 60k BDT vs £700 | "60k BDT" and "£700" circulating as if universal |
| 4 | `pakistan-evisa-uk-passport-nadra-online-visa-walkthrough` | UK | Which route and category, how long, what cancels it? | Four question H2s; two tables; FAQ on VPA end date/exit permit, category disappearance, foreign spouse and children | Four dated sources already; 0 tables; active campaign keyword |

### 6.3 Wave 2 — the next four

| Day | Asset | Market | What to add |
|---|---|---|---|
| 5 | `dual-currency-card-endorsement-bangladesh` | BD | Endorse vs load table; student eligibility; multiple cards; failed international payment; reconcile the USD 18,000 claim |
| 6 | `singapore-visa-guide-bangladesh-agents` | BD | Agent vs local-contact vs own application table; balance evidence; timeline |
| 7 | `umrah-hajj-guide-united-kingdom-2026` | UK | Real-cost table for 11 days; food and transport; the £35 EVW section; which-platform comparison |
| 8 | `saudi-stopover-visa-96-hours-bangladesh-saudia-flynas-umrah` | BD | Stopover vs eVisa vs EVW table; 96-hour rule; who qualifies; what it costs |

### 6.4 Wave 3 — the depth pages

| Day | Asset | Market | What to add |
|---|---|---|---|
| 9 | `kashmir-itinerary-uk-passport-holders-azad-kashmir-visa-guide-2026` | UK | FCDO zone table; permit section; safety-first reader line |
| 10 | `umrah-hajj-guide-bangladesh-nusuk-bdt-cost` | BD | Nusuk step sequence; BDT cost table with dates; what is not included |
| 11 | `makkah-madinah-hotel-zones-haramain-train-guide-bangladesh` | BD | Walking-time vs map-distance table; hotel zone comparison |
| 12 | `uk-passport-umrah-visa-eta-evisa-waiver-step-by-step` | UK | Three-route table (ETA / e-visa / EVW); who qualifies; the £35 figure; processing windows |

### 6.5 New URLs

**None in the first twelve days.** Every decision above is already owned by an existing URL. The
publication standard says a new URL is permitted only when a section would not do. Adding pages here would
dilute the cluster and break the one-URL-per-day rule.

Two candidates are parked until the citation baseline shows a real gap:

| Candidate | Why it might deserve its own URL | What would justify it |
|---|---|---|
| "Visa on arrival with a valid US/UK/Schengen visa: which countries open up for a Bangladeshi passport" | The UAE and Turkey exceptions are buried inside country pages; the decision spans several countries | The baseline shows engines answering this wrongly, and no existing page owns the cross-country comparison |
| "Umrah from the UK with children: visa, cost and school-holiday timing" | Family logistics is a distinct decision from the solo-cost page | Repeated family questions in r/Umrah and r/MuslimUK that the cost page cannot absorb without losing focus |

Both are **proposals**, not assignments. Neither is written until the owner approves and the sources are
verified.

---

## 7. The release calendar

### 7.1 The scheduling constraint (read this before planning dates)

URAL has two publishing paths, and they schedule differently:

| Path | Examples | Can it be date-scheduled? | How to release |
|---|---|---|---|
| Markdown posts in `content/blog/*.md` | UK Umrah cluster | **Yes.** `status: scheduled` + `publishDate: "YYYY-MM-DD"`; the generator publishes at 9:00 AM Dhaka | Commit the file; the build publishes it on the date |
| Live pages from `src/constants.ts`, `src/data/blogContent.ts`, route views | Malaysia, Thailand, Pakistan, dual currency, `/visa-free-countries` | **No.** Giving a live URL a future `publishDate` would unpublish it | Deploy the change on the chosen day; set `updatedAt` to that day |

So the calendar below is a **release calendar**, not a frontmatter schedule. "Day 1" means "the change is
deployed on that day", not "a future date is written into the file". For a Markdown post, the same table
column becomes its `publishDate`.

**Cadence rule.** A topical cluster may ship in sequence, one URL per day. No same-day batches of unrelated
posts. If a day slips, the order holds and the rest shifts by one day; do not compress two days into one to
catch up.

### 7.2 The twelve-day sequence

Start date: **18 December 2026** (today), subject to deployment approval. If approval arrives later, shift
the whole column; do not change the order.

| Day | Date | Asset | Type | Release mechanism | Gate |
|---|---|---|---|---|---|
| 1 | 2026-12-18 | `/visa-free-countries` + BN | Upgrade | Deploy; `updatedAt` 2026-12-18 | lint, build, verify:build |
| 2 | 2026-12-19 | Malaysia eVisa | Upgrade | Deploy; `updatedAt` 2026-12-19 | same |
| 3 | 2026-12-20 | Thailand e-Visa | Upgrade | Deploy; `updatedAt` 2026-12-20 | same |
| 4 | 2026-12-21 | Pakistan eVisa (UK) | Upgrade | Deploy; `updatedAt` 2026-12-21 | same |
| 5 | 2026-12-22 | Dual-currency endorsement | Upgrade | Deploy; `updatedAt` 2026-12-22 | same |
| 6 | 2026-12-23 | Singapore visa | Upgrade | Deploy; `updatedAt` 2026-12-23 | same |
| 7 | 2026-12-24 | UK Umrah cost page | Upgrade | Deploy; `updatedAt` 2026-12-24 | same |
| 8 | 2026-12-25 | Saudi stopover visa | Upgrade | Deploy; `updatedAt` 2026-12-25 | same |
| 9 | 2026-12-26 | Kashmir (UK) | Upgrade | Deploy; `updatedAt` 2026-12-26 | same |
| 10 | 2026-12-27 | Bangladesh Umrah/Nusuk cost | Upgrade | Deploy; `updatedAt` 2026-12-27 | same |
| 11 | 2026-12-28 | Makkah/Madinah hotel zones | Upgrade | Deploy; `updatedAt` 2026-12-28 | same |
| 12 | 2026-12-29 | UK passport Umrah visa routes | Upgrade | Deploy; `updatedAt` 2026-12-29 | same |

**Why this order.** It follows evidence, not preference: the strongest observed query first, then the pages
with the most repeated failure questions, then the commercial Umrah cluster. The two UK pages in Wave 2–3
are placed after the Bangladesh visa pages because the UK cluster already has the best structure; it needs
depth, not rescue.

### 7.3 What "done" means for each day

```text
[ ] Page job and market recorded in one sentence
[ ] Reader line + "when this advice changes" present
[ ] Every H2 is a question
[ ] Zero plain-text "1." or "-" section markers left in <p>
[ ] Every 2+ item x 2+ attribute comparison is a real <table>
[ ] Quick Answer: answer first, dated, no markdown, not duplicated in the body
[ ] Reconciliation section where published numbers disagree
[ ] FAQ: 4-6, none duplicates an H2, schema matches visible text
[ ] >=3 primary references, each dated
[ ] >=4 curated links, >=2 blog, >=1 hub; one CTA with a real handoff
[ ] Locale decision recorded (bilingual, or slug in ENGLISH_ONLY_BLOG_SLUGS)
[ ] lint, build, verify:build exit 0
[ ] Rendered EN (and BN) HTML inspected, not just the source
```

---

## 8. The four Wave 1 briefs

### 8.1 Day 1 — `/visa-free-countries` + Bengali twin

**Page job.** Tell a Bangladeshi passport holder how many destinations they can actually use, and why the
published counts disagree.

**Market.** BD.

**Reader line.** This is for a Bangladeshi passport holder planning a trip from Dhaka. It changes if you
hold a second passport, a residence permit, or a valid US/UK/Schengen/Gulf visa.

**Harvested questions.** "How many visa on arrival or visa free countries?" · "ভিসা ছাড়া কোন দেশে যাওয়া
যায় ২০২৬" · "Do I need a transit visa?" · "Is Sri Lanka visa-free?" · "Can I get a UAE visa on arrival?"

**H2 skeleton.**

1. How many countries can a Bangladeshi passport enter without a prior visa?
2. Which of them can you actually use from Dhaka?
3. Why do other sites say 16, 35, 37, 49 or 70?
4. Which countries do people assume are easy, but are not?
5. What will the airline check at check-in?
6. Do you need a transit visa to reach the visa-free ones?
7. How often do these rules change?

**Tables.**

Table A — the usable and misread destinations:

| Country | Entry type | Maximum stay | Cost | From Dhaka | Source and date |
|---|---|---|---|---|---|

Table B — why the counts differ:

| Published figure | Who publishes it | What it actually counts | Why it differs |
|---|---|---|---|
| 16 | wheredex, wandava | Strict visa-free only | Excludes VOA and ETA |
| 17 | evisas.io | Visa-free plus some VOA | Different index edition |
| 35 | onevisacenter, citing Henley July 2026 | Visa-free + VOA + ETA | Henley's definition |
| 37 | r/newswall | A news summary | Not a primary index |
| 49 | nadironthego | Includes e-Visa | A different question |
| 70 | wandava | "Without an embassy visa" | Includes VOA, ETA and e-Visa |

Every figure is recorded as a **claim by a third party**, not as a verified fact. The table's job is to
explain the disagreement, not to crown a winner. URAL's own figure stays the Henley-based 35 with the
method note, plus the practical three.

**FAQ.** How many countries can a Bangladeshi passport visit without a visa? · Which countries can
Bangladeshi passport holders visit without any prior visa? · Is Sri Lanka visa-free? · Can Bangladeshi
passport holders get a UAE visa on arrival? · Do I need a transit visa? · How often do these rules change?

**Sources.** Henley Passport Index (July 2026 edition); Nepal Department of Immigration; Maldives IMUGA;
Sri Lanka ETA portal (eta.gov.lk); UAE government visa guidance; Royal Thai Embassy Dhaka; Malaysia
Immigration Department; ICA Singapore; Indonesia Directorate General of Immigration; Republic of Türkiye
e-Visa portal.

**Links.** `/visa/nepal-visa`, `/visa/maldives-visa`, `/visa`, the dual-currency guide, the Dhaka airport
guide.

**CTA.** Flight search handoff. Not a visa-application promise.

**Locale.** Bilingual. The Bengali twin already exists and must receive the same table.

### 8.2 Day 2 — Malaysia eVisa

**Page job.** Tell a Bangladeshi applicant whether their documents will pass, and what to do if they are
refused.

**Market.** BD.

**Reader line.** For a Bangladeshi passport applying from Bangladesh. It changes if you apply from a third
country, hold a second passport, or are applying for a long-term pass rather than tourism.

**Harvested questions.** Hotel-proof format · loan in the bank statement · confirmed tickets before approval
· VDR problems · denied despite a solid statement · multiple cities · MDAC timing.

**H2 skeleton.**

1. What documents does a Malaysian eVisa actually require?
2. What bank statement and balance pass?
3. Can you show a loan, or money moved in just before the statement?
4. Do you need confirmed tickets before approval?
5. What does "VDR" mean, and how do you fix it?
6. What happens if your application is refused?
7. How long does it take, and what does it cost?
8. What is MDAC, and when do you submit it?

**Tables.**

| Document | Who issues it | Format accepted | Common failure | Source and date |
|---|---|---|---|---|

| Evidence type | Accepted? | Why | What to do instead |
|---|---|---|---|
| Salary credit, six months |  |  |  |
| Personal loan credited recently |  |  |  |
| Business account |  |  |  |
| Sponsored by a relative |  |  |  |

**FAQ.** Can I use a personal loan as proof of funds? · Do I need confirmed tickets before approval? · What
is a VDR error? · Can I visit multiple cities on one eVisa? · What happens if I am refused? · When do I
submit MDAC?

**Sources.** Malaysia Immigration Department eVisa FAQ; High Commission of Malaysia, Dhaka; MDAC portal.
The BDT 100,000–120,000 figure is recorded as a competitor claim and is **not** copied.

**Locale.** Bilingual.

### 8.3 Day 3 — Thailand e-Visa

**Page job.** Tell a Bangladeshi applicant what financial evidence actually passes.

**Market.** BD.

**Reader line.** For a Bangladeshi passport applying through the Thai e-Visa portal from Bangladesh. It
changes if you apply through a different mission, apply as a family, or hold a residence permit elsewhere.

**Harvested questions.** 60k BDT · business vs personal account · deposit just before the statement · group
of five rejected 3/5 · "£700" from another mission.

**H2 skeleton.**

1. How much bank balance does a Thai e-Visa need from Bangladesh?
2. Does a business account work?
3. Can you deposit money just before the statement?
4. What changes when you apply as a family or group?
5. Which documents are actually checked?
6. What happens if you are refused?
7. How long does it take, and what does it cost?

**Tables.**

| Evidence | Official requirement | Common rejection | What to submit |
|---|---|---|---|

| Applicant type | Balance | Statement period | Source and date |
|---|---|---|---|
| Single adult |  |  |  |
| Family |  |  |  |
| Business owner |  |  |  |

**The reconciliation.** "60k BDT" comes from a Bangladesh applicant; "£700" comes from a different
mission's checklist. Neither is universal. The page states the Dhaka mission's published figure with its
date, explains that other missions differ, and tells the reader to check the mission that will decide their
application.

**Sources.** Thai e-Visa portal; Royal Thai Embassy Dhaka checklist (note the 30 November 2022 date if that
is still the current published version).

**Locale.** Bilingual.

### 8.4 Day 4 — Pakistan eVisa (UK)

**Page job.** Tell a UK passport holder which route and category to use, how long it takes, and what cancels
it.

**Market.** UK.

**Reader line.** For a UK passport holder applying through NADRA. It changes if you hold a Pakistani
passport, a NICOP/POC, or apply from a third country.

**Harvested questions.** VPA end date during travel · VPA category disappeared · foreign-national wife and
children · approval time · form errors.

**H2 skeleton.**

1. Which website do you actually apply on?
2. Which visa category fits your trip?
3. How long does it take, and what does it cost?
4. What is the 7-day rule?
5. What happens if your visa expires during your trip?
6. Can your foreign-national spouse and children apply with you?
7. Why has your category disappeared?
8. What cancels an application?

**Tables.**

| Category | Who it is for | Stay | Documents | Source and date |
|---|---|---|---|---|

| Problem | What it means | What to do |
|---|---|---|
| VPA end date falls mid-trip |  |  |
| Category missing from the list |  |  |
| Document request received |  |  |

**FAQ.** What is a VPA? · Can my wife and children apply with me? · What happens if my visa expires during
the trip? · Why did my category disappear? · How long does approval take? · What cancels an application?

**Sources.** Pakistan High Commission London guidance; NADRA visa portal; FCDO travel advice.

**Locale.** English-only. The slug is already in `ENGLISH_ONLY_BLOG_SLUGS`; do not write a Bengali twin for
a UK-passport-only guide.

---

## 9. What the owner must supply

This is the honest list. Without the first block, the writing stops at "structure"; with it, the pages can
make claims.

### 9.1 Blocking: official-source confirmation

| Topic | What is needed | Why it blocks |
|---|---|---|
| Malaysia | The current IMI eVisa FAQ and the High Commission Dhaka checklist; whether a loan or a recently credited balance is accepted; whether confirmed tickets are required before approval; what "VDR" refers to | The page cannot answer the failure questions without the actual rule |
| Thailand | The current e-Visa financial-evidence page and the Dhaka mission checklist, with the date shown; whether a business account is accepted; group-application rules | "60k BDT" and "£700" cannot be reconciled without the mission-specific source |
| Bangladesh Bank / dual currency | The current circular or limit for dual-currency cards; student eligibility; whether the USD 18,000 claim is real | The claim is unverified and must not be repeated |
| Pakistan | High Commission London guidance; the NADRA category list; the VPA end-date and exit-permit rule; the foreign-spouse-and-children rule | These are the four questions the page exists to answer |
| Saudi / UK Umrah | eVisa, EVW and stopover rules for UK passport holders; the £35 figure and what it covers; processing windows | The "£35 one" is a real question and a wrong answer is expensive |
| Sri Lanka, Nepal, Maldives | Current ETA/VOA rules and fees, with the date | The visa-free page's three usable entries depend on them |

**Format that works:** a URL plus a screenshot with the date visible, or a PDF of the checklist. A link
alone is not enough if the page changes; the screenshot is the evidence of what it said on the day.

### 9.2 Authorisation

| Item | Why |
|---|---|
| Which live URLs may be upgraded | The plan proposes twelve; the owner selects |
| Deployment approval and start date | AGENTS.md: a documentation commit is not deployment approval |
| Locale decision per article | Bilingual or English-only; the blog locale gate enforces agreement |
| Reddit account and disclosure wording | The owner must decide who posts and how the affiliation is stated |
| Whether the assistant drafts Reddit comments or only site copy | Drafting is safe; posting under the owner's identity is the owner's call |

### 9.3 Evidence that improves selection

| Item | What it changes |
|---|---|
| GSC query-by-page export, last 3 months | Replaces guesswork with observed demand; separates low CTR from low ranking |
| GA4 AI-referral segment (`chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`) | The baseline for whether any of this moves |
| 5–10 real WhatsApp questions | The only first-party evidence URAL has; the log currently has zero rows |
| First-hand trip records: receipts, timelines, refusal letters | The experience signal an engine cannot get from a listicle |
| Screenshots of the official pages | The claims ledger's evidence |

### 9.4 Decisions

| Decision | Recommendation |
|---|---|
| Pause the Traffic Creator campaigns? | Yes, or isolate them in their own segment. Paid visit injection cannot produce a citation and distorts the organic data. |
| Add a `test:answer-structure` CI gate? | Yes, after the first four pages. It can check headings and tables, not whether they are honest. |
| Publish a public corrections/method note? | Yes. A dated "how we count" note is the differentiator and the defence when a number changes. |
| Write Bengali twins for every upgrade? | Only where the article serves Bengali readers. A UK-passport-only guide ships English-only. |

---

## 10. Measurement

### 10.1 The citation panel

Run the ten prompts in [`CITATION-BASELINE-KIT.md`](CITATION-BASELINE-KIT.md) monthly, three engines, three
to five runs each. Record citation rate and accuracy rate. Accuracy is the primary metric.

### 10.2 Search

- GSC impressions and clicks per URL, 28-day and 90-day.
- The page's own question: does it earn an impression for that query within 90 days?
- If not, merge it into its parent and 301. A page that never earns an impression dilutes the cluster.

### 10.3 Reddit

- Tag every link with `?utm_source=reddit&utm_medium=social&utm_campaign=<slug>`.
- Track referrals separately from organic.
- Track the question bank: how many new questions were harvested, and how many became a section rather than
  a new page.

### 10.4 What success looks like at 90 days

| Signal | Target |
|---|---|
| Wave 1 pages with a table and question H2s | 4 of 4 |
| Wave 1 pages earning an impression for their own question | 3 of 4 |
| Citation rate on the ten prompts | Measured, with a baseline to compare |
| Accuracy rate on the ten prompts | Improving, with the wrong answers fixed |
| New URLs created | 0 unless a real gap is proven |
| Reddit questions harvested | 20+ with a source and a date |

---

## 11. Hard stops

1. No undated or unsourced money figure.
2. No fixed exchange-rate constant in `src/`.
3. No date change without substantive change.
4. No duplicate answer across two URLs or two schema blocks.
5. No new page where an existing URL owns the job.
6. No invented experience, review, price or demand figure.
7. No copying a competitor's number because it looks authoritative.
8. No AI-only content, hidden text or parallel LLM version.
9. No paid clicks, votes or reviews presented as organic.
10. No cross-market filler inside an article.
11. No markdown in the Quick Answer block.
12. No bare URLs, "click here", or unanchored references.
13. No Aviasales-branded link in article copy.
14. No Reddit post that leads with a link.
15. No alt account, vote request or undisclosed affiliation.

---

## 12. The first action

Day 1 is `/visa-free-countries`: add the two tables, convert the numbered H2s into questions, and write the
"why the numbers differ" section. It is the strongest observed query, it has the widest disagreement in the
market, and it needs no new facts: the sources are already named in `src/data/visaFreeData.ts`.

The change touches three files, because the page is rendered twice:

- `src/data/visaFreeData.ts` — the table rows and the reconciliation rows, in English and Bengali.
- `src/routes/VisaFreeCountriesRouteView.tsx` — the React table.
- `scripts/prerender.ts` — the static HTML table, so the crawler and the reader see the same page.

That is the pattern for every upgrade in this plan: one data source, two renderers, one build gate.

---

## 13. What this plan deliberately does not do

It does not claim any page is currently cited by an AI engine. That has not been measured; the kit is how it
would be.

It does not repeat a competitor's number as verified. The counts are recorded as claims, and the page's job
is to explain why they disagree.

It does not promise traffic from Reddit. It promises a better question bank, better pages, and a small
number of readers who arrive already convinced.

It does not authorise deployment. The owner does.
