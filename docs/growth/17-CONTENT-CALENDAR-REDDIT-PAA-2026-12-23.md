# 17 — Content calendar: Reddit + Google query binding (23 December 2026)

**Lifecycle: ACTIVE — days 1–3 shipped on `content/fix-halal-london`.**

**Why this file exists.** [`13-CONTENT-UPGRADE-PLAN-REDDIT-AUTHORITY.md`](13-CONTENT-UPGRADE-PLAN-REDDIT-AUTHORITY.md)
(harvest method, question bank) and [`14-GOOGLE-QUERY-BINDING-UK-UMRAH.md`](14-GOOGLE-QUERY-BINDING-UK-UMRAH.md)
(the owner-supplied UK "People also ask" set bound to 12 URLs) are the strategy. Both stopped short of a
date. [`16-CONTENT-BACKLOG-2026-12-20.md`](16-CONTENT-BACKLOG-2026-12-20.md) holds the ordered queue but
has no dates. This file merges the three into one dated sequence.

**Authority:** subordinate to `AGENTS.md`, the [acceptance contract](10-CONTENT-UPGRADE-STANDARD.md),
the [publication standard](11-PUBLICATION-STANDARD-V2.md) and docs 13–14. The owner's direction
(20 Dec 2026) is unchanged: **UAE is the cluster**, across BD and UK.

---

## 0. State on 24 December 2026

| Fact | Where it came from |
|---|---|
| **Day 1 done.** `halal-london-city-guide`'s five build failures are fixed: five hosts registered, `City Guides` tab added, both routes in the release manifest, search-index cap raised 135→140 KB. `verify:build` 664/664 | Branch `content/fix-halal-london`, commit `470f554` |
| **Day 2 done.** `/blog/uae-golden-visa-bangladesh-guide-2026` published, bilingual, built only from u.ae (updated 28 Jul 2026) | Commit `4dd3a36` |
| **Day 3 done.** The UK visa fee section and two FAQs added, bilingual; the SAR amounts deliberately not published | Commit `4dd3a36` |
| **The PAA sprint (doc 14) stopped after Day 2.** Day 3 (UK visa) was due 20 Dec and shipped 24 Dec | Doc 14 §8; commit `4dd3a36` |
| **Google and Reddit are unreachable from this environment.** `reddit.com` returns 403/000; WebSearch returns empty | Direct request, 23 Dec |
| **The owner supplied a research PDF on 23 Dec** covering Saudi fees, UK package quotes, Malaysia, Thailand, the ihram clothing question, Pakistan and Bangladesh dual currency | `C:\Users\HP\Downloads\The official Saudi visa fee pages…pdf` |
| **The PDF's Saudi fee pages did not respond** when checked 24 Dec: `ksavisa.sa` and `mofa.gov.sa` both returned 000, `visa.visitsaudi.com` returned 403. GOV.UK's entry-requirements page publishes no fee at all | Direct request, 24 Dec |
| **Golden Visa is sourceable.** u.ae's page (updated 28 Jul 2026) publishes categories, durations, and the AED 2m / AED 250,000 figures | Fetched 24 Dec |
| **The long-term UAE residence family is open.** Green visa, Blue visa, jobseeker, retirement, remote-work residence: 0 mentions sitewide; every u.ae page returns 200 | `grep` over `src/`; probe 24 Dec |
| **Days 6 and 7 shipped early (24 Dec).** Both articles corrected against the live official pages, not the PDF: Thailand's unsourced "verified in late 2026 / actively enforced" sentence is gone, and Malaysia's unsourced BDT 3,800–4,200 fee and BDT 80,000–2,00,000 threshold are gone from every page that carried them | Commits on `content/fix-halal-london` |
| **The PDF's Malaysia fee figure does not survive checking.** It states RM105 + RM20 = RM125 and attributes RM20 to the IMI fee page. That page (fetched 24 Dec) shows RM105.00 and a tiered convenience charge (0.8% e-commerce/Mastercard, 1.7% e-wallet) but **no RM20 and no nationality rate for Bangladesh**, so the articles publish RM105 and send the reader to the portal for the total | `malaysiavisa.imi.gov.my/assets/faq/fee-charges.html`, fetched 24 Dec |
| **The PDF's Thai loan/FDR/DPS exclusion could not be verified.** It cites a separate "mandatory-requirements notice" that could not be located, and the Dhaka tourist-visa page does not carry it, so that paragraph was removed rather than published on the PDF's word alone | Dhaka page fetched 24 Dec; notice not found |

