# PLAN — eVisas affiliate programme: integration and placement

**Status**: Report only. Nothing here is applied. This plan proposes work; it does not authorise it.
**Date**: 18 December 2026
**Author**: Claude Code session, at owner request

---

## 0. Finding that changes the premise

The request assumed eVisas is already a partner, live on the home page, and needs
more placements. It is not. A repository-wide search on this branch finds **no eVisas
partner key**:

- `AFFILIATE_LINKS` in `src/components/AffiliatePartners.tsx` has 16 keys — `aviasales`,
  `klook`, `klookHotels`, `tiqets`, `airhelp`, `kkday`, `kkdayHotels`, `kiwitaxi`,
  `welcomePickups`, `airalo`, `qeeq`, `radicalStorage`, `yesim`, `kiwi`, `getTransfer`,
  `goCity`. No `evisas`.
- No `evisas`, `eVisas` or `ev*.tpo.li` string exists anywhere in `src/`, `scripts/`,
  `public/` or the root docs.
- No affiliate CTA on any of the 48 posts points to a visa product. The 45 declared
  `affiliateCTA` blocks distribute as: aviasales 16, klook 9, airalo 9, kiwitaxi 7,
  kkday 2, tiqets 1, airhelp 1.

So there is no eVisas banner in the middle of the home page to copy. The mid-page
pattern the owner is describing is the one used by the existing promos —
`KKdayPromoBanner` (on `/experiences` and destination pages), `PromoCard` inside
`AiraloEmbed` and `AirHelpWidget`, and `KlookHotelSpotlight`. **The plan below builds
eVisas on that same pattern.** Before any of it can ship, one fact must be resolved
(Section 1).

---

## 1. Blocker: the tracking link does not exist yet

eVisas is **not** a Travelpayouts partner program. Its affiliate scheme is run
in-house at `affiliate.evisas.com`, which means it does not fit the `.tpo.li` shape
the registry is built around.

**Owner action required before engineering starts:** register at
`affiliate.evisas.com/register` and issue the tracked referral link. Only then can the
registry entry exist, because `AFFILIATE_LINKS` values are real URLs — a placeholder
would ship a dead button, which the prerenderer is already written to drop silently
(`renderBlogAffiliateCtaHtml` returns `""` when resolution fails).

### Programme terms (from evisas.com/affiliate, read 18 Dec 2026)

| Term | Value |
|---|---|
| Base commission | **30% of the service fee** on each successful sale |
| New-affiliate boost | **1.5× (≈45%) for the first 180 days** |
| Returning-customer window | 12 months from referral |
| Cookie | **365 days** |
| Payout | Monthly, Wise or bank transfer, **USD 50 minimum** |
| Materials | Auto-generated banners, text links, QR code, co-branded `/c/<code>` landing page |
| Entry point | `affiliate.evisas.com/register` |

The 365-day cookie is the single most valuable property here and it drives the
placement strategy in Section 4: a reader who reads a visa guide in January and
applies in July still pays URAL, so **placements should sit on the pages where visa
intent starts, not only where it converts.**

### The problem the plan must answer honestly

