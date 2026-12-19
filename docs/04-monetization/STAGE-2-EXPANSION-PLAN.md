# Stage 2 — Expansion: the earning plan (v2 — UK-first)

**Lifecycle: CURRENT PLAN. v2 created 2 December 2026. Supersedes v1 of the same date.**
**v1 (Bangladesh-audience order) is archived at
[`docs/history/2026-12-02-stage-2-bd-audience/STAGE-2-EXPANSION-PLAN-v1.md`](../history/2026-12-02-stage-2-bd-audience/STAGE-2-EXPANSION-PLAN-v1.md).**
**Status: E0 is on GitHub `main` with no page changes. E1 and release are not approved.**

Read with:
- [`KLOOK-PARTNER-ASSETS.md`](KLOOK-PARTNER-ASSETS.md) — what the raw files are and what may not be done with them
- [`EXPANSION-OPERATING-MANUAL.md`](EXPANSION-OPERATING-MANUAL.md) — how any tool or person works on this stage
- [`STAGE-2-EXECUTION-REGISTER.md`](STAGE-2-EXECUTION-REGISTER.md) — calendar, tracking spec, risks, rollback, decision log
- [`CLAUDE-CONTENT-BRIEF.md`](CLAUDE-CONTENT-BRIEF.md) — the writing brief handed to Claude
- [`CLAUDE-STAGE-2-V2-WORK-ORDER.md`](CLAUDE-STAGE-2-V2-WORK-ORDER.md) — the numbered task order handed to Claude for this plan

---

## 0. What changed in v2, and the two corrections that caused it

On 2 December 2026 the owner made a decision of scope, not of tactics:

> **New content is written for a UK reader, in English only. The existing 70 posts and their
> Bengali twins are not touched.**

That is the **hybrid** option: new content UK-only, existing content left bilingual. It is a real
change to who the site writes for. It is **not** a change to what is already published.

While checking the evidence for that decision, two things I had stated earlier turned out to be
wrong. Both are corrected here rather than quietly dropped, because both change the plan.

### Correction 1 — eVisas is an *inbound* channel, and that is an opportunity, not a write-off

**First, the mechanics.** Every campaign in `EVISAS_CAMPAIGNS` sells a visa to *enter* the named
country: `uae`, `morocco`, `thailand`, `pakistan`, `uk`. The copy proves it — `src/data/evisaProgram.ts:391`
reads *"For your UK visa, check eVisas' UK visa assistance"*.

**Second, the correction.** An earlier draft of this section concluded that eVisas is therefore a
zero-revenue channel for a UK audience. **That was wrong. It was the right mechanism with the wrong
audience attached.** A UK-reader site is not stuck with the outbound campaigns; it can point at the
whole eVisas catalogue for destinations that require a visa of a British passport. See §3A for the
full analysis, the inventory match, and what still has to be confirmed.

**Third, the placement bug — narrower than first reported.** The seven UK Umrah placements are
outbound pages written for British readers (`"UK Umrah Packages (2026): ATOL Checks…"`,
`"UK to Saudi Flights for Umrah (2026)…"`) yet they render a UK-visa CTA. That mismatch is real.

`/destinations/london-guide` is **not** part of the bug, contrary to an earlier statement here.
Its title is *"London Destination Guide **from Bangladesh**"*, it has a `/bn/` twin titled
*"বাংলাদেশ থেকে লন্ডন ভ্রমণ গাইড"*, and its reader is a Bangladeshi planning a UK trip. For that
reader `sid=uk` is exactly correct. **Do not remove it.**

So the flagged surface is **7 articles, not 8**, and the fix is a **removal on the English surface**
— not a re-point, and not a deletion of the whole entry (§4, U4).

### Correction 2 — the Bengali argument was right for the wrong reason

I said Bengali twins are wrong for UK articles because they carry `bn-BD` hreflang. Checked
against the built output, the locale signal is not that tidy:

