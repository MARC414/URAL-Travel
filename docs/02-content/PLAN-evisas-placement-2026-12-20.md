# PLAN — eVisas affiliate: where it can actually earn, for BD and UK

**Status**: Report and proposal. Nothing here is applied. Supersedes the coverage section of
`PLAN-evisas-affiliate-2026-12-18.md`, which assumed no integration existed.
**Date**: 20 December 2026
**Sources**: eVisas destination lists (BD checked 18 Dec 2026, GB checked 6 Dec 2026 via API);
`src/data/evisaProgram.ts`; `src/constants.ts` page inventory; `docs/evisas-gb-catalogue.md`.

---

## 0. What changed since the last plan

The 18 December plan said eVisas was not a partner and covered no useful destinations. Both halves
were wrong by the time it merged:

- `AFFILIATE_LINKS.evisas` shipped in `e1a4fd3` on 15–16 November.
- Seven campaigns are live: `dubai`, `india`, `morocco`, `pakistan`, `thailand`, `turkey`, `uk`.
- UK coverage is 29 destinations, including Saudi Arabia.

What the earlier plan got right still holds: the service fee is not the visa price, and the
disclosures and refund caveats are non-negotiable. Those carry over.

---

## 1. The uncomfortable finding, stated once

`docs/evisas-gb-catalogue.md` asks the only question that matters for a UK audience:

> Is there any GB destination where eVisas is both needed and better?
>
> **No.** For every GB destination where a visa is required, the official government eVisa/ETA is
> free or cheaper and equally fast. For every destination with rich Klook inventory, British
> passport holders already enter visa-free.

That is URAL's own work, checked against GOV.UK. It means **eVisas has no defensible UK money page.**
A UK reader who needs a visa can get it free from the government, and a UK reader going somewhere
nice does not need one at all.

The plan below therefore splits cleanly: **BD is where eVisas can earn. UK is where it should be
disclosed, not pushed.**

---

## 2. BD: 16 destinations, cross-referenced against what the site has

`Y` = a page exists. `—` = no page.

| # | Destination | eVisas type | Site page? | Value |
|---|---|---|---|---|
| 1 | United Arab Emirates | e-Visa | **Y** `/dubai-visa`, `/dubai-guide` | **Highest.** Live campaign `sid=dubai` |
| 2 | Sri Lanka | e-Visa | Partial. A combo itinerary mentions the ETA; no visa page | **High.** Common BD trip |
| 3 | Kenya | e-Visa | — | Medium. No page |
| 4 | Cambodia | e-Visa | — | Medium. No page |
| 5 | Pakistan | e-Visa | — | Medium. UK-facing page exists, BD-facing does not |
| 6 | Morocco | Residency flag | — | Low. Conditional; flag unverified |
| 7 | Turkey | Residency flag | — | Low. Conditional; flag unverified |
| 8 | Bahrain | Residency flag | — | Low. Conditional; flag unverified |
| 9 | Japan | Residency flag | **Y** `/japan-guide` | Low. Conditional; destination page only |
| 10 | Taiwan | Ecode flag | — | Low. Conditional |
| 11 | Ethiopia | e-Visa | — | Low. Thin BD demand |
| 12 | Botswana | e-Visa | — | Low. Thin BD demand |
| 13 | Madagascar | e-Visa | — | Low. Thin BD demand |
| 14 | Nigeria | e-Visa | — | Low. Thin BD demand |
| 15 | Seychelles | e-Visa | — | Low. Thin BD demand |
| 16 | Tajikistan | e-Visa | — | Low. Thin BD demand |

**The concentration is the finding.** One destination of sixteen has a page built for the visa
question (`UAE`), and it is the only one where a page, a live campaign and clear BD demand line up.
Japan has a destination guide but no visa page and carries a conditional flag. Sri Lanka appears only
inside a combo itinerary, which mentions the ETA without answering the visa question.

---

## 3. Where placements should go for BD

### Tier 1 — the UAE cluster (do this first, it is already live)

| Surface | Placement | Campaign |
|---|---|---|
| `/visa/dubai-visa` | Mid-page panel after the documents section | `sid=dubai` |
| `/dubai-guide` | Square creative plus descriptive link | `sid=dubai` |
| `umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide` | Article CTA, UAE leg only | `sid=dubai` |
| `abu-dhabi-sheikh-zayed-mosque-day-trip-from-dubai-guide` | Article rail | `sid=dubai` |
| `chattogram-to-dubai-middle-east-direct-flights-cgp-dxb-biman-flydubai` | Article rail | `sid=dubai` |

