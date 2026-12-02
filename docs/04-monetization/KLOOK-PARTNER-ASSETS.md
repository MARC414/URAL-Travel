# Klook partner assets — provenance and usage register

**Lifecycle: CURRENT RECORD. Created 2 December 2026.**
**Owner-supplied files. Read this before using, quoting or republishing anything from them.**

The binaries live in `data/partners/klook/`, which is **gitignored and never served**. They are
raw partner exports: kept locally for provenance and re-derivation, deliberately absent from git
history and from `dist/`. Only the values verified against them are committed, as typed modules
under `src/data/klook/`.

The strategy built on these files is in
[`STAGE-2-EXPANSION-PLAN.md`](STAGE-2-EXPANSION-PLAN.md). How any tool or person works on it is in
[`EXPANSION-OPERATING-MANUAL.md`](EXPANSION-OPERATING-MANUAL.md). The writing brief handed to
Claude is [`CLAUDE-CONTENT-BRIEF.md`](CLAUDE-CONTENT-BRIEF.md).

The earlier `KLOOK-PARTNER-ASSETS-PLAN.md` is **superseded** and kept only as a record.

---

## Files received

> **Incident, 2 December 2026 — still open on the live site.**
>
> These three workbooks were committed to `public/KLOOK/`, which is Vite's static root. They were
> **publicly downloadable** at `https://uraltravel.co.uk/KLOOK/<filename>`. That included the KKday
> catalogue with the hidden Q4 2025 / Q4 2024 sales-performance sheets.
>
> **Fixed in the repository (commit `c3b4d6f`, 2 December 2026):** deleted from the tree, now stored
> only in the gitignored `data/partners/klook/`, and a `.gitignore` tripwire blocks
> `/public/**/*.xlsx|*.xls|*.csv|*.zip` from ever being committed to the static root again. No page,
> route or component referenced them, so no rendered output changed.
>
> **Not yet fixed on the live site.** As at 2 December 2026, after `c3b4d6f` was pushed, all three
> still answer **HTTP 200** — the KKday file returning its exact 2,038,172 bytes, with
> `cf-cache-status: REVALIDATED`, so Cloudflare is revalidating against an origin that still has it.
> The live bundle hash also does not match the current `dist/`. The only conclusion the evidence
> supports: **production is running a deployment built before `c3b4d6f`, and that removal has never
> been promoted.** Deleting a file from the default branch does not unpublish it.
>
> Two further exposures remain even once production catches up:
>
> 1. **Git history.** The blobs were added in `bfeb1b2` ("Add files via upload") and are still
>    reachable from `origin/main`, so anyone with repository access can recover them. Only a history
>    rewrite (`git filter-repo`) plus a force-push, and GitHub support to expire the old objects,
>    removes them. Offered, not approved — it rewrites public history and invalidates every clone.
> 2. **Old deployment URLs.** Cloudflare Pages keeps per-deployment URLs, so an earlier build's URL
>    may still serve these files after production is corrected. Old preview/deployment URLs should
>    be deleted in the dashboard.
>
> Closing this needs a Cloudflare action, not a commit: check that the `c3b4d6f` deployment actually
> built and succeeded, and if it is stuck, retry it.
>
> **What this means going forward:** a partner file is never a website asset. It is an input. It
> lives in `data/partners/` (gitignored), and only verified, typed values derived from it are
> committed, under `src/data/klook/`. And "removed from git" must never be written as "taken down" —
> those are two different systems, and this incident is the proof.

| File | Received | Issuer | Public-safe | Contents |
|---|---|---|---|---|
| `[Ext] Klook Year-End Sales Deals 2026.xlsx` | 2 Dec 2026 | Klook affiliate marketing | **Yes**, subject to the code question below | 12 sheets: promo codes, campaign creatives, flash deals, attractions, tours, hotels, transport, transfers, convenience |
| `Klook_Hotel_Picks_Nov 3 .xlsx` | 2 Dec 2026 | Klook affiliate marketing | **Yes** — addressed to "Hello Affiliate Partners!" | 774 rows → **756 distinct hotels**: 8 curated destination tabs (100 each except United States 20) plus one `Hotel Deals` tab (54). **Superseded** by the Dec 2026 file below |
| `[Ext] Klook Hotel Picks for Affiliates (Dec 2026).xlsx` | 2 Dec 2026 | Klook affiliate marketing, via Travelpayouts | **Yes** — addressed to "Hello Affiliate Partners!" | **8** curated destination tabs (720 rows, 720 distinct ids: Thailand, Malaysia, Japan, Mainland China, Hong Kong, Taiwan, Philippines 100 each; United States 20) **plus three hotel-deal tabs** (Japan 64, Taiwan 18, China 36). 838 rows in total, **831 distinct hotels** after de-duplication across all sources |
| `[EXT] 2026 New Year Product List.xlsx` | 2 Dec 2026 | **KKday**, not Klook | **NO** | ~1,000 products across 10 country tabs, plus two hidden sales-performance sheets |

### Delivery channel — confirmed 2 December 2026

All three Klook files arrived through the **Travelpayouts "News and hot deals"** partner channel,
not as unsolicited attachments. Two of the covering emails are on record:

| Date | Subject | What it establishes |
|---|---|---|
| 23 Nov 2026 | *Klook: Japan hotel deals with up to 50% off* | Travelpayouts explicitly instructs partners to promote the sheet: **"the links in the document are not affiliate links. To earn commission, convert them into affiliate links via Tools > Links in your account."** Matches the Japan Hotel Deals sheet (64 hotels, "Stay Min. 3 Nights, Get Up to 50% Off"). |
| 30 Nov 2026 | *Klook Black Friday & Cyber Monday deals: up to 60% off* | Travelpayouts frames the pack as promotion material: **"Give your audience even more reasons to book"**, **"start promoting them now"**. Campaign window 26–30 Nov 2026 — **expired**. |