| Page | Declared `hreflang` | `og:locale` |
|---|---|---|
| `/blog/uk-passport-umrah-…` | `en`, `bn`, `x-default` | `en_US` |
| `/uk` | `en-gb` only | `en_GB` |
| `/` | `en` | `en_GB` |
| `/bangladesh` | `en-bd` | `en_BD` |

So English blog pages already declare plain `en` with `en_US`, not `en-GB`. The locale story is
inconsistent before Bengali enters the picture (`src/utils/pageLocale.ts:26–45`).

The **real** reasons to stop writing Bengali for UK articles still hold, and they are enough:

1. **Six build gates hard-assert parity.** Bengali blog count must equal English blog count. Adding
   one English-only post turns `npm run verify:build` red in six places (§5 lists them).
2. **Cost with no reader.** `src/data/bengaliContent.ts` is 4,749 lines / 992 KB for 70 posts.
   A UK reader never opens it.
3. **Thin duplicated signal on a young domain.** Two URLs, one article, half the internal links on
   each. For a site with no ranking history in these markets, one strong English page beats two
   half-linked ones.

The mechanism is still needed either way — but the justification is gates and cost, not hreflang.

### What this means overall

The pivot is **sound but narrower than first stated**. It is worth doing because of inventory and
audience depth, not because of eVisas. See §2.

---

## 1. The decision, stated plainly

| Question | v1 answer | v2 answer |
|---|---|---|
| Who is new content written for? | Bangladeshi traveller | **UK traveller** |
| What language does new content ship in? | EN + BN | **EN only** |
| What happens to the 70 existing posts? | Unchanged | **Unchanged — still EN + BN** |
| Does Bengali stop everywhere? | n/a | **No. It stops for new UK content only** |
| Does the Klook inventory change? | No | No |
| Does the SubID plumbing still come first? | Yes | **Yes, unchanged** |

**Why not "stop Bengali everywhere":** 41 of the 70 slugs name Bangladesh, and 30 of 70 sit in the
`Hajj & Umrah` category. 70 Bengali pages with 70 Article-schema twins is the only asset on this
site that a competitor cannot copy in a weekend. It also already ranks. Amputating it to fund a
market with zero ranking history trades a working engine for a hypothesis.

**Why not "keep writing Bengali for new UK content":** the reader is not there. It doubles the
per-article cost and halves the internal linking on each copy.

---

## 2. What the passport test actually licenses

The test is: *whose passport is this page for?* Applied to Klook's inventory against verified
entry rules (checked 2 December 2026):

| Destination | UK passport | Confirmed on | Klook offers | Klook hotels | Hotels with a city | Verdict |
|---|---|---|---:|---:|---:|---|
| **Japan** | No visa, 90 days | GOV.UK Japan entry requirements | 914 | **168** | **101** | **Best UK-depth market in the pack** |
| **China** | No visa, 30 days, to **31 Dec 2028** | GOV.UK China + MFA/FMCO 1 Dec 2026 | 336 | **125** | 36 | **Second, and now long-dated** |
| Thailand | No visa, 60 days | — | 217 | 100 | **0** | Inventory yes, city pages no |
| Taiwan | Visa-free 90 days | — | 129 | 111 | (not counted) | Hold |
| Hong Kong & Macau | Visa-free | — | 24 | 100 | (not counted) | Hold |
| Europe | Free movement | — | 201 | **0** | 0 | **No hotel inventory at all** |
| UK domestic | n/a | — | 26 | **0** | 0 | **No hotel inventory at all** |
| Singapore | Visa-free | — | 32 | 4 | — | Too thin |
| Malaysia | Visa-free | — | 28 | 101 | — | Inventory without audience pull |
| UAE | Visa-free | — | 4 | 0 | 0 | Nothing to build |
| Americas | ESTA / visa | — | 114 | 20 | — | Not now |

Three findings that set the order:

