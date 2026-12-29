# eSIM partnership plan — UK first, UAE second, Saudi third

**Lifecycle: ACTIVE.** Written 29 December 2026. Supersedes the Saudi-first draft of the same day.

**The partner:** intlroam (direct affiliate, applied 29 December 2026). 15% of each referred
sale, 18% for the rest of any month once referred sales pass $1,000; 30-day link; the reader
code `TBZHRJQB` gives 5% off and never expires; commission accrues on everything the reader
buys for 24 months, top-ups included; payout from $20 on the 5th, PayPal or USDT.

**The rule that outranks everything below:** URAL's commission rate and the $1,000 tier never
appear in reader copy. The 5% code does, because it is a benefit the reader can use. The
disclosure that ships with it is `ESIM_PARTNER_DISCLOSURE` in
`src/components/AffiliatePartners.tsx` — it states who sells the product and that the code
reduces the reader's bill, without naming our rate.

---

## 1. Why UK first (it is a payment decision, not a patriotic one)

intlroam's unanswered question is "do you accept a Bangladeshi-issued card?". A UK reader pays
in GBP with 3-D Secure that works everywhere, so the partner, the page and the code can be
proven on the audience where payment cannot fail — before the Saudi cluster (the biggest on the
site) is risked on that answer.

| Segment | What the repository already holds | Payment risk | Competition | Role |
|---|---|---|---|---|
| **UK (1)** | `/uk` and `/uk/umrah` hubs, `UkEsimComparator`, `UkAtolChecker`, `UkEvisaPanel`, 12 staged UK posts | None | High on generic "best eSIM UK"; near-empty on UK Muslim/Umrah travel | Proving ground |
| **UAE (2)** | `abu-dhabi-vs-dubai`, `/visa/dubai-visa`, Dubai destination/flights/hotels/costs, Umrah+Dubai combo | Low | Moderate | Second, and the UK↔BD bridge |
| **BD–Saudi (3)** | 22 Umrah posts, Journey Help on 27 pages, `/visa/saudi-arabia-visa`, Bengali content | **Unknown** | Low (URAL's moat) | Volume wave, gated on the card answer |
| **SEA (4)** | Visa pages plus one or two posts per country | Low | Moderate | Only if 1–3 clear the bar |

`SEO-KEYWORD-MAP.md` has no eSIM cluster at all: eSIM has been a widget bolted onto pages
written for other questions. That is why it earns little, not the rate difference.

## 2. The mechanism

> Own the constraint that actually stops a Bangladeshi or British Muslim traveller from buying
> an eSIM, then hand off once, with a code the reader can use.

UK constraints (unique to this audience, and nobody serves them together): keep the UK number
alive for bank 2FA while data comes from a Saudi eSIM; post-Brexit roaming inclusions versus
Saudi/UAE plans; install in the UK, activate on landing; and the reverse Dhaka trip.

Bangladesh constraints: does the handset even support eSIM; will a BD card work; keeping the BD
number for OTP and bKash; when to install.

## 3. Phases and state

| Phase | Scope | State |
|---|---|---|
| **0 — codes** | Ask for per-surface codes (`URALUK`, `URALUAE`, `URALSA`) so the partner's own dashboard becomes the attribution system | **Open — needs the partner's reply** |
| **1 — comparator** | intlroam card in `UkEsimComparator` (code, keep-your-number, per-card tracking via `esim-comparator-intlroam`), `INTLROAM_OFFER`, `intlroamPlacementUrl`, `ESIM_PARTNER_DISCLOSURE`, registry entry with Airalo fallback, host registered as monetised | **Shipped 29 Dec 2026** |
| **1a — UK routing** | one eSIM entry point on `/uk` (`UkEsimEntryPoint`, same-origin handoff to `/tools/esim-comparison`), and Journey Help's connectivity row follows the reader's market: UK posts get the intlroam row with the code, pages already showing the Airalo widget keep Airalo | **Shipped 29 Dec 2026** |
| **1b — UK decision page** | "eSIM for Umrah from the UK — Saudi data without losing your UK number", English-first, six-gate standard | **Blocked: needs primary sources** (see §5) |
| **2 — UAE** | intlroam on `/visa/dubai-visa`, `abu-dhabi-vs-dubai`, Dubai destination/flights/hotels/costs; then a "Dubai stopover on the UK→Dhaka flight" page | Not started |
| **3 — BD–Saudi** | Journey Help eSIM rows (27 pages at once) plus the Bengali eSIM guide | **Gated on the partner's BD-card answer** |
| **4 — SEA** | Thailand → Malaysia → Singapore | Not started |

## 4. Thresholds — decide forward, not by mood

| Check | Green | Red → do this |
|---|---|---|
| UK Phase 1, 30 days (first review **2027-01-31**) | ≥40 outbound eSIM clicks from UK surfaces; ≥1 code redemption in the partner's dashboard | Fix the page; do not add UAE |
| Attribution | Codes are separable per surface | If not, stop before Phase 3 and get sub-IDs |
| UK→UAE bridge, 30 days | Any stopover-page clicks | Drop the bridge; UAE stays a destination play |
| BD card answer | Accepted ⇒ Saudi wave | Rejected ⇒ Saudi stays Airalo; intlroam serves UK/UAE/diaspora only |

**Maths to keep expectations honest:** 15% of an £8–25 plan is £1.20–3.75 a sale. A good first
quarter on UK + UAE is 30–60 sales (roughly £50–£180). The 24-month repeat clause and code
sharing are upside, never the plan.

## 5. What Phase 1b needs before a word is written

The UK decision page is an article, so it needs primary sources URAL can cite — not partner
marketing. Collect, with dates:

1. Each major UK carrier's current inclusive-roaming position for Saudi Arabia, the UAE,
   Thailand, Malaysia and Singapore (EE, Vodafone, Three, O2, and at least one MVNO).
2. Ofcom guidance on unlocked handsets and SIM locking (already linked by the comparator).
3. The partner's own terms: what the 5% code applies to, whether the plan is data-only, and
   what happens to an unused eSIM.
4. A bank-2FA explanation from the reader's side: whether a data-only eSIM leaves the UK number
   reachable for SMS, and why that differs from removing the SIM.

Do not publish until each claim has a dated official URL. The C2 review
([`../growth/C2-ESIM-INSURANCE-REVIEW-2026-10-16.md`](../growth/C2-ESIM-INSURANCE-REVIEW-2026-10-16.md))
records the overclaims this topic has already produced once: "best", "instant 5G", universal
free OTP, queue times and "three times cheaper" are banned.

## 6. Operating rules

- **One eSIM action per page/block.** The decision is which partner owns a surface, never adding
  a fourth link to the same block.
- **Airlines of record**: Airalo stays the global fallback and keeps the widgets that already
  convert; Yesim keeps its promotion (register review 2027-02-14). intlroam takes the
  destination-specific UK/UAE slots, then Saudi once the card answer is known.
- **Never publish**: our rate, the $1,000 tier, or "best eSIM".
- **Where the rule is enforced**: `test:affiliate-offer-windows` proves the handoff is
  monetised, tagged and resolvable, that the code lives in exactly one constant, and that the
  comparator carries the disclosure and no rate; `test:journey-help` proves the eSIM row follows
  the market, that no page offers two eSIM providers, and that the UK row names the code;
  `test:uk-hub` proves `/uk` has exactly one eSIM entry point and no partner URL.
- **Payout ops**: PayPal receiving in Bangladesh is unreliable; plan on USDT on the 5th and keep
  a monthly record of referred sales, pending vs available, and FX — it is taxable income.
- **Registry discipline**: intlroam is an evergreen registry entry (`INTLROAM_OFFER`,
  `AFFILIATE_LINKS.intlroam`). It has no expiry, so it needs no row in
  [`PARTNER-OFFER-WINDOWS.md`](PARTNER-OFFER-WINDOWS.md) — but the moment the partner gives a
  window or a rate deadline, it gets a row and a review date there before anything ships.