**30% of the service fee is not 30% of the visa price.** Government fees are passed
through at cost (evisas.com/faq: "government fees are included in our pricing and are
remitted to the relevant government authority"). Commission is earned only on the
service-fee slice, which eVisas does not publish. A realistic e-Visa order is perhaps
£30–£90 total; if the service fee is a minority of that, a click is worth well under
£5 and often nearer £1–3. **This must be measured, not assumed** — see Section 6.
Set expectations accordingly: eVisas is a high-volume, low-value, high-intent partner,
not a flight-ticket partner.

---

## 2b. Fit against the site's own editorial rules — read this before approving

URAL has an unusually strict content contract (`AGENTS.md` §2b, the Number rule, the
source-gate discipline). eVisas collides with it in two places, and both need an owner
decision.

**Conflict 1 — eVisas is a paid intermediary, and URAL's visa pages tell readers to
use official portals.** Every one of the six visa pages and the UK visa walkthrough
is built on "verify current rules and fees with official sources before applying"
(`src/App.tsx` visa metadata) and "applicants may often use an official government site
at a lower cost" is eVisas's own admission. Recommending a paid middleman without
saying so would break the site's credibility contract with a YMYL audience.

**Required framing, non-negotiable:** every eVisas placement must carry the
disclosure that eVisas is an independent, non-government service, that the same visa
can often be obtained directly from the official portal for less, and that eVisas does
**not** guarantee approval (evisas.com/faq: "we cannot guarantee approval"). This is
not a legal nicety — it is what stops the affiliate from corroding the trust the visa
pages were written to earn.

**Conflict 2 — refunds are narrow, and URAL should say so.** From
evisas.com/refund-policy (read 18 Dec 2026): government fees are non-refundable once
submitted; service fees are refundable only "up to 70%" and only when eVisas cannot
process the application; refusals are **not** refunded; change of mind after work
begins is **not** refunded. A reader who assumes "money back if rejected" will be
angry, and the complaint will land on URAL. The disclosure must state this plainly.

---

## 3. Coverage reality check (this reshapes the whole plan)

eVisas's destination list is **nationality-dependent**, and it is much narrower than
"42+ destinations" suggests. Measured on 18 Dec 2026:

**Bangladesh passport — 16 destinations:**
Bahrain (Residency), Botswana, Cambodia, Ethiopia, Japan (Residency), Kenya,
Madagascar, Morocco (Residency), Nigeria, Pakistan, Seychelles, Sri Lanka, Taiwan
(Ecode), Tajikistan, Turkey (Residency), United Arab Emirates (e-Visa).

**UK passport — UNVERIFIED.** The destination page ignored the nationality parameter
and returned the Bangladesh list again. This must be checked by hand in a browser with
the search field before any UK page carries an eVisas placement.

**What this means, concretely:**

- **Saudi Arabia is NOT covered.** That rules out the Hajj, Umrah, Ramadan Umrah and
  Madinah-first pages — the four most valuable new pages on the site — and the Saudi
  visa page. Do not place eVisas there. A visa CTA on a Hajj page that cannot serve a
  Hajj visa is worse than no CTA.
- **Thailand, Malaysia, Singapore, Maldives, Nepal, India, Egypt, Vietnam are NOT
  covered.** Most of the site's existing visa checklists cannot carry eVisas.
- **UAE, Sri Lanka, Kenya, Cambodia, Turkey are covered for Bangladeshis.** These are
  the real placements.

This is the most important sentence in the plan: **the affiliate is a Bangladesh-passport
product for a specific handful of Asian and African destinations.** It cannot be the
site-wide "every page has a visa banner" the request describes. Any plan that puts it
on every page will place dead links on more than half the site.

---

## 4. Placement plan

### 4.1 Registry first (prerequisite, engineering)

Add to `src/components/AffiliatePartners.tsx`, following the existing pattern exactly:

- `AFFILIATE_LINKS.evisas` — the real tracked URL from the dashboard (not `.tpo.li`;
  this partner is direct, so note the deviation in the comment block so the next
  reader does not "fix" it back to a `.tpo.li` shape).
- `AFFILIATE_OFFER_REGISTRY.evisas` — `status: "active"`, `offerType: "evergreen"`,
  `fallbackPartner` to be decided (there is no obvious visa fallback; the honest
  choice is to omit the CTA rather than redirect to a flight search).
- Per-placement `sub_id`s for every page in 4.2, following the
  `TRAVELPAYOUTS_REFERRAL_SUB_IDS` convention — short, lowercase, stable, never reused.
  Without these the dashboard cannot tell which page earns, and the entire point of
  this exercise is measuring interaction.

### 4.2 Where the placement goes

Three tiers. Do not skip to Tier 3.

**Tier 1 — dedicated money page (build this first).**
`/visa/evisas-assisted-visa-service` — an editorial explainer that *is* the
"full article about eVisas" the owner asked for (draft: `docs/02-content/DRAFT-evisas-company-research-2026-12-18.md`).
The mid-page banner sits inside it at the point where the reader has decided they
want help. This page absorbs all SEO risk and keeps commercial content off the
editorial visa checklists.

**Tier 2 — the five pages that can actually serve it.**
| Page | Placement | Why |
|---|---|---|
| `/visa/uae-visa` | mid-page banner, after the "documents" section | UAE e-Visa is eVisas's strongest Bangladesh product |
| `/visa/sri-lanka-visa` (if it exists; else create) | mid-page | Covered, high volume, cheap |
| `/visa/kenya-visa` (if it exists; else create) | mid-page | Covered |
| `/visa/malaysia-visa` | **inline text link only**, not a banner | Malaysia e-Visa is NOT on eVisas's list — a banner would mislead; a "compare a paid service" link is honest |
| `/travel-creator-resources` | resource list | eVisas is a legitimate tool for creators planning trips |

Placement mechanics: a `PromoCard partner="evisas"` inserted **mid-article, after the
second H2**, mirroring where `PromoCard` already renders in `BlogPostRouteView`
(line ~1815) and where `KKdayPromoBanner` sits on `/experiences`. Mid-page is correct
for this partner because visa intent builds through the page — the top of the page is
where readers are still deciding *whether* they need a visa.

**Tier 3 — a reusable `EvisasBanner` component.** Only once Tiers 1–2 have data. Build
it as a proper component (not an inline `PromoCard`) with: the disclosure block from
§2b, the refund caveat, `target="_blank" rel="noopener noreferrer sponsored"`, a
per-placement `sub_id`, and Bengali parity per `AGENTS.md` §2b. Prerender it the way
`renderBlogAffiliateCtaHtml` does so it exists in crawlable HTML.

### 4.3 Explicitly NOT here

- **No eVisas on Hajj / Umrah / Ramadan / Madinah-first / Saudi visa pages.** Not
  covered. A placement there is a lie of omission.
- **No eVisas in `PartnerLogoMarquee`.** That strip is the booking-inventory
  trust signal under the hero; a paid visa intermediary does not belong in it.
- **No hardcoded `affiliate.evisas.com` URLs** in any component — registry only.

---

## 5. Getting interaction, not just impressions

The request was "more interaction and results." Impressions are the easy part; the
plan should be judged on click-through and conversion. Levers, in order of expected
effect:

1. **Sub-IDs everywhere** (§4.1). Without them there is no measurement and no
   optimisation — this is the whole ballgame.
2. **The 365-day cookie means repeat exposure compounds.** A reader who sees eVisas on
   the UAE visa page in January and again on the dedicated explainer in June is one
   cookie. Placements should be *consistent in claim* across pages so the second sighting
   reinforces rather than contradicts.
3. **CTA copy must name the destination, not the brand.** "Check your UAE e-Visa" beats
   "Apply with eVisas" — the reader's intent is the destination, not the intermediary.
   This is consistent with how the existing `affiliateCTA` blocks are written (they name
   the trip, e.g. "Compare the Fare Before You Ask Your Bank").
4. **Put the honest comparison next to the button.** "Official portal: free, you fill the
   form. eVisas: service fee, they review and submit." A reader who is told the trade-off
   clicks with intent and does not refund — which protects commission and reputation at
   the same time.
5. **Measure against a baseline.** Record clicks and conversions for 30 days before
   adding Tier 2, so the uplift is measured rather than asserted (`AGENTS.md` §7.6: never
   record a projected number as if measured).

---

## 6. What is UNVERIFIED and must be checked before shipping

1. **UK passport coverage.** The destination page ignored the nationality parameter.
   Check in a browser. If UK coverage is thin, the UK-first content direction means this
   affiliate is a Bangladesh-market play and the UK pages get no placement.
2. **Service-fee size.** Ask eVisas for a worked example (total price, government fee,
   service fee) for the UAE and Sri Lanka for Bangladesh. Without it, commission per
   click cannot be modelled and the programme cannot be prioritised against aviasales.
3. **Whether the programme tolerates a site that also tells readers to use the official
   portal.** The T&Cs were not read. This is the one thing that could get the account
   closed, and the disclosure in §2b is not optional anyway.
4. **Approval of the co-branded landing page.** `/c/<code>` implies co-branding; confirm
   URAL's brand may appear there before linking to it.

---

## 7. Recommended sequence

1. Owner registers at `affiliate.evisas.com`, reads the T&Cs, and answers §6.1–6.2.
2. Engineering adds the registry entry with real links and sub-IDs (no placements yet).
3. Editorial publishes the dedicated explainer (draft ready) — this is the SEO-owned page.
4. Add the UAE banner; measure 30 days.
5. Only then Tier 2 and the `EvisasBanner` component.

Steps 3 and 4 are independent once step 2 lands and can run in parallel.