**Finding A — the old reason to defer Japan and China has evaporated.** v1 put China at E6 and
Japan at E7 *because* the visa was hard for a Bangladeshi passport. For a British passport there
is no visa at all, and China's waiver now runs to **31 December 2028** — longer than any deal in
the Klook pack. The constraint that ordered v1 no longer exists.

**Finding B — Thailand cannot support a city hotel page.** All 100 Thailand hotels have an empty
`city` field. Japan has 101 city-keyed hotels (Tokyo 28, Osaka 13, Kyoto 11, Fukuoka 7, Sapporo 5).
So the `KlookHotelSpotlight` surface — the one already mounted at
`src/routes/HotelsRouteView.tsx:206` — can only be driven properly by Japan. This is a stronger
argument for Japan-first than anything in v1.

**Finding C — there is no hotel inventory for the UK or Europe.** A UK-reader page about London,
Paris, Rome or Edinburgh has **zero** Klook hotels to attach. Hotels pay 8% on the largest basket,
so a UK/Europe page is an attraction-ticket page (12%) with no hotel back end. Japan and China are
the only markets where both halves exist. **Do not write a UK or Europe hotel page until Klook
supplies that pack.**

---

## 3. Inventory, measured

Figures generated from `src/data/klook/registry.ts`, snapshot **2026-12-02**, re-checked by
`npm run verify:klook`. One row = one bookable product, not one spreadsheet row.

| Destination | Offers | Attr | Tours | Hotels | Hot-selling | Deal hotels | Latest live end |
|---|---:|---:|---:|---:|---:|---:|---|
| **Japan** | **914** | 29 | 884 | **168** | 42 | 101 | **2028-03-31** |
| **Mainland China** | **336** | 29 | 307 | **125** | 41 | 36 | 2026-12-31 |
| Thailand | 217 | 8 | 206 | 100 | 41 | 0 | 2027-01-31 |
| Europe | 201 | 5 | 196 | 0 | — | 0 | 2026-12-31 |
| South Korea | 161 | 6 | 142 | 0 | — | 0 | 2026-12-31 |
| Taiwan | 129 | 11 | 116 | 111 | — | 17 | 2026-12-31 |
| Oceania | 125 | 3 | 122 | 0 | — | 0 | 2026-12-31 |
| India & South Asia | 120 | 0 | 120 | 0 | — | 0 | 2026-12-31 |
| Rest of world | 120 | 0 | 120 | 0 | — | 0 | 2026-12-31 |
| Americas | 114 | 8 | 106 | 20 | — | 0 | 2027-05-17 |
| Indonesia (Bali) | 83 | 1 | 82 | 0 | — | 0 | 2026-12-31 |
| Vietnam | 76 | 9 | 67 | 0 | — | 0 | 2027-01-03 |
| Singapore | 32 | 14 | 18 | 4 | — | 4 | 2027-07-31 |
| Malaysia | 28 | 1 | 27 | 101 | — | 2 | 2026-12-31 |
| United Kingdom | 26 | 0 | 26 | 0 | — | 0 | 2026-12-31 |
| Hong Kong & Macau | 24 | 6 | 17 | 100 | — | 0 | 2026-12-31 |
| Türkiye | 9 | 0 | 9 | 0 | — | 0 | 2026-12-31 |
| United Arab Emirates | 4 | 4 | 0 | 0 | — | 0 | ongoing |
| Philippines | 1 | 0 | 1 | 102 | — | 2 | 2026-12-31 |
| **Total** | **2,720** | | | **831** | | | |

**The commission is asymmetric.** Hotels pay 8%; tours and attractions pay 12%. Basket size
inverts that:

| Booking | Typical value | Rate | You earn |
|---|---:|---:|---:|
| 4-night Japan hotel | ~$560 | 8% | **~$45** |
| Day tour | ~$60 | 12% | ~$7 |
| Attraction ticket | ~$25 | 12% | ~$3 |