**What this means.** The bottleneck is no longer topics. It is that the only fee evidence for the Saudi
routes comes from a document whose own sources will not load, so the honest publication is "the FCDO
publishes no fee; read it at the payment step" — which is what day 3 now says.

---

## 1. The list, in publishing order

**28 days, 28 items: 11 site articles and 17 upgrades.** One item per day, following the doc 13 §7.1
cadence rule: if a day slips, the order holds and the rest shifts; never compress two days into one.

`M` = market. `Src` = the source for the title. `Gate` = what must be true before the day can run.

### Week 1 — Unblock and correct (23–29 Dec)

| Day | Date | Type | Item | M | Src | Gate | State |
|---|---|---|---|---|---|---|---|
| 1 | 23 Dec | Fix | `halal-london-city-guide` — five build failures | UK | Build output | None | **Done** `470f554` |
| 2 | 24 Dec | New | **UAE Golden Visa for Bangladeshi passport holders** → `/blog/uae-golden-visa-bangladesh-guide-2026` | BD | u.ae 28 Jul 2026 + backlog #4 | None | **Done** `4dd3a36` |
| 3 | 25 Dec | Upgrade | UK visa: fee section + 2 FAQs, ETA vs e-Visa vs waiver | UK | PAA 1, 4 + owner PDF | None | **Done** `4dd3a36` |
| 4 | 26 Dec | Upgrade | UK–Saudi flights: "Birmingham to Jeddah", no non-stop | UK | Related 16, 23 | None | **Verified 31 Dec — already present, no work needed.** The article carries the Birmingham row in the airports table, the BHX–JED fares row, the FAQ and the prose in EN and BN; the content predates PR #236 (identical at `6656026` and `7bb6329`) |
| 5 | 27 Dec | Upgrade | Ramadan Umrah 2027: off-peak baseline | UK | Related 19, 21, 22 + owner PDF (3 dated quotes) | None — the PDF supplies the quotes | **Done 26 Dec** — a dated "Off-peak packages: the baseline" subsection under §6 (EN + BN) publishes the three 23-Dec-2026 operator quotes (Ahad £543, Rawdha £860, Islamic Travel £929, all 7-night quad-share lead-in prices with the indirect-flights and four-share caveats), each traced to the operators' own pages. Day 19 (women's guide) and day 22 (ihram/miqat guide) are linked; day 21 is a BD-audience scheduled post not yet in the blog index, so it is not linked. The ATOL operator-checks page is linked for package vetting. No new figure beyond the PDF snapshot |
| 6 | 28 Dec | Upgrade | Malaysia eVisa: replace the BDT figures with the dated IMI fee, the dated Dhaka checklist, and the VDR answer | BD | IMI fee page + Dhaka checklist (both checked 24 Dec) + backlog #8 | None | **Done early, 24 Dec** |
| 7 | 29 Dec | Upgrade | Thailand e-Visa: remove "actively enforced"; add the verified financial-evidence table, the business-account rule and the group rule | BD | Dhaka embassy page (checked 24 Dec) + backlog #6 | None | **Done early, 24 Dec** |

### Week 2 — UAE depth and BD rescue (30 Dec – 5 Jan)

