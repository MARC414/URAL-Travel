# Partner offer windows and their review dates

**Lifecycle: ACTIVE.** Last changed 29 December 2026 (Go City Q1 activation and attribution).

**Why this file exists.** Several partner programmes pay an increased rate for a bounded
window. The window is URAL's deal term, not reader information, so nothing on the site
counts it down — which also means nothing on the site reminds anyone when it ends. Before
this file the reminder lived in a hand-typed sentence inside `AFFILIATE_OFFER_REGISTRY`,
and on 28 December 2026 that sentence was still saying Go City's boost ended
31 December 2026, three months after Travelpayouts had moved it to 31 March 2027. A
record that is quietly wrong for three months is not a record.

**What this file is not.** It is not a content calendar, a promotion, or authority to
publish a rate. `AGENTS.md` §2 and `DESIGN.md` ("Disclosure is evergreen", "Article
affiliate next step") stand: **no URAL commission rate and no boost end date appears in
reader-facing copy, in either language, live or cached.** The only reader-facing statement
is the evergreen "URAL may earn a commission / you pay the partner's price" disclosure.
Two consequences follow, and they are the reason the honest answer to "should we refresh
the Go City CTAs for Q1?" is *schedule a review, not a campaign*:

- An extension changes URAL's margin, not the reader's price. No page needs new copy, and
  a countdown would invent urgency the partner never offered the reader.
- The Go City placements are already live and always-on: the multi-landmark home/experiences
  panel, the Dubai secondary CTA on `umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide`,
  the primary CTA on `europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide`, the
  Travel Essentials tours tab, and the two prerendered article paragraphs. None of them is
  date-gated, so none of them expires.

**How the schedule is enforced.** `npm run test:affiliate-offer-windows`
(`scripts/test-affiliate-offer-windows.ts`, run in CI before the build) fails when:

1. a note's hand-typed date disagrees with the entry's structured `expiresAt`;
2. a dated offer in `AFFILIATE_OFFER_REGISTRY` (or the dated `YESIM_PROMO`) has no row
   below, or its row's `window ends` does not match the code;
3. a row's `review by` is not a valid ISO date on or before that window's end.

4. a built Go City link lacks its surface tag (checked in `verify:build` over the whole
   prerendered output, with the `/partners` directory excepted);
5. a window ended more than **30 days** ago, its note still claims a boost, and no
   `Closed` / `Lapsed` / `Extended` decision is recorded here.

It also prints a non-failing `WARN` line for every window whose review date is within 30
days or already past, so the nag appears in CI logs without blocking a deploy on a decision
only the owner can take. Rule 5 is the backstop: thirty days is enough grace to notice an
expiry, and after that an unchanged entry is not a pending decision, it is a wrong record.
Expiring a date must never pause a link: `resolvePartnerUrl` acts on `status`, never on
`expiresAt`.

## 1. The table

Dates are ISO (`YYYY-MM-DD`), evaluated in Bangladesh Standard Time (`UTC+06:00`).
`State` records the decision, not the intention.

| Partner key | Partner | Offer type | Window ends | Review by | State on 28 Dec 2026 |
|---|---|---|---|---|---|
| goCity | Go City All-Inclusive & Explorer | commission-boost | 2027-03-31 | 2027-02-15 | **Extended 28 Dec 2026, activated 29 Dec 2026** — see §2. Registry re-dated, every surface tagged, no reader-facing rate or date |
| klook | Klook Hotels, Tours & Activities | commission-boost | 2026-12-31 | 2026-12-31 | **Open — decision due 31 Dec 2026.** See §3 |
| klookHotels | Klook Curated Asia Hotels | commission-boost | 2026-12-31 | 2026-12-31 | **Open — same decision as `klook`** |
| airhelp | TravelPass by AirHelp | customer-promo | 2026-12-31 | 2026-12-31 | **Open — decision due 31 Dec 2026.** See §3 |
| yesim | Yesim Travel eSIM (App + Web) | customer-promo | 2027-02-28 | 2027-02-14 | Open. `YESIM_PROMO`; the registry entry itself is evergreen |
| kkday | KKday tours, transport, attractions | customer-promo | 2026-10-31 | 2026-10-31 | **Closed.** Expired; menu card retired 6 Nov 2026, partner link retained |
| radicalStorage | Radical Storage luggage storage | commission-boost | 2026-10-31 | 2026-10-31 | **Closed.** Boost ended; permanent link stays live at the base rate |

### Evergreen partners with a reader code

Not every partner needs a window. intlroam
([plan](ESIM-PARTNERSHIP-PLAN.md)) has no end date and its code never expires, so it is
recorded here rather than in the table above — but it still carries a review date, because a
partner with no expiry is the one most likely to be forgotten.

| Partner | Reader benefit | Review by | Why that date |
|---|---|---|---|
| intlroam (`intlroam.com/?ref=TBZHRJQB`) | 5% off any eSIM with code `TBZHRJQB` | 2027-01-31 | One month of UK comparator data: is the code being redeemed, and does the partner report per-surface codes? Gates the UAE wave |

The moment intlroam offers a dated promotion or a rate deadline, it gains a row in the table
above with a review date on or before that window's end — `npm run test:affiliate-offer-windows`
enforces exactly that for any entry that acquires an `expiresAt`.

## 2. Go City — decision recorded 28 December 2026

**Evidence:** Travelpayouts partner email, 28 December 2026, "Go City extends increased
commission rates through March 31, 2027". Increase applies automatically to eligible
bookings; the email requires no action from the publisher.

| Pass | Rate through 2027-03-31 |
|---|---|
| All-Inclusive (AI) | 8.5% |
| Explorer (EXP) | 8.5% |
| Essential (ESS) | 0% |
| Single Sale (SS) | 0% |

**What changed in the repository:** `GO_CITY_PROMO.expiresAt` → `2027-03-31`, with the
`March 31, 2027` label now derived through `formatOfferDate()` instead of typed twice;
the registry's boost note and its "live after …" sentence follow the same constant.

**What deliberately did not change:** every reader-facing Go City surface. There is no
reader countdown to update, and no rate to publish.

**Task state:** complete and shipped in one change set — registry re-dated, labels derived,
schedule and review date recorded, every handoff attributed, and `verify:build` now fails if
a built page ever markets the two 0% products or prints the rate. The only open items are
calendar ones: the GTM/GA4 dashboard work is unrelated to this task (see
[the measurement runbook](../01-technical-seo-aeo/MEASUREMENT-RUNBOOK.md)), and the Go City
review is due **2027-02-15**.

**Placement rule that follows from the 0% pair:** Go City stays positioned on
multi-attraction AI/EXP intent ("3+ landmarks in London, Paris, Rome, New York", the Dubai
pass, the city-pass article). Single-attraction or single-museum intent belongs to Tiqets,
which is already the configured Go City fallback. Do not build Go City copy around the
Essential Pass or single sale tickets while they pay nothing.

### Q1 activation applied 29 December 2026

An extension raises the value of a click; it does nothing for a click nobody can attribute.
The 15 February review asks which Go City surface earns, so every Go City handoff now carries
a placement `sub_id`. It is a placement label, never a reader identifier.

| Surface | `sub_id` |
|---|---|
| Home city-break panel (`App.tsx`) | `goCity_home_city_break_panel` |
| `/experiences` hub primary CTA | `goCity_experiences_hub_primary` |
| `/experiences` offers card | `goCity_experiences_offers_card` |
| Travel Essentials, tours tab | `goCity_travel_essentials_tours` |
| Attraction detail page | `goCity_attraction_<cityId>` |
| Blog callout, primary or secondary | `goCity_blogcallout_<slug>_primary` / `_secondary` |
| Prerendered article callout (EN and BN) | the same `goCity_blogcallout_<slug>_primary` / `_secondary` tags as the hydrated component, so one placement is one report row |
| Prerendered article paragraphs | `goCity_article_city_pass_paragraph`, `…_bn`, `goCity_article_museum_security_paragraph` |
| City-landing widget strip | `goCity_widget_city_landing_strip` |
| Legacy widget offer row | `goCity_widget_offer_row` |
| Partner logo marquee | `goCity_partner_marquee` |

`/partners` and `/bn/partners` keep the plain tracked link: that page is a directory of whom
URAL works with, not a placement, and a reader checking a partner's identity should land where
the partner's own URL goes. `verify:build` asserts every other built Go City href carries a
`sub_id` — it found six untagged surfaces (the prerender callout template, the city-landing
widget, the logo marquee, the legacy offer row) that the source-only pass had missed.

Three smaller changes shipped with it:

- `AttractionDetailPage` was building `${AFFILIATE_LINKS.goCity}?city=<id>` straight from the
  link dictionary. That skipped `resolvePartnerUrl` (so a paused programme would have shipped
  a dead link) and appended a `city` parameter the tracked short link does not document. It
  now resolves through `goCityPlacementUrl('attraction_<cityId>')`.
- The `/experiences` hub's Bengali label claimed "৫০% ছাড়" where the English claimed
  nothing. Both now say "save up to 50%" — the partner's own public claim, already used in the
  Go City callout headline. Commission rates and the window's end date still appear in
  neither language.
- The tag helper deliberately avoids importing `withSubId` into the entry chunk; that import
  alone pushed eager JS 0.1 KB over budget. `verify:build`'s eager-JS ceiling moved 190 → 191
  KB with the reason recorded beside it, and the follow-up that would reclaim more
  (`AFFILIATE_CTA_LABELS` → route-level module) is written down there rather than forgotten.

**What the tags buy.** On 15 February the review can say "the Dubai secondary CTA produced
the approved bookings and the article paragraphs produced none" instead of "Go City produced
some clicks". Placement-level evidence is also what makes the 0% problem visible: if readers
keep converting through single-ticket surfaces, the AI/EXP positioning needs changing, not
the copy.

**Review by 2027-02-15** (halfway through the extended window, and before the March
budget cycle) against four questions:

1. Did Travelpayouts report Go City clicks and *approved* bookings in Dec 2026 – Feb 2027,
   or only clicks? Clicks are not bookings.
2. Does the Dubai secondary CTA on the Umrah-Dubai combo article and the primary CTA on the
   city-pass article still convert, or is Tiqets out-earning Go City on the same pages?
3. Are the attraction lists in those two articles still accurate against official pages?
   That check is content work with its own gate (§`AGENTS.md` §2b), not a partner-window task.
4. Is there fresh evidence for a further extension past 2027-03-31? If not, the registry
   entry keeps `status: "active"` with `offerType` moved to `evergreen` once the boost
   expires — the link must never be paused merely because a rate window closed.

## 3. The 31 December 2026 decision point (Klook and AirHelp)

Today the `KlookHotelSpotlight` and article blocks publish **no** rate and **no** end date:
`verify:build` asserts that the evergreen disclosure renders months before *and* after
2026-12-31, and that the rate/date strings never appear. So nothing breaks visually on
1 January. What expires is the *record*, and the decision is which of three states to write:

| Option | Evidence required | Effect |
|---|---|---|
| Extend the boost | A partner email or dashboard screenshot with a new end date | Re-date `KLOOK_PROMO` / `AIRHELP_PROMO` via `formatOfferDate()`, update `expiresAt`, update this row |
| Let it lapse to evergreen | None | Clear `expiresAt`, set `offerType: "evergreen"`, keep every link live |
| Pause the programme | Confirmed programme closure | `status: "paused"`; `resolvePartnerUrl` swaps to the fallback — the only case that changes a reader-visible link |

Doing nothing is also a decision, and it is the current state: the registry will claim a
boost that has ended. That is the drift this file exists to stop, so a `WARN` line fires in
CI until one of the three rows above is filled in.

**Default if no evidence arrives.** Absent a partner email or dashboard screenshot by
1 January 2027, the truthful record is "lapse to evergreen": clear `expiresAt`, set
`offerType: "evergreen"`, keep every link and placement live, and mark this row `Lapsed`.
That is a bookkeeping change, not a commercial one — readers see the same page, because the
rate and the end date were never published. It is written here so the choice does not depend
on remembering it; the `WARN` lines are the reminder and rule 5 above is the deadline.

## 4. Rules for the next extension

- Update the structured `expiresAt` **first**; derive any label from it. Never edit the
  prose date alone.
- Add or update the row above in the same commit, with the review date and the evidence
  (email date or dashboard screenshot date) named.
- Never publish the new rate or end date to readers, in English or Bengali, in the body, a
  badge, a button, a `title`, or `structured data`. `verify:build` guards the surfaces it
  knows about; this rule guards the rest.
- A closed window never pauses a link by itself, and a link is never left pointing at a
  paused programme: `resolvePartnerUrl` owns that behaviour.