A UK traveller's Japan trip is longer and more expensive than the average inbound Asia trip, so the
hotel half of a Japan page is worth roughly double a Thailand one on the same click count. That is
the revenue case for the reorder — not volume.

---

## 3A. eVisas for UK readers — the second revenue model

**The owner's question: can eVisas be used for UK readers, or is that a wrong turn?**

**Answer: it is the right direction, but it is a different product line, not a campaign swap.**

### Why the five existing campaigns cannot be reassigned

Each campaign is bound to a destination that a British passport already enters freely:

| Campaign | British passport | Usable for UK readers? |
|---|---|---|
| `uae` | visa-free | No |
| `morocco` | visa-free 90 days | No |
| `thailand` | visa-free 60 days | No |
| `uk` | own country | No — this is the *inbound* line |
| `pakistan` | **visa required** (eVisas is restricted to the 14 cleared codes) | Unproven |

Once the code restriction is applied, **zero of the five campaigns is a proven fit for a UK
reader.** So the answer is not "point the UK pages at the Thailand campaign."

### What a UK-reader eVisas line actually looks like

The eVisas catalogue is not five destinations. `src/data/evisaProgram.ts:276–294` records **16
destinations listed for a Bangladeshi passport** — UAE, Sri Lanka, Morocco, Kenya, Cambodia,
Botswana, Ethiopia, Madagascar, Nigeria, Pakistan, Seychelles, Tajikistan, Bahrain, Japan, Turkey,
Taiwan. A British passport needs a visa for several of those too.

Cross that against Klook inventory, because a page needs both halves to earn:

| Market | eVisas-type visa needed by a British passport? | Klook offers | Klook hotels | Two-sided? |
|---|---|---:|---:|---|
| **Egypt** | **Yes** — eVisa or $30 visa on arrival | **47** | 0 | **Yes — partial** |
| **Kenya** | **Yes** — eTA, $32.50, 90 days | **11** | 0 | **Yes — partial** |
| **Cambodia** | **Yes** — eVisa / VOA | **14** | 0 | **Yes — partial** |
| **India** | **Yes** — eVisa | **56** | 0 | **Yes — partial** |
| **Tanzania (Zanzibar)** | **Yes** — eVisa | **4** | 0 | Thin |
| Sri Lanka | Yes, but **free** since 25 May 2026 | 1 | 0 | No — free kills the need |
| Türkiye | No — visa-free for tourism | 8 | 0 | No |
| Pakistan | Yes | 0 | 0 | No inventory |
| Japan, China | No (visa-free) | yes | yes | Klook only, no visa half |

**The pattern is unmissable.** The markets where a British passport needs a visa are exactly the
markets where Klook has **tours but no hotels** — Egypt 47/0, India 56/0, Kenya 11/0, Cambodia
14/0. And the markets where Klook has hotels (Japan 168, China 125) need no visa at all.

**So the two revenue models are complementary, not stacked:**

- **Visa-free markets** (Japan, China) → **Klook hotels**, the 8% basket.
- **Visa-required markets** (Egypt, India, Kenya, Cambodia) → **eVisas**, the visa fee, plus a
  day-tour click (12%) from the inventory Klook does have.

Neither market gives you both halves. That is a property of the data, not a limitation of the plan.

### The physical constraint nobody has mentioned

A visa application is tied to **nationality and residence**. A page cannot honestly render one
"apply here" link for a mixed readership, and `pages.dev` visitors include both British and
Bangladeshi readers.

Mapping this out produced the most important operational fact in this section:

> **There is no British-passport catalogue snapshot anywhere in the repo.**
> `EVISAS_BANGLADESH_DESTINATIONS` (lines 276–294) was captured deliberately, with the nationality and
> the date recorded — *"from `/app/destinations` with nationality BD on 15 November 2026"*. No
> equivalent exists for nationality GB.