`docs/04-monetization/EVISAS.md` already maps these. The work here is **measurement**, not placement.

### Tier 2 — the three missing BD pages worth building

These are the only new pages this plan proposes, and each has a real destination behind it:

| Proposed page | Why it earns | eVisas type |
|---|---|---|
| `/visa/sri-lanka-visa` | Sri Lanka is a top BD leisure destination. The combo itinerary mentions the ETA but no page answers the visa question. eVisas covers it as e-Visa, no conditional flag. Link the combo itinerary to it, do not duplicate | e-Visa |
| `/visa/kenya-visa` | Kenya eTA is required for BD passports, English portal exists, eVisas covers it | e-Visa |
| `/visa/cambodia-visa` | e-Visa, straightforward, no conditional flag | e-Visa |

Each is a normal visa checklist page following the existing `/visa/*` pattern, with one eVisas
panel mid-page and an honest line that the official portal is the comparison. No new URL types.

### Tier 3 — do not place

Morocco, Turkey, Bahrain, Japan, Taiwan carry conditional flags the provider has not explained.
Ethiopia, Botswana, Madagascar, Nigeria, Seychelles and Tajikistan have pages worth building only if
demand shows up in Search Console first.

**The Thailand campaign is correctly handled and should stay.** The provider's nationality list
excluded Bangladesh on 15 November 2026, and `getThailandPanel` in `src/data/evisaProgram.ts`
responds to that properly: the primary action is the official Thai e-Visa portal, the affiliate is a
secondary text link, and the panel states in both locales that the list excludes Bangladesh. It earns
from readers on other passports and routes Bangladeshi readers to the government route.

The only open question is whether Bangladesh has been added since 15 November. Re-check before
changing the copy; do not remove the placement.

---

## 4. Where placements should go for UK

**None as a conversion play.** UK readers who need a visa can get it free, and URAL's catalogue
work already proves it.

Two defensible UK placements exist, and both are disclosure rather than promotion:

1. **The eVisas explainer article** (`DRAFT-evisas-article-2026-12-20.md`). It names the service,
   states plainly that the official portal is usually cheaper, and links out. This is where UK
   readers meet the brand honestly.
2. **`/uk` hub, in the visa section.** A single text link beside the Saudi route guidance, labelled
   as a paid alternative to the official portal.

That is the whole UK plan. Anything more would be selling a service that its own positioning says
UK readers do not need.

### If you want UK income from this, the answer is different countries, not more eVisas links

The UK destinations where a visa *is* required and eVisas covers it are: Azerbaijan, Egypt, India,
Jordan, Kenya, Oman, Pakistan, Tanzania, Vietnam, Cambodia, Laos, Cuba, Suriname, Papua New Guinea.

Of those, **Egypt and India are the ones with real UK travel demand**, and neither has a page on
this site. `docs/evisas-gb-catalogue.md` also records that they have zero Klook hotels, so there is
no competing hotel affiliate on those pages.

That is the honest growth path for UK: build `/destinations/egypt-guide` and
`/destinations/india-guide`, serve the visa question properly, and let eVisas take the paid-assistance
click from readers who would rather not use the Egyptian or Indian portal themselves. Both portals
are widely described as awkward, which is the one condition where paying is defensible.

---

## 5. What must be true before this scales

1. **A worked price example.** UAE and Sri Lanka, Bangladeshi passport: total, government fee,
   service fee. Without it, commission per click cannot be modelled, and the Number rule bars
   quoting any fee.
2. **The affiliate T&Cs.** Specifically whether an article that recommends the official portal is
   permitted. This is the clause that could end the account, and it is not optional anyway.
3. **The Thailand campaign mismatch.** Confirm with eVisas whether Bangladesh is eligible now.
4. **Sub-IDs per placement.** Without them the dashboard cannot say which page earns.
5. **A 30-day baseline** before Tier 2, so uplift is measured rather than asserted.

---

## 6. Recommended sequence

1. Ask eVisas whether Bangladesh was added to the Thailand list, and obtain a worked price example
   for the UAE (owner, with eVisas).
2. Publish the explainer article, Bengali twin included.
3. Measure the existing UAE cluster for 30 days.
4. Build `/visa/sri-lanka-visa` — the largest single gap between coverage and content. The existing
   combo itinerary should then link to it for the visa answer rather than repeating the ETA guidance.
5. Only then Kenya and Cambodia.
6. For UK, build Egypt and India destination pages, not more eVisas placements.

Steps 3 and 4 can run in parallel once step 1 lands.