| Day | Date | Type | Item | M | Src | Gate |
|---|---|---|---|---|---|---|
| 8 | 30 Dec | Upgrade | Madinah-first routings: Birmingham-origin line + airport summary table | UK | Related 16, 23 + day 4's KAYAK BHX–JED figures (14 Nov 2026) | **Done 24 Dec** — Birmingham row, prose and airport table, EN and BN |
| 9 | 31 Dec | New | **UAE Green Visa and remote-work residence for Bangladeshis** → `/blog/uae-green-visa-freelancers-bangladesh-2027` | BD | u.ae Green-visa (updated 28 Jul 2026) + remote-work page (updated 7 Aug 2026) | **Written 24 Dec** — both sources verified 24 Dec |
| 10 | 1 Jan | New | `/visa/sri-lanka-visa`. **Correction 24 Dec:** eta.gov.lk grants a free 30-day ETA to 40 nationalities and **Bangladesh is not one of them**; the portal publishes no fee for it. eVisas' $129 is a service price, not the official fee, and GOV.UK's "free" applies to British citizens only. The page must say "fee shown at application" | BD | Backlog #9 + eta.gov.lk (checked 24 Dec 2026) | **Written 26 Dec; built — verified live in `dist/` and the sitemap 31 Dec** |
| 11 | 2 Jan | Upgrade | `/visa-free-countries`: "how many" reconciliation, Sri Lanka and UAE-visa-on-arrival headings, transit section | BD | r/PassportPorn, r/travel, GSC 37 impressions / 0 clicks | **Transit section added 24 Dec** (reconciliation + both headings already shipped in Day 1) |
| 12 | 3 Jan | Upgrade | UK fraud guide: generic named-agent vetting checklist, no brand page | UK | PAA 6, related 18 | None | **Done 31 Dec** — new §5 in EN and BN ("If an agent is named, what does each check prove — and what does it not?", 6-row check × proves × does-not-prove table); Companies House reference added, CAA/Companies House/ABTA registers opened 31 Dec 2026; old §5 → §6, FAQ → §7; `test-discoverability` table count 2→3; build and `verify:build` 695 pass |
| 13 | 4 Jan | New | `/visa/kenya-visa`. **Correction 25 Dec:** eVisas' "from $79" is a **service** price, not Kenya's fee — the official portal (etakenya.go.ke eligibility, how-to-apply, fees, general-information and FAQ) publishes **no fee, no permitted stay, no processing time and no nationality-specific rule**. The page prints no amount and says "fee shown at application". | BD | Backlog #10 + etakenya.go.ke (checked 25 Dec 2026) | **Written 25 Dec** — EN + BN guide, sources, directory card, manifest; built — verified live in `dist/` and the sitemap 31 Dec |
| 14 | 5 Jan | Upgrade | Thailand Bengali parity: identical tables, FAQ and sources | BD | Backlog #7 | **Verified 25 Dec, no work needed** — day 7 had already done it. Rendered EN and BN both carry 48 headings, 0 tables and 11 source links; 8 FAQs, 5 references (same URLs) and 11 internal links (same paths) match; Bengali body is 1,244 tokens against 1,509 (82%). The 5 Nov parity audit's "differ" verdict predates day 7 |

### Week 3 — UAE family, UK support pages (6–12 Jan)

| Day | Date | Type | Item | M | Src | Gate |
|---|---|---|---|---|---|---|
| 15 | 6 Jan | Upgrade | Hajj 2027 UK: one "Hajj is not Umrah" boundary line, link the 2027 page | UK | Related 19, 21, 22 | **Done 25 Dec** — boundary paragraph added to section 9 in EN and BN; the Ramadan 2027 Umrah page added to both internal-link lists. The FCDO claim was already sourced in this article's own FAQ, so no new figure |
| 16 | 7 Jan | New | **UAE jobseeker and retirement visas** → `/blog/uae-jobseeker-retirement-visa-bangladesh-2027` | BD | u.ae retirement page (updated 28 Jul 2026). **No jobseeker residence page exists** on u.ae's index (checked 24 Dec), so the article publishes the retirement route only and says so | None — verified 24 Dec | **Written 24 Dec** |
| 17 | 8 Jan | Upgrade | Family/elderly hotels: package vs DIY table, quad-room check | UK | PAA 20 | None | **Done 31 Dec** — new sections in EN and BN: "A package or your own booking" (7-row package vs DIY table, built from Nusuk Umrah's own 31 Dec 2026 package description; "family package" flagged as not a standard product) and "When a quad room is the wrong room" (5 cases); three official references added (Umrah permit, licensed-company inquiry, Nusuk Umrah); build and `verify:build` 695 pass |
| 18 | 9 Jan | New | `/visa/cambodia-visa`. eVisas: from $99 | BD | Backlog #11 | None | **BLOCKED 31 Dec — do not write on the current premise.** (1) evisa.gov.kh serves an anti-bot challenge from this environment; the only readable copies are a 7 Dec 2026 archive capture, which shows Visa T USD 30 / Visa E USD 35 but no nationality list. (2) Third-party sources conflict on whether a Bangladeshi passport can use the e-Visa at all: the Royal Embassy of Cambodia in France and the Tourism Cambodia page (as quoted by two independent guides, Nov 2026) say Bangladesh must apply at an embassy; one visa-guide table says e-Visa is available. An embassy-visa-only answer reverses the page. Needs an owner screenshot of the portal's eligibility list for Bangladesh, or a dated embassy confirmation, before writing. eVisas' "$99" is its own service price, not Cambodia's fee |
| 19 | 10 Jan | Upgrade | Women's Umrah: direct "can I wear a bra?" answer + clothing table | UK | PAA 3 + **owner PDF (Saudi Ministry of Hajj Women's Guide)** | **Unblocked by the PDF** | **Done 31 Dec** — the owner PDF's English file could not be opened (four haj.gov.sa paths 404; the Malay edition only), so the answer cites sources opened 31 Dec 2026 instead: Jordan General Iftaa fatwa 1261 (direct answer on underwear in Umrah), the Ministry Ihram Awareness Guide PDF (women's clothing conditions; the two prohibitions named for women) and the Ministry Umrah and Visit Guide (page last updated 8 Nov 2026). New `### Can I wear a bra during Umrah?` answer with a guidance-not-fatwa line, plus an 8-row clothing table (item × allowed? × condition × source) in EN and BN; section 4 prose unchanged; 3 references added (10 → 13), FAQ still 7, HowTo still 4 steps; `updatedAt` 2026-12-31; site-search gzip cap 140 → 141 KB (measured 143,400 of 144,384 bytes) |
| 20 | 11 Jan | Upgrade | `/visa/dubai-visa`: add the long-term residence section linking the four UAE posts | BD | This calendar | None | **Done early, 24 Dec** — quick answer + FAQ in EN and BN, plus a linked long-term residence section naming all four UAE guides (Green, retirement, Blue, Golden) |
| 21 | 12 Jan | New | **UAE Blue Visa: the 10-year residence for sustainability leaders** → `/blog/uae-blue-visa-bangladesh-2027` | BD | u.ae Blue-visa page (updated 20 Oct 2026) | None — verified 24 Dec | **Written 24 Dec** |