**Therefore §3A is a plan to research, not a plan to implement.** The first task is a repeat of the
15 November exercise with nationality set to GB, recorded with its date. Until that snapshot exists,
no eVisas-for-UK page can cite eligibility honestly. This is exactly the failure mode this repo has
already been burned by once: `EVISAS_BANGLADESH_DESTINATIONS` includes Japan and Bahrain, yet both
carry a "Residency" flag, and Morocco's eligibility had to be re-checked by hand.

### Verdict

| Question | Answer |
|---|---|
| Is a UK-reader eVisas line a wrong turn? | **No — it is the correct use of an asset you already own.** |
| Can it use the five existing campaigns? | **No.** None is a proven fit after the code restriction. |
| What must happen first? | A nationality = GB catalogue snapshot, dated, like the BD one. |
| What is the best first market? | **Egypt** — largest inventory match (47 offers), the clearest visa requirement (GOV.UK: e-visa, or $30 cash on arrival), and a strong UK leisure market. |
| What is the honest risk? | eVisas may not be *better* than the official portal or the $30 kiosk. The page must say so. |

---

## 4. Priority tiers — the v2 order

Ranked by **expected revenue per unit of build**, on a UK-passport audience, using inventory that
outlives December.

### U0 — the unblocker (must complete first)

| # | Unit | Why it is first | Cost |
|---|---|---|---|
| **U0** | **English-only article mechanism** | Nothing in Tier 1 can be published until a post may exist in EN without a BN twin. Six gates currently forbid it. | One unit |

### TIER 1 — existing surfaces, real inventory

| # | Destination | Why | Build |
|---|---|---|---|
| **U1** | **Japan — Tokyo / Osaka / Kyoto** | 914 offers, 168 hotels, **101 city-keyed**, deals to **2028-03-31**, no visa for a UK passport. Only market where attractions *and* hotels both exist at depth. | High |
| **U2** | **China — Shanghai / Beijing** | 336 offers, 125 hotels, 36 city-keyed, visa waiver to **31 Dec 2028**. Second-deepest, and its deals refresh in January. | Medium |

### TIER 2 — cross-surface wiring, no new market

| # | Unit | Why | Build |
|---|---|---|---|
| **U3** | **UK Muslim → Asia bridge** | The only place all three existing assets overlap: a UK audience you already rank for, a halal/prayer angle, and Klook's Asia inventory. Japan halal guides, prayer rooms, family hotels. | Medium |
| **U4** | **Fix the 7 UK Umrah eVisas placements** | They are written for British readers but render a UK-visa CTA — help entering Britain, sold to people who live there. `london-guide` is **not** affected and must be left alone (§0.1). | Trivial |
| **U5** | **Capture the nationality = GB eVisas catalogue** | There is a dated snapshot for BD (lines 276–294) and none for GB, so no UK-reader visa page can cite eligibility. Research, not code (§3A). | Low |

#### U4 in detail — the one item flagged for the next action plan

**What is wrong.** `src/data/evisaProgram.ts:339–345` maps seven articles to `campaign: "uk"`. Each
article's title identifies a British reader:

| # | Slug | Rendered title |
|---|---|---|
| 1 | `umrah-hajj-guide-united-kingdom-2026` | Umrah and Hajj from the UK (2026): Visas, Nusuk & ATOL |
| 2 | `uk-umrah-packages-atol-operator-checks` | UK Umrah Packages (2026): ATOL Checks and Operator Vetting |
| 3 | `uk-to-saudi-flights-umrah-direct-or-connecting` | UK to Saudi Flights for Umrah (2026): Direct Routes and Dated Fares |
| 4 | `uk-passport-umrah-visa-eta-evisa-waiver-step-by-step` | Umrah Visa for UK Passports (2026): ETA vs e-Visa vs Waiver |
| 5 | `hajj-2027-uk-dates-nusuk-registration-cost` | Hajj 2027 From the UK: Dates, Registration and Costs |
| 6 | `ramadan-umrah-2027-uk-dates-fares-last-ten-nights` | Ramadan Umrah 2027 From the UK: Dates and Dated Fares |
| 7 | `madinah-first-uk-umrah-routings-open-jaw-stopover` | Madinah First or Jeddah First? UK Umrah Routings Compared |