**Two consequences that are now settled:**

1. The **deal sheets and hotel picks are issued for affiliate promotion.** That question is closed.
2. The **links inside them are not tracked.** They are bare `klook.com` URLs. Pasting one earns
   nothing. Every handoff must be rebuilt through `buildKlookDeepLink(targetUrl, subId, "klook")`
   in `src/components/KlookHotelOffers.tsx`, which is already wired to the Travelpayouts `sub_id`
   convention. This is a requirement, not an optimisation.

**What the emails do not settle:** neither covering email mentions promo codes. They speak about
"deal sheets" and "links". The code-permission question below therefore remains open — but it is
now a narrow follow-up ("the same sheet also contains a codes tab — same permission?"), not a
foundational doubt.

### Confidentiality — read this before touching the third file

`[EXT] 2026 New Year Product List.xlsx` carries two **hidden** worksheets, `Q4 2025` and
`Q4 2024`, holding per-product **GMV, profit, net order count, average order price and margin**
for another affiliate's account. It is a third party's commercial performance data.

Rules:

- It must never be committed, published, quoted in an article, shown in a screenshot, or
  attached to a support message.
- It may inform **internal prioritisation only** — which product verticals to lead with.
- It must not be attributed to URAL, and no figure from it may appear as a URAL result.
- It is KKday inventory; it is not a Klook source and must never be presented as one.

If the file is ever needed outside this machine, move it to the owner's local workspace beside
`image-masters-backup`, not into the repository.

---

## Open question that blocks code publication

The **14** promo codes in `🤑 Year-End Promo Codes` were issued inside a pack that Travelpayouts
distributes to partners for promotion — so the surrounding material is cleared. But neither
covering email mentions codes, and there is **no terms or usage-rights sheet anywhere in the
workbook**. The codes themselves are therefore not confirmed in writing.

Republishing a code that was intended for Klook's own channels is a compliance problem that
could cost the account. **Confirm with the Klook/Travelpayouts programme contact before any code
appears on the site or in social.** Record the answer here.

Note the asymmetry: **the commission is earned on the tracked click, not on the code.** If the
answer is "no", the plan loses the 5% sweetener and keeps the revenue.

- [ ] Confirmed cleared for affiliate republication — date: ____, by: ____
- [ ] Confirmed NOT cleared — do not publish; link to `https://www.klook.com/deals` instead

---

## Creative assets

`🎨 Campaign Creatives` links to an official Klook Drive folder:
`https://drive.google.com/drive/folders/1JRf6B56vliXd7AAnuIrZje3BFIgOfqWr`

Contents are Illustrator source, not web images:

- `2026 YES Prebuzz PR Comms_1620 x 1080px.ai`
- `2026 YES-Prebuzz Wishlist KV.ai`
- `YES 2026_Sale eDMs.ai`
- `YES2026_Brandformance_Static Ads.ai`

Use: **social and paid promotion only**, after export to PNG/WebP, unmodified, with Klook
attributed. Not for on-site hero art — site banners are URAL's own design with the code as text,
so they survive past the promo window.

**Not permitted:** hotlinking Klook CDN images. `klook.com` returns HTTP 403 to automated
requests, so product metadata and `og:image` cannot be read reliably, and Klook's product
photography is licensed to Klook for its own listings.

---

## Expiry state as at 2 December 2026

| Item | Window | Status |
|---|---|---|
| **Japan Hotel Deals** — 64 hotels, "Stay Min. 3 Nights, Get Up to 50% Off" | 2026-12-01 → **2027-03-31** | **119 days left** |
| `TNA2026JPKRWINTER15OFF` (15 % off, Japan + South Korea) | 2026-10-12 → **2027-02-28** | 88 days left |
| `KLOOK_PROMO` commission boost (12 % tours / 8 % hotels) | → 2026-12-31 | 29 days left |
| 13 of 14 promo codes | 2026-11-09 → 2026-12-31 | 29 days left |
| Ongoing attraction / tour / hotel rows | mostly → 2026-12-31 | 29 days left |
| Taiwan Hotel Deals — 18 hotels | "Now" → 2026-12-30 | 28 days left |
| China Hotel Deals — 36 hotels | "Now" → 2026-12-31 | 29 days left |
| `🛒 11.11 Deals` sheet | 2026-11-08 → 2026-11-11 | **expired** — 704 rows, 0 live |
| `🖤 BFCM` sheet | 2026-11-26 → 2026-11-30 | **expired** — 42 of 624 rows still live |
| `🎿 Winter & Ski` sheet | mostly → 2026-11-11 | **mostly expired** — 165 of 360 rows still live |

**1,604 of the 4,721 identified product rows (34%) were already past their window on 2 December
2026.** Anything built from this pack reads its window from data and renders nothing once expired —
see `isPromoActive` / `sanitizeExpiredPromoText` in `src/components/AffiliatePartners.tsx`.

**The single most durable asset in the whole collection is the Japan Hotel Deals sheet**: it runs
to 31 March 2027, four months past everything else. It is also the hardest market to sell to a
Bangladeshi passport holder. Hold it for the tier that data has earned, not for launch.

---

## Re-derivation

These files are inputs, not sources of truth. When a new pack arrives:

1. Replace the file in `data/partners/klook/` and update the date in the table above.
2. Re-run the parse step and regenerate the typed modules under `src/data/klook/`.
3. Run `npm run verify:klook` — it fails on an expired window, a non-numeric AID, a non-Klook
   host, a code with no mapped activity, or a duplicate AID with conflicting windows.
4. Do not edit generated modules by hand; the next run overwrites them.