### Week 4 — Wave 2 and UK backlog (13–19 Jan)

| Day | Date | Type | Item | M | Src | Gate |
|---|---|---|---|---|---|---|
| 22 | 13 Jan | Upgrade | Ihram/miqat: women's-clothing row, link the women's guide | BD | PAA 3 + owner PDF | **Unblocked by the PDF** | **Done 31 Dec** — ran early with day 19 so the two pages agree. Re-opened 31 Dec 2026: haj.gov.sa Miqats page (unchanged), Ihram Awareness Guide PDF G07_EN_V3 (izar/rida, women's four conditions, prohibitions for women = niqab + gloves), Umrah and Visit Guide PDF (woman "whatever permissible and modest clothing she wishes (without adornment)"). New dated two-row clothing table (men × women, item/condition/source) at the garment decision point in §3, EN + BN, using the React/prerender table path; the sentence that pointed at the women's guide in prose now links it as an anchor in both locales. References 6 → 7 (Ministry Umrah and Visit Guide added to both the EN list in `src/constants.ts` and the BN override — a BN-only entry is shadowed); `updatedAt` 2026-10-19 → 2026-12-31; FAQ still 6; no new URL/section/price/CTA. Gates: build OK, verify:build 695/695, 62/62 `test:*`, `test:ihram-miqat-guide` 28 → 30 checks, site-search gzip 143,674 of 148,480 bytes |
| 23 | 14 Jan | New | Egypt destination + visa page. UK needs a visa; eVisas $99 | UK | Backlog #12 | None | **Done 1 Jan 2027 (early)** — shipped as a single **English-only UK destination guide** `/destinations/egypt-guide` (no `/visa/egypt-visa`: every `/visa/*` row is bilingual, and a UK reader needs one page). Modelled on `japan-guide` / `china-guide`: 10-day Cairo, Giza, Luxor outline, official-source links, a GBP entry-cost table built from GOV.UK figures (US$30 cash visa on arrival 30 days; US$36 card-only digital visa on arrival at Cairo from 1 Aug 2026 incl. the US$6 fee; free Sharm El-Sheikh resort stamp under 15 days), FCDO against-travel and all-but-essential-travel areas quoted, and a Klook partner block (47 Egypt products; 0 Klook hotels so no Where-to-stay links). **The calendar's "eVisas $99" and the eVisas catalogue's "$25" were both dropped** — neither is a figure GOV.UK publishes. Gates: lint 0, build OK (195 EN + 180 BN), verify:build green after the manifest entry, site-search gzip 143,472 of 148,480 B. New files: `EgyptBudget.tsx`, hero `destination_egypt_pyramids_20270101-*` (640/960/1200 webp+avif) + social JPEG. |
| 24 | 15 Jan | Upgrade | Pakistan eVisa: VPA end-date/exit permit, foreign spouse and children | PK | Owner PDF (High Commission London, NADRA, exit permit) | **Unblocked by the PDF** | **Done 1 Jan 2027 (early)** — ran without the PDF's own pages because all four primary sources opened that day: `visa.nadra.gov.pk` category list, tourist-visa page, exit-permit page, GCC-only "visa prior to arrival" page, and the FCDO Pakistan entry-requirements page. Rebuilt the walkthrough as 9 numbered sections + 8-question FAQ: VPA is gone for the UK (portal lists only the six GCC countries), the 7-day review deadline, exit permit (48–72 h, valid 15 days, 5 documents, 192 nationalities) and the foreign-spouse/children rules. New `<title>` (58 chars) and a dedicated 151-char meta description; `FAQPage` added via the post's own allowlist entry. No fee is printed: none is published for UK passports. |
| 25 | 16 Jan | Upgrade | Dual-currency endorsement: four-card table, student eligibility, the USD 18,000 claim | BD | Bangladesh Bank **FEPD-1 Circular No. 33 (6 Sep 2026)**, verified in `A1-CLAIMS-LEDGER.md` M1 | None | **Already done** — the banking hub and its FAQs carry the USD 18,000 ceiling, the USD 300 card rule, the BDT 300 changer cap, the student NOC point and the Islamic-card structure, all cited to named circulars. The calendar's "Circular No. 40, 30 Sep 2026" was wrong; No. 33 is the sourced one |
| 26 | 17 Jan | Upgrade | Accommodation guide: all-inclusive vs room-only table | UK | Related 20, 24 | None | **Done 1 Jan 2027 (early)** — new sections in EN and BN: "All-inclusive, room-only or half board: what a hotel rate actually includes" (5-column board-basis table built on Nusuk Umrah's package pages, read 1 Jan 2027, which mark each service included or available at additional fees) and "The family-room check before you book" (6 points). FAQ grew 7 → 9 pairs in both locales (board basis, family-rate breakfast) and both headings renumbered to 8. New reference: `umrah.nusuk.sa`. `updatedAt` 2027-01-01; new 141-char meta description; EN/BN body links kept identical |
| 27 | 18 Jan | Upgrade | Singapore visa: agent vs local contact table, balance requirement | BD | Search | None | **Done 1 Jan 2027 (early)** — rebuilt EN + BN on the ICA Bangladesh page (last updated 26 Oct 2026) and the Dhaka High Commission page (last updated 6 Oct 2026): new "Who submits your application" section with a 5-row agent/local-contact/mission table; "Financial evidence" section states that ICA and the High Commission publish **no minimum bank balance**, with the old BDT 1,50,000 / 3–4 lakh figures labelled agent practice; ICA's 3 working days set against Dhaka's at least 5; the S$30 non-refundable fee; the corrected photo rule (one photo, 3 months); 7-question visible FAQ in both locales (FAQPage schema added). Same corrections applied to `/visa/singapore-visa` (EN + BN), the blog snippet, the widget visa note and the admin-only blueprint entry. Four references added (ICA Bangladesh, Dhaka High Commission, ICA SGAC, ICA photo guidelines); `updatedAt` 2027-01-01; new 46-char EN title, 141-char EN description, BN title 51 chars |
| 28 | 19 Jan | Upgrade | UK visa guide: apply the owner's English-only decision | UK | Owner, 19 Dec | None | **Done 1 Jan 2027 (early)** — applied the owner's 19 December 2026 ruling: `uk-passport-umrah-visa-eta-evisa-waiver-step-by-step` is now English-only. `englishOnly: true` added to its frontmatter and every Bengali field removed (titleBn, summaryBn, categoryBn, authorBn, readTimeBn, coverAltBn, seoTitleBn, seoDescriptionBn, snippetBn, faqHeadingBn, audienceLabelBn, aeoSummaryBn, the three `labelBn`/`valueBn` pairs in `aeoFacts`, nine `nameBn` reference labels, `internalLinksBn` and the three `affiliateCtaBn*` keys) along with the `<!-- lang:bn -->` body section; the English copy, its 3 tables and its 11-question FAQ are unchanged. The slug was added to `ENGLISH_ONLY_BLOG_SLUGS` (`src/data/englishOnlyBlogs.ts`) so the switcher, hreflang, sitemap, search index and `/bn/blog` agree there is no Bengali twin, and `/bn/blog/uk-passport-umrah-visa-eta-evisa-waiver-step-by-step` was approved in `allowedRemovedPaths` of `docs/releases/2026-11-24-international-manifest.json` (the third Bengali removal after the two UK Umrah guides of 18 December). No other file changed: the article is a scheduled post, so its Bengali copy lived only in the generated `SCHEDULED_BENGALI_BLOG_OVERRIDES` map and not in `src/data/bengaliContent.ts`. Gates: lint 0; build 195 EN + 179 BN (was 180); verify:build 701/701; all `test:*` pass; `test:blog-locale-gate` 6/6 (11 English-only, 78 bilingual); site-search gzip 145,717 of 148,480 B |

**After day 28.** Doc 13 §6.3–6.5 and the remaining question-bank sections feed the next 28 days.
Re-plan at day 21 with real data.

### Off-calendar refresh — 31 Dec: `hajj-2027-uk-dates-nusuk-registration-cost`

The 1448 status changed inside the calendar window, so the Hajj page was refreshed ahead of the planned
5 Jan slot rather than left stating "nothing is on sale". Opened 31 December 2026: haj.gov.sa's 1 Dec 2026
announcement (registration open since 1 Dec; package viewing and eWallet 15 Rajab 1448 = 24 Dec; booking
1 Sha'ban 1448 = 9 Jan 2027), the SPA release of the same date, Nusuk Hajj's home, FAQ and
PackagesCategories pages, `ServicedCountries` headed "1448 H – 2027 G" with the **United Kingdom** on it,
and both FCDO pages.

EN and BN: quick answer, FAQ 2 and 7, §3 status table, §7 step note, §8 price question, §12 timeline and
§13 checklist now carry the dated sequence; new §"The sales day: what public accounts describe" (table of
five things attributed r/hajj threads say about the 1447 sale, dated and labelled anecdote not policy).
References 9 -> 15 (ministry announcement; five r/hajj threads read through search results — Reddit 403s
from this environment). `reddit.com` filed in `NON_OFFICIAL_HOSTS`. `updatedAt` 2026-11-14 -> 2026-12-31,
readTime 9 -> 10 min. verify:build 695/695; site-search gzip 143,423 of 144,384 (141 KB cap then; the cap is
145 KB after the merge of main and its eSIM guide).

### Off-calendar follow-up — 31 Dec: the two UK pages that still described 1448 as unpublished

After the merge of main, two live UK pages still carried pre-announcement Hajj copy. Same sources, same day,
no new URL:

- `uk-passport-umrah-visa-eta-evisa-waiver-step-by-step` §6 (EN and BN) said "No 2027 dates are published"
  and cited only the 14 Nov 2026 operator-licensing line. Replaced with the 1 Dec 2026 registration opening,
  package viewing and eWallet 24 Dec 2026, booking 9 Jan 2027, the UK on the "1448 H – 2027 G" list, the help
  centre's no-external-platform rule, and the 14–19 May 2027 projection with the crescent caveat. Links the
  Hajj 2027 page in both locales. Three references added (haj.gov.sa announcement, ServicedCountries, FAQ).
  `updatedAt` 2026-12-24 -> 2026-12-31; the visa claims' own 14 Nov 2026 stamps left as checked.
- `umrah-hajj-guide-united-kingdom-2026` §"Is Hajj 2027 open yet?" said "package prices are not yet live —
  checked 18 December 2026". Now states registration open, packages and eWallet viewable, booking 9 Jan 2027,
  no published 1448 package price, and that registering is not acceptance. Its `pep.gov.sa/en/news/1059`
  reference would not open from here, so it is replaced by the haj.gov.sa announcement that was read, plus the
  Nusuk Hajj FAQ; `aeoSummary` and the Hajj aeoFact re-dated 31 Dec 2026 while the cost figures keep their
  18 Dec 2026 basis. `updatedAt` 2026-12-18 -> 2026-12-31.

Gates: build OK; verify:build 695/695; all 62 `test:*` scripts pass; site-search gzip 143,699 of 148,480
(the index reads headings and the first paragraphs only).

### Merge — 31 Dec: main PR #242 (UK hub <-> /uk/umrah links)

`src/components/UkHubView.tsx` gains a "UK Umrah & Hajj hub" section linking `/uk/umrah`; `src/components/UkUmrahLandingPage.tsx` gains a "← United Kingdom travel hub" link back to `/uk`; the `/uk/umrah` meta description now says "12 UK guides" instead of "6 UK blog playbook links". Built checks: one `/uk/umrah` link in `/uk` main, one `/uk` link in `/uk/umrah` main, 12 distinct guide slugs on both, no duplicate ids on `/uk`. Two conflicts resolved: `scripts/verify-build.ts` (comment-only, cap stays 145 KB) and `content/blog/uk-hajj-umrah-fraud-guide.md` (kept the row-12 `aeoSummary`, kept main's two new internal links to the family guide). `test:uk-hub` 22 checks pass; verify:build 695/695; all 62 `test:*` suites pass.

### Calendar row 22 brought forward — 31 Dec: Ihram/miqat clothing table + women's-guide link

Row 22 (13 Jan) ran on 31 December because day 19 shipped the women's-guide clothing table the
same day and the two pages have to say the same thing. `wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules`
(EN in `src/data/blogContent.ts`, BN override in `src/data/bengaliContent.ts`) gains a dated
two-row table at the garment decision point in §3 — men (izar and rida, unstitched; head-covering
and sewn garments prohibited) and women (any clothing that is loose-fitting, covering
appropriately, not restricting movement, not ornamental; the only two prohibitions named for
women are the niqab and gloves; hijab and sandals are not prohibitions) — sourced to the Ministry
Ihram Awareness Guide [2] and the newly added Umrah and Visit Guide [7], both re-opened 31 Dec
2026. The existing sentence that referred to the women's guide in prose now links
`/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates` as an anchor in both locales.
References 6 → 7 in the EN list and the BN override; `updatedAt` 2026-10-19 → 2026-12-31; EN and
BN summaries re-dated in the row-19 style; FAQ still six, no HowTo, no new URL or price. Gates:
build OK (194 EN + 180 BN routes), verify:build 695/695, all 62 `test:*` pass,
`test:ihram-miqat-guide` 28 → 30 checks, site-search gzip 143,674 of 148,480 bytes. Ledger
addendum: `docs/growth/IHRAM-MIQAT-SOURCE-REVIEW.md`. The 13 Jan slot is free again.

---

## 2. What the owner's 23 December PDF changed

The PDF answered seven of the eight items this calendar had listed as blocked. It is a research
document, not a primary screenshot, so each figure still needs the page it names.

| Calendar item | Was | Now |
|---|---|---|
| Saudi visa fees (day 3) | No fee source | PDF gives SAR 50 ETA, SAR 379 e-Visa, SAR 254 eVW — **but its own sources would not load on 24 Dec**, so day 3 publishes "the FCDO states no fee" instead |
| UK 7-night package quotes (day 5) | No dated quotes | Three dated quotes: Ahad £543 quad, Islamic Travel £929, Rawdha £860 quad |
| Malaysia (day 6) | Blocked | **Partly.** RM105 verified on the IMI fee page 24 Dec; the PDF's RM20 could not be verified there, so it is not published. The Dhaka checklist (1 Apr 2022) and the VDR explanation are published |
| Thailand (days 7, 14) | Blocked | **Mostly.** THB 20,000/40,000 and BDT 60,000/120,000, the business-account and group rules, and the no-visible-date note are all verified on the Dhaka page and published 24 Dec. The PDF's loan/FDR/DPS exclusion was **not** on that page, so it is not published |
| Ihram clothing (days 19, 22) | No scholarly source | Saudi Ministry of Hajj and Umrah, Women's Guide for Hajj and Umrah |
| Pakistan (day 24) | Blocked | High Commission London, NADRA categories, VPA and exit permit |
| Dual currency (day 25) | Blocked | FEPD-1 Circular No. 40, 30 Sep 2026, USD 18,000 annual travel quota |
| UAE PAA evidence | Owner had to paste | **Partly solved, 24 Dec.** The owner did not paste PAA boxes; instead the autocomplete and search routes below were worked out, and the harvested query set is recorded in §2b. Days 9–21 are now built on observed queries rather than my guesses |

**One caution recorded.** The PDF is prose a research process wrote, and at least one of its own
citations could not be opened from here. Every figure must be checked against the page it names before
it is published, and where the page will not load, the article says so rather than repeating the number.

---

## 2b. The UAE query evidence harvested on 24 December 2026

**What could and could not be reached, so the record is honest about its own basis:**

| Route | Result |
|---|---|
| Google "People also ask" boxes | **Not reachable.** A PAA box is rendered into the results page; there is no endpoint that returns one |
| Google autocomplete | **Works.** `suggestqueries.google.com/complete/search?client=firefox&hl=en&q=…` returns the live suggestion list |
| DuckDuckGo HTML results | **Works, then throttles.** `html.duckduckgo.com/html/?q=…` returns organic results, including Reddit thread titles, but begins returning HTTP 202 after about six queries |
| `reddit.com` directly | **Blocked.** 403 on `.json`, no response on `old.reddit.com` |
| `alsoasked.com` | **No usable API.** The page is JavaScript-rendered |
| `icp.gov.ae` and `gdrfad.gov.ae` | **Reachable but empty.** Both return 200 and serve a shell with no fee data, so the ICP fee is still unpublished as far as this site can see |

**Method.** Autocomplete is Google's own view of what people type after a seed phrase, ordered by
prominence. It is weaker evidence than a PAA box — it records what is *searched*, not what Google
*chose to answer* — but it is real, it is live, and it is repeatable. It is recorded here as
**observed query evidence, weaker than the owner-supplied PAA set in doc 14**, and the articles built
from it say "checked" on the date, not "Google answers".

### The harvested set

**Golden Visa (day 2, published):** `golden visa uae requirements` · `golden visa uae price` ·
`golden visa uae eligibility` · `golden visa uae benefits` · `golden visa uae student` ·
`golden visa uae salary requirements` · `golden visa uae university list` · `golden visa uae meaning` ·
`uae golden visa price for bangladeshi` · `how much does uae golden visa cost` · `uae golden visa fee`

**Green Visa (day 9):** `uae green visa cost` · `uae green visa eligibility` · `uae green visa benefits` ·
`uae green visa requirements` · `uae green visa application` · `uae green visa salary requirement` ·
`uae 5 year green visa requirements` · `uae green visa rules` · `uae green visa 2025 eligibility requirements`

**Jobseeker visa (day 16):** `uae jobseeker visa requirements` · `uae jobseeker visa cost` ·
`uae jobseeker visa application` · `uae job seeker visa apply online` · `uae job seeker visa official website`

**Retirement visa (day 16):** `uae retirement visa requirements` · `uae retirement visa benefits` ·
`uae retirement visa conditions` · `uae retirement visa eligibility` · `uae retirement visa cost`

**Blue Visa (day 21):** `uae blue visa requirements` · `uae blue visa eligibility` ·
`uae blue visa vs golden visa` · `uae blue visa benefits` · `uae blue visa application` ·
`uae blue visa for environmental experts` · `uae blue visa nomination request` · `uae blue visa cost`

**Bangladesh-side UAE searches (the pillar and `/visa/dubai-visa`):**
`uae visa for bangladeshi open or not` · `uae visa for bangladeshi 2026` · `uae visa for bangladeshi today news` ·
`uae visa for bangladeshi update` · `dubai visa for bangladeshi open now` · `dubai visa for bangladeshi passport from uk` ·
`dubai visa on arrival for bangladeshi passport holder` · `dubai transit visa on arrival for bangladeshi passport holder` ·
`do bangladeshi need visa for dubai` · `can bangladeshi get uae visa` · `how to get uae visa from bangladesh`

**Abu Dhabi vs Dubai (day 20):** `abu dhabi vs dubai which is better` · `abu dhabi vs dubai to live`.
The autocomplete set for this seed is dominated by cricket scores, which is why the published article is a
decision piece rather than a comparison table — the commercial intent sits in "which is better", not "vs".

### Reddit thread titles seen through DuckDuckGo before it throttled

Recorded as titles only, because the threads themselves could not be opened:

- r/dubai — "Golden Visa - Step By Step Guide", "Why WOULD you get a golden visa?", "Got my golden visa.",
  "Golden Visa rejection twice — what to do?", "Golden visa rejected unfairly",
  "Golden Visa — University Student Rejected"
- r/UAE — "Golden Visa Requirements (Dubai)"
- r/abudhabi — "Golden Visa in Abu Dhabi"
- r/dubai — "UAE green visa", "Anyone have any experience with the green visa?", "UAE Green Visa — Self Employed Category"
- r/UAE — "Green visa", "What is a UAE green visa?"

**What these titles establish, and what they do not.** They establish that the live conversation is about
**rejection and self-employed eligibility**, not about definitions — the same finding as doc 13 §2.1. They
do not give the thread text, so no comment, quote or anecdote from them may be cited. The two rejection
titles are the reason day 2's article carries a "why do the guides disagree" section rather than a fee table.

### What is still missing, and what would close it

| Gap | What closes it |
|---|---|
| Real PAA boxes for the five UAE seeds | The owner pastes them, as they did for UK Umrah on 18 Dec |
| The ICP Golden Visa fee | A screenshot of the ICP service page, or a PDF of it — the page is JavaScript-only |
| Reddit thread bodies | Thread URLs or pasted text, since Reddit is blocked from here |

---

## 3. Decisions this calendar asks of the owner

| # | Decision | Recommendation |
|---|---|---|
| 1 | Approve the five new UAE titles (days 2, 9, 16, 21, and the day-20 section) as hypotheses | **Yes.** Every one has a live u.ae page; day 2 is already published on that basis |
| 2 | Publish the PDF's SAR fee figures once the official pages can be opened | **Yes, only then.** Not before |
| 3 | Harness PAA boxes for the UAE cluster the way the UK Umrah set was supplied | **Yes.** It is the only way days 9–21 stop being hypotheses |
| 4 | Day 19 (women's clothing): the Saudi Ministry guide is now in hand | **Proceed.** Cite it as official guidance, not a fatwa |
| 5 | Any item moved to a different day? | Keep the order; shift the column |

---

## 4. Hard stops (inherited, not new)

The ten in doc 14 §11 apply unchanged. Three that bite this calendar:

- No undated money figure (day 2's AED 2 million carries "u.ae, updated 28 Jul 2026").
- No figure from a page that will not open on the day of publication (day 3's SAR amounts).
- No deployment without owner approval.