Every one of them is an **outbound** page — a British Muslim travelling to Saudi — and every one
renders *"For your UK visa, check eVisas' UK visa assistance"* with a `sid=uk` link
(`https://evisas.com/?ref=uraltravel&sid=uk`). The product is permission to enter Britain. The
reader does not need it.

**Complication that makes the fix non-trivial.** All seven have `/bn/` twins. A Bengali reader on
`/bn/blog/uk-umrah-packages-atol-operator-checks` (title: *"যুক্তরাজ্যের ওমরাহ প্যাকেজ"*) may well be
a Bangladeshi planning a UK trip — for whom `sid=uk` is the correct, converting link. So the same
placement serves two audiences with opposite needs, and a blanket removal would throw away a
working placement on the Bengali half.

**The fix, stated exactly:**

1. **Remove** the `uk` campaign from the seven entries in `EVISAS_BLOG_PLACEMENTS` — English surface
   only. `EvisaBlogContextLink` is driven by that map, so this is a one-file change.
2. **Do not** use `campaign: "pakistan"`. It is out of scope twice over: eVisas is restricted to the
   14 cleared codes, and these are Umrah-to-Saudi pages. Re-pointing would be a new activation, not
   a fix.
3. **Do not touch** `EVISAS_DESTINATION_CAMPAIGNS["london-guide"]`. That entry points at a
   Bangladesh-audience page — *"London Destination Guide from Bangladesh"*, with a `/bn/` twin
   titled *"বাংলাদেশ থেকে লন্ডন ভ্রমণ গাইড"*. `sid=uk` is correct there.
4. **Verify** in `dist/`: `sid=uk` count drops from 8 to 1 (only `london-guide`), and **no**
   `/blog/` page contains `data-evisa-context="uk"`.
5. **Remove it on the Bengali twins too — decided, not deferred.** `EVISAS_BLOG_PLACEMENTS` has no
   locale dimension, so step 1 also removes the CTA from `/bn/blog/x`. That is the *correct*
   outcome, not a side effect, because the Bengali twins are translations of the same UK-resident
   article: `"যুক্তরাজ্য থেকে ওমরাহ"` means *"Umrah **from** the UK"*, and one twin is
   `"যুক্তরাজ্যের ওমরাহ প্যাকেজ"` — UK Umrah packages, with ATOL operator vetting. ATOL is a UK
   regulator's scheme. **The reader of both locales is a British resident**, who needs no UK visa.
   A British Bengali reader gains nothing from this link either.
   No language-aware map is needed. Do not build one.

**Q8 — decided 2 December 2026 (delegated by the owner): remove on both locales.**
The twins are not a separate audience; they are the same article in Bengali, addressed to the same
British resident. Keeping a UK-visa CTA there preserves the exact bug for a smaller readership.
If a genuine Bangladesh→UK page is ever wanted, it gets its own placement on its own page — it does
not reuse these seven.

### TIER 3 — deferred, with the reason written down

| Destination | Why it waits |
|---|---|
| Thailand | Inventory is real but **0 hotels have a city**, so no city hotel page. Revisit only alongside a BD-audience post, which is a different plan. |
| Taiwan, Hong Kong & Macau | 111 and 100 hotels, but no gap in UK reader demand that Japan and China do not already cover. |
| Malaysia, Singapore, UAE | Inventory too thin, or audience pull absent. |
| Europe, UK domestic | **Zero Klook hotels.** Attraction-only. Do not build a hotel page. |
| Americas, Oceania, India, Korea, Vietnam, Bali | Hold until Tier 1 produces four weeks of click data. |

**What changed from v1, explicitly:** Japan moves from E7 (last) to U1 (first). China moves from
E6 to U2. Thailand moves from E1 (first) to Tier 3. The reorder is caused by the audience change,
not by preference — see §2 Finding A.

---

## 5. U0 — the English-only article mechanism

**This is the only unit in the plan that touches the build system.** It must ship before any Tier
1 article.

### The problem

`src/data/bengaliContent.ts` currently carries overrides for all 70 posts, and
`src/utils/localeRoutes.ts` gates Bengali at **route-group** level, not per slug:

```ts
export const DEFERRED_BN_GROUPS: readonly string[] = ["/uk"];
```

There is no per-article opt-out anywhere in the codebase. Adding one English-only post today turns
`npm run verify:build` red in at least these six places:

| File:line | Assertion |
|---|---|
| `scripts/verify-build.ts:5088` | `bengaliBlogHtmlFiles.length === BLOG_DATA.length` |
| `scripts/verify-build.ts:5487–5489` | every slug has a `/bn/blog/<slug>` link in the Bengali hub |
| `scripts/verify-build.ts:3618` | every post renders both `/blog/x` and `/bn/blog/x` anchors |
| `scripts/verify-build.ts:4595` | both `blog/<slug>.html` and `bn/blog/<slug>.html` exist |
| `scripts/verify-build.ts:874`, `:999` | `BLOG_DATA.length * 2` bilingual cover alt texts |
| `scripts/verify-build.ts:5449–5468` | Bengali visible-newest-first list equals the English one |

`npm run verify:build` is the oracle. That list is where to start, not where to stop.

### The design

Add one exported allowlist beside the existing route-level gate:

```ts
// src/utils/localeRoutes.ts
/** Blog slugs published in English only. Their readers are not Bengali speakers. */
export const ENGLISH_ONLY_BLOG_SLUGS: readonly string[] = [];
```

Then, in each gate above: a post in the allowlist is exempt from the Bengali assertion, and is not
counted in the expected Bengali totals. The rules:

1. A slug may only enter the allowlist **at the moment it is published**, never retroactively.
2. A slug in the allowlist **must not** have an entry in `BENGALI_BLOG_OVERRIDES` — the verifier
   should assert this, so the two lists can never disagree.
3. The allowlist is append-only. Removing a slug would unpublish a live `/bn/` URL and create a
   soft 404.
4. English-only posts keep everything else: RSS, the `/blog` hub, categories, related links,
   sitemap, Article schema. Only the `/bn/` twin is absent.

### Gates

- `npm run lint` → 0
- `npm run build` → 0, and **byte-identical output** for all existing pages (the mechanism must
  change no rendered page). Prove it the way E0 was proved: build before, build after, `diff` the
  two `dist/` trees.
- `npm run verify:build` → 0, all 657+ checks
- One throwaway English-only post on a branch: build green, `/blog/<slug>` present, `/bn/blog/<slug>`
  absent, no `bn` hreflang, no sitemap `xhtml:link` for it. Delete the branch afterwards.

### What U0 explicitly does not do

It does not remove, translate, redirect or edit any existing Bengali page. It adds a gate, nothing
more.

---

## 6. What does not change

Carried forward from v1 unchanged, because the audience pivot does not touch them:

- **SubID plumbing is still the first code unit after U0.** Ten articles still render a bare
  `klook.tpo.li/IYOU76Bn` in the CTA box, and no page anywhere links to a Klook hotel detail page.
  The fix shape is unchanged: route CTA boxes through `buildKlookDeepLink`, SubIDs
  `klook_blog_<slug>_cta` / `_hotel`, add Bangkok to `KLOOK_HOTEL_BLOG_PLACEMENTS`, mark
  `*.tpo.li` as `sponsored`, and assert in `verify:build` that no bare short link survives.
- **No promo code is published** until written clearance is recorded in
  [`KLOOK-PARTNER-ASSETS.md`](KLOOK-PARTNER-ASSETS.md). `KLOOK_PROMO_CODES_CLEARED` stays `false`.
- **No hotlinked Klook images.** `klook.com` returns 403 and the photography is licensed to Klook.
- **No prices.** Curated hotel tabs carry a tag and no rate; a page may not invent one.
- **No Klook tag republished as a URAL verdict.** "Hot selling" is Klook's label, attributed or
  dropped — never rewritten as "best hotel" or "will sell out".
- **Deployment stays separately gated.** Nothing reaches Cloudflare without explicit approval.
- **The 11.11 / BFCM / Winter sheet archive** is unchanged: ~34% of the pack was expired at import.
- **1 January 2027** still requires a re-parse, not a code change.

---

## 7. Risks the pivot creates

| # | Risk | Size | Mitigation |
|---|---|---|---|
| R1 | **Cold start.** No page on this domain ranks for UK leisure queries. Japan and China pages start at zero. | High | Publish through the existing `/blog` hub, not a new silo. Feed every new page from the 8 UK Umrah posts you already rank for. |
| R2 | **No hotel inventory for UK or Europe**, so the highest-value pages cannot be built for the home market. | High | Concentrate on Japan and China, where hotels exist. Do not promise a UK hotel page. |
| R3 | **eVisas earns nothing from a UK passport** (§0.1). A revenue model weighted on eVisas silently empties. | High | Re-baseline the revenue case on Klook only. Treat eVisas as a Bangladeshi-audience asset kept alive by the existing corpus. |
| R4 | **Two audiences, one site.** 41 Bangladesh-branded slugs, 30 Hajj/Umrah posts, and now Japan city guides. Diluted topical authority. | Medium | Keep them in separate categories and separate `/blog` sections. Never mix a Japan page into the Umrah internal-link cluster. |
| R5 | **The Bengali corpus decays while nobody writes it.** 70 posts, no new entries, dates drift. | Medium | It is frozen, not abandoned. Its links keep working; no maintenance expected beyond the existing date refresh. |
| R6 | **Japan content is expensive.** 168 hotels and 29 attractions is the largest single editorial job in the pack. | Medium | Ship Tokyo first as one vertical slice, then Osaka, then Kyoto. Do not attempt 914 offers at once. |
| R7 | **The Chinese waiver is policy, not law.** An executive waiver can change with little notice. | Medium | State the date it was confirmed (2 Dec 2026) and the expiry (31 Dec 2028) on every page. Never write "visa free" without the end date. |

---

## 8. What the owner must approve

1. **The tier order in §4** — Japan first, China second, UK/Europe explicitly deferred for
   lack of hotel inventory.
2. **U0** — the English-only mechanism. It is the only gate that stands between this plan and its
   first article.
3. **The scope boundary** — 70 existing posts and their Bengali stay untouched, permanently.
4. **The eVisas direction in §3A** — a UK-reader visa line is the right use of an existing asset,
   but it cannot reuse the five campaigns and it cannot be built before a GB catalogue snapshot
   exists. Approve the research step (U5) or park the direction.
5. *(decided)* **Q8 — the Bengali side of U4** was resolved on the owner's behalf on 2 December
   2026: remove on **both** locales, because both locales address a British resident. No open
   decision remains here.
6. **Deployment** — per change, as before.

### Reminders that stay live

- **Start state is one-third expired.** ~34% of pack rows were dead at import. Do not read a
  January re-check as a rescue.
- **Blank end-date ≠ evergreen.** Dropped and counted, never filled in with a guess.
- **Date checks are two-condition.** A green build is not proof the deployed page is right; check
  `dist/` *and* the running browser once a window closes.
- **China's waiver end date is content, not decoration.** Every China page states it.
- **Promo codes persist in Git history.** Clearing them publicly needs the written permission
  recorded first.
