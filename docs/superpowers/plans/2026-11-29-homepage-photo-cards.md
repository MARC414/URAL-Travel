# URAL homepage photo cards — implementation plan (revised)

> **For agentic workers:** 29 November 2026 proposal for owner review, revised after all eight candidate photographs were inspected. After implementation is authorised, use `executing-plans` on the existing feature branch `feat/home-editorial-cards`. Checkboxes are future work. Plan approval, photo acceptance and preview approval are three separate gates, and none of them is production deployment approval.

**Goal:** Replace one button-only panel with four compact photographic links that help a traveller decide what to check before booking, in English and Bengali, without making the page longer, slower, or less easy to operate on a phone.

**Architecture:** One `EditorialCard` (one native anchor, one fixed-ratio photo, one eyebrow, one title, one description, one action line) and one lazy `HomeEditorialCardsSection` holding both locales’ records. The same section module and the same four files are rendered by React and written into the two saved homepages by `scripts/prerender.ts`.

**Tech stack:** existing React 19, TypeScript, Vite, Tailwind, `ResponsiveImage`, `lucide-react`, `tsx`, `happy-dom`, static prerender. No new dependency, no new font, no image host.

**Companions:** [asset review and photo decision](../specs/2026-11-29-homepage-photo-brief.md) · [PRODUCT.md](../../../PRODUCT.md) · [DESIGN.md](../../../DESIGN.md) · [travel-tool contracts](../../01-technical-seo-aeo/TRAVEL-TOOLS.md)

---

## 1. Where this starts from

The branch is `e353bf4`, one commit past the plan-only merge on `main` (`6f1c7e3`). It already contains the two components, the bilingual records, a lazy `React.Suspense` slot in `App.tsx` where the old panel was, and two standalone tests. The React preview works. It is not releasable, for four measured reasons:

1. **The saved homepages have no cards.** `dist/index.html` and `dist/bn/index.html` each contain zero `data-home-editorial-cards` sections. Crawlers and no-JavaScript readers get nothing; `createRoot` replaces the saved tree, so nothing survives to hydrate.
2. **The section is three to four times too tall on small screens.** Measured in Chrome at 1000 px window width: **1,930–2,025 px at 390**, **2,500–2,523 px at 768**, **684–732 px at 1280** (Bengali / English). Below 1024 px each card stacks a full-width 16:9 photo on top of its text; four of those are a page of scrolling, not a section.
3. **The photos are overspecified.** At 1280 the first photograph renders 223 px wide while its `sizes` says `50vw` — 640 px of a srcset candidate. The declaimed value is 2.9× the real one on the most common desktop, and 9× on a 390 px phone.
4. **The tests cannot fail on the two things that matter.** They render the component in isolation and grep `App.tsx`; neither mounts the app nor reads `dist/`. Neither is registered in `package.json`, so CI never runs them — and the existing CI guard derives its suite count dynamically, so it will not miss them either.

Everything below is ordered so each of those closes with a test that fails first.

### Corrections to my own 28 November draft

- **Aspect:** the draft asked the owner for 4:3 at 1600 × 1200 and then, after the first eight files arrived, assumed one shared 3:2 ratio and a single registry height of `800`. Both are withdrawn. The three accepted files are 4:3, 16:9 and 3:2, so the register holds **900, 675 and 800** and the 4:3 card frame crops each one differently. What survives from that argument is the rule behind it: choose the frame to suit the files, never regenerate a file to suit a frame — and never call a set homogeneous because its pixel sizes match when its contents do not.
- **Which files are accepted:** the earlier draft accepted the five 1536 × 1024 files and quarantined the three generically named ones. Looking at them reverses that. See §4.
- **Height targets:** “≤1000 / ≤800 / ≤550” were guesses. They are replaced in §8 by figures derived from the shipped copy, with the desktop case left as *no worse than the base panel* until the base is measured.
- **Image weight alarm:** withdrawn. The two card photographs already on the branch ship 640 w derivatives of **5–8 KB AVIF** and **13–19 KB WebP**; four thumbnails are therefore tens of kilobytes, lazy and below the fold. The eager-JS budget is untouched and no new breakpoints are needed.
- **`sizes` diagnosis:** “50vw does not match a 40 %-wide photo” was half right. The honest value is **20vw**, because the card is half the container, not the whole viewport.

---

## 2. The page

Four independent choices, in the old panel’s slot, between the quick airport-code reference and hotel search. **Not a sequence.** Optional paid help must never look like a required step after checking the rules.

| # | Reader’s question | Photo | English | Bengali |
|---|---|---|---|---|
| 1 | Which entry rules should I check? | A notebook of hand-drawn ticks and a pen | `/visa` | `/bn/visa` |
| 2 | What help can I pay for if I want it? | Hands drawing a form out of an envelope | `/visa-assistance` | `/bn/visa-assistance` |
| 3 | How do I work out my trip budget? | A calculator on a plain cool desk | `/costs` | `/bn/costs` |
| 4 | Which flights can I compare from my city? | A jet’s nose at the gate, through a window | `/flights` | `/bn/flights` |

**In scope:** one homepage release. Keep the palette, type, section order, URLs and components. Keep the eVisas widget, disclosure, consent gate and affiliate behaviour exactly as they are. Keep hotel search one tap away and keep `#global-hotel-search` working.

**Out of scope:** a counter or any statistic; a new hero, navigation or footer; a price claim; new routes; a photo carousel; PR #168 (hero pill, compact strip, airport suggestions); the `/destinations`, `/blog`, `/visa` and `/hotels` index redesigns. None of the last four is a dependency here — **merge this homepage slice without them.**

### Copy — approved as written

Heading **“Before you book: visa, costs and flights”** / **“বুকিংয়ের আগে: ভিসা, খরচ ও ফ্লাইট”**, eyebrow **“Start here”** / **“এখান থেকে শুরু করুন”**, intro **“Choose the guide or tool you need.”** / **“আপনার দরকারি গাইড বা টুলটি বেছে নিন।”** Four steps would misdescribe optional paid help; “choose” does not.

| Eyebrow EN / BN | English: title · description · action | বাংলা: শিরোনাম · বিবরণ · লিংক |
|---|---|---|
| Visa & entry rules / ভিসা ও প্রবেশ নিয়ম | **Check the visa before you book**<br>Find official sources for your destination and guidance for Bangladeshi passport holders.<br>**Open visa guides** | **টিকিট কেনার আগে ভিসা যাচাই করুন**<br>গন্তব্যে প্রবেশের নিয়ম সরকারি সূত্রে মিলিয়ে নিন। বাংলাদেশি পাসপোর্টের নির্দেশনাও দেখুন।<br>**ভিসা গাইড দেখুন** |
| Application help / আবেদন সহায়তা | **Get help with the application**<br>eVisas is a private, paid service. Its help is optional and its fee is separate from any government fee.<br>**How visa assistance works** | **আবেদনের কাগজপত্রে সহায়তা নিন**<br>চাইলে বেসরকারি সেবা eVisas-এর সাহায্য নিতে পারেন। তাদের সেবার ফি সরকারি ফি থেকে আলাদা।<br>**ভিসা সহায়তা বুঝে নিন** |
| Trip budget / ভ্রমণ বাজেট | **Build your trip budget**<br>Use your own quotes to plan for flights, hotels, food and transport.<br>**See trip costs** | **ভ্রমণের বাজেট সাজান**<br>আপনার পাওয়া দাম দিয়ে ফ্লাইট, হোটেল, খাবার ও যাতায়াতের খরচ আলাদা করে হিসাব করুন।<br>**খরচের গাইড দেখুন** |
| Flights / ফ্লাইট | **Compare flights from your city**<br>Before you pay, check the airline’s baggage allowance and ticket change rules.<br>**Search flights** | **আপনার শহর থেকে ফ্লাইট তুলনা করুন**<br>বুক করার আগে এয়ারলাইনের ব্যাগেজের সীমা আর টিকিট বদলানোর শর্ত জেনে নিন।<br>**ফ্লাইট খুঁজুন** |

**Deliberately absent:** “from Dhaka”, “BDT”, any country list, any visa-fee figure, “approved”, “guaranteed”, “cheapest”. The English `/costs` hub still opens on a BDT budget for journeys from Bangladesh and its worksheet still takes BDT inputs — a card may say *use your own quotes*, and must not imply otherwise. Refining that English hub intro is a separate, optional copy change; the Bengali hub keeps its Bangladesh framing either way.

---

## 3. Design signature

Three marks, all from existing tokens, so the block reads as URAL’s index rather than four generic link tiles. They also do work the photograph cannot.

1. **Gold rule on the eyebrow.** A 3 px gold rule to the left of “Start here”. Gold is a rule here, never gold text — this is the Gold Ink Rule, and `#8A5A00` stays the eyebrow colour.
2. **One emerald line icon per card, in the eyebrow row.** `ListChecks` (rules), `LifeBuoy` (help), `Wallet` (budget), `PlaneTakeoff` (flights) — 14 px, `strokeWidth={1.9}`, matching the icons already used on `/visa-assistance`. This is not decoration: at 88 px the ticks in the visa photograph disappear, so without the icon the card reads “notebook and pen” and nothing more. Icons are `aria-hidden`; the eyebrow text carries the meaning.
3. **A 2 px arrow nudge on hover and focus-visible**, `transition-transform duration-150` plus `motion-reduce:transition-none`. The card itself does not lift, scale or change colour.

And three things it deliberately does not do: no new type step, no new colour, no card shadow on hover. `ural-card` and `ural-section-title` keep owning the surface and the heading.

**Art direction constraint on the photography.** Three of the four accepted scenes are a warm wooden desk in window light, and at four-up they will read as one photograph repeated. The budget reshoot is specified cool and plain (white or pale grey, no window, no plant) so the deck runs warm / warm / cool / cool-blue. Do not fix this with a per-card colour tint or a duotone — that is brand drift and it would make four different photographs look like four filters.

### Component specification

`EditorialCard` — one anchor, layout unchanged above 1024 px:

| Region | ≤639 px | 640–1023 px | ≥1024 px |
|---|---|---|---|
| Direction | row | row | row (as today) |
| Photo box | **88 × 66** (4:3) | **112 × 84** (4:3) | **2/5 of card**, stretched (as today) |
| `sizes` | same string at all widths: `(min-width: 1024px) 20vw, (min-width: 640px) 112px, 88px` | | |
| Card padding | 4 (16 px) | 5 (20 px) | 5 |
| Eyebrow | 12 px semibold `#8A5A00`, no tracking in Bengali | | |
| Title | `<h3>`, serif, 900, 18 px, `leading-snug` | | |
| Description | 14 px, 1.625 line-height, `#475569` | | |
| Action line | `mt-auto`, 44 px min height, emerald, arrow nudges | | |
| Grid | 1 column | 1 column | 2 columns, 20 px gap (as today) |

Non-negotiables: the whole card is one `<a>`; no nested interactive element; `text-wrap` **not** clamped, no line clamps, no `max-height` — Bengali wraps to its own length and the row grows; visible focus ring (`ring-2 ring-brand-navy ring-offset-2` or the existing outline); 44 px minimum action target; no `transition-all`; no `100vw`; no `aspect-[16/9]` full-bleed band below 1024 px.

**Placeholder branch is decorative and silent.** When a record has no accepted image, render the designed navy/slate panel with the mapped lucide icon and **`aria-hidden="true"`**, plus `data-editorial-card-placeholder`. The current `role="img"` with `aria-label={title}` announces the title twice, once as an image and again as the heading. A place­holder carries no information the card text does not already carry.

---

## 4. Images

Accepted: three files, exactly as the [asset sheet §3](../specs/2026-11-29-homepage-photo-brief.md) lists them. One reshoot. Four rejected for reasons of content, not quality.

| Card | Source file | Import as | Native | Registry height |
|---|---|---|---|---|
| 1 Visa | `Card 1.png` | `home_visa_checklist` | 4:3 | **900** |
| 2 Help | `card 2.png` | `home_application_help` | 16:9 | **675** |
| 3 Budget | *reshoot, asset sheet §5* | `home_trip_budget` | 4:3 | **900** |
| 4 Flights | `Flights – Airport aircraft.png` | `home_flights_gate` | 3:2 | **800** |

Rejected, with the reason that decides it — not a preference:

- `Visa & Entry Rules.png` — large English text baked in (“Visa & Entry Rules”, “Valid Passport”, “Visa Requirement”, “Travel Insurance”), still legible at 88 px. Unusable in Bengali, and it repeats the card’s own title.
- `Application help.png` — the **eVisas logo and strapline** baked into the corner, plus two stock models and a passport. A URAL card must not read as an advert for the partner it links to.
- `Trip Budget.png` — euro banknotes and coins, and a second aircraft in the window that competes with card 4. No 4:3 crop contains the calculator without also containing the cash.
- `Cards All.png` — a 2 × 2 contact sheet, not a card image.

Also out of the shipped tree, though unrelated to this release: `02.webp` (a Travelpayouts marketing slide) and `Strategi Makkah Hotel Guide.webp` (an English hotel-zone infographic). Untouched: the three `*_feature_image.png` files belonging to other surfaces.

Import rules, in order:

1. **Masters leave `public/`.** `public/` is served byte-for-byte: 17.5 MB of PNG in `public/assets/images/` is 17.5 MB a browser can download, and Vite copies it into `dist/`. Move the accepted originals and the rejected ones to the external master area described in `AGENTS.md` §6. Only the derivatives ship.
2. **Add the guard before anything else.** `.gitignore` gets:

   ```gitignore
   # Local image masters are never shipped (derivatives only)
   public/assets/images/*.png
   ```

   Safe on measurement: that directory tracks **258 `.avif`, 258 `.webp` and 3 `.svg` files and zero `.png`**. Without this, one `git add -A` commits 17.5 MB of masters to history, where deleting the files later does not reclaim the space.
3. **Rename on import**, lower-case hyphenated, no spaces, no `&`, no en dash: `home_visa_checklist`, `home_application_help`, `home_trip_budget`, `home_flights_gate`. Note that `Card 1.png` and `card 2.png` differ only by case and a space, which is exactly why the rename happens here and not later.
4. **Derivatives:** 640 / 960 / 1200 wide, at each file’s own ratio — 4:3 gives **640 × 480, 960 × 720, 1200 × 900**; 16:9 gives **640 × 360, 960 × 540, 1200 × 675**; 3:2 gives **640 × 427, 960 × 640, 1200 × 800**. Six per photo, 24 total. **No pre-crop to 4:3**: the card frame crops with `object-fit: cover`, and pre-cropping throws away pixels that a wider frame may want later.
5. **Registry:** four entries in `src/utils/imageAssets.ts` — **900, 675, 900, 800**. Three different values is not untidiness; it is the register doing its job. If a value and a file ever disagree, the file is right.
6. **`sizes` on both `<source>` elements** is the §3 string. `ResponsiveImage` takes one `sizes` prop and writes it to both, so this is one value passed once — the test asserts *both* sources carry it, which is what proves nobody hand-wrote a `<picture>`.

Acceptance: 640 w under 30 KB each; 1200 w under 150 KB each; the subject still recognisable at 88 px; no baked-in text, currency symbol, crest, airline mark or personal data. Existing comparables: `about_mid_desk_20261117` 640 w = 5 KB AVIF / 13 KB WebP; `visas_hero_20261117` 640 w = 8 KB AVIF / 19 KB WebP.

---

## 5. Work

Each unit: one concern, one verification, reviewable in under fifteen minutes. Do not start a unit until the one it depends on is green.

### U1 — Close the measure, then the layout

**Files:** `src/components/EditorialCard.tsx`, `src/components/HomeEditorialCardsSection.tsx`, `src/App.tsx`, `scripts/test-editorial-card.tsx`

- [ ] Serve the base (`6f1c7e3`) and the branch on separate ports. Record, per build and per locale, at 390 / 768 / 1280: the old panel’s or card section’s height, the hotel-search heading’s offset from the top of the document, and the first card’s `getBoundingClientRect()`. Attach the numbers. This is the only budget that is not an estimate.
- [ ] `scripts/test-editorial-card.tsx`: add **both `<source>` elements carry `sizes="(min-width: 1024px) 20vw, (min-width: 640px) 112px, 88px"`**, **exactly one `<h3>` inside the anchor**, **the placeholder is `aria-hidden="true"` and contains no `role="img"`/`aria-label` duplicating the title**, **the `→` arrow sits inside a `span` with `aria-hidden="true"`**. Run `npx tsx scripts/test-editorial-card.tsx`; all three fail on the current file. (Red first, as the branch’s own comment claims.)
- [ ] Implement §3: row layout at every width, 88 × 66 / 112 × 84 / 2/5-stretch frames, the §3 `sizes` string, emerald eyebrow icon via a `icon` prop, gold eyebrow rule, arrow nudge with `motion-reduce`, decorative placeholder. Keep one anchor per card and every existing string. Re-run the test.
- [ ] `App.tsx`: replace `fallback={null}` with a reservation that follows the same grid — `aria-hidden`, non-interactive, fixed height per breakpoint — so the hotel panel below it does not move when the chunk lands. Keep the module lazy; it must stay out of the entry chunk (the guard is the 185 KB gzip budget in `verify:build`).
- [ ] Hotel and guides remain reachable: confirm a body-level link to `/hotels` in the hotel section and to `/blog` in the featured-guides section. Today both exist only in the footer (`All travel guides →`) and in the drawer. If either is missing, add one plain localized link inside its own section — no new card, no new section.

### U2 — Make the cards exist before JavaScript

**Files:** `index.html`, `scripts/prerender.ts`, `package.json`, `.github/workflows/ci.yml`

- [ ] `index.html`: add `<!-- HOME_EDITORIAL_CARDS -->` **once**, immediately after the existing `<!-- HOME_EVISAS -->` marker inside the crawlable `<main>` (that `<main>` is replaced on mount, which is exactly why the saved section must exist).
- [ ] `scripts/prerender.ts`: `injectHomeEditorialCards(html, lang)`, modelled on `injectHomeFaq` — throw when the marker is absent, throw when it appears twice, replace with `renderToStaticMarkup(<HomeEditorialCardsSection lang />)`. Call it in the English homepage branch beside `injectHomeFaq`.
- [ ] Bengali needs **no marker**: `buildBengaliBody` returns a template string for `/`. Interpolate `${renderToStaticMarkup(React.createElement(HomeEditorialCardsSection, { lang: "bn" }))}` between the eVisas section and `bnLinkList("মূল ভ্রমণ পরিকল্পনা", …)`. Hand-written BN markup is a defect, not a shortcut.
- [ ] `package.json`: `"test:editorial-card": "tsx scripts/test-editorial-card.tsx"`, `"test:home-editorial-section": "tsx scripts/test-home-editorial-section.tsx"`. In `.github/workflows/ci.yml`, the card suite runs **before** `npm run build`; the homepage suite **after** it as `npm run test:home-editorial-section -- --built`. The guard derives its list from `package.json` and requires every `dist`-reading suite to sit after the build — `test-home-editorial-section.tsx` will reference `dist/`, so it must be placed accordingly, not alphabetically.

### U3 — Make the tests able to fail

**Files:** `scripts/test-home-editorial-section.tsx`, `scripts/verify-build.ts`

- [ ] Mount, do not mirror. Render the **real `App`** for `https://uraltravel.co.uk/` and `/bn/` under `happy-dom` (the pattern in `test-home-positioning.tsx`), await the lazy section, then assert: one section, one `<h2>` with the approved localized text, four `<h3>` in deck order, four anchors with exactly `/visa`, `/visa-assistance`, `/costs`, `/flights` — and `/bn/visa`, `/bn/visa-assistance`, `/bn/costs`, `/bn/flights` — and **zero** `[data-editorial-card-placeholder]`. Replace the `readFileSync(App.tsx)` source-grep entirely; a string in a file is not a rendered card.
- [ ] With `--built`, parse `dist/index.html` and `dist/bn/index.html` and run the same assertions **inside** the extracted `[data-home-editorial-cards]` section, then assert the four saved `href`s and the four `<img>`/`<source>` `srcset`s equal what the mounted render produced. Links elsewhere on the page must not satisfy it. Negative control: delete the section from a copy of `dist/index.html` and confirm the suite exits non-zero.
- [ ] `scripts/verify-build.ts`: add the saved-HTML pair to the existing guard set — EN section has the four English hrefs and none of the `.bn` ones; BN has the four `/bn/` hrefs and zero English card hrefs; neither contains the retired “Everything You Need Before You Book” / “বুকিং করার আগে যা যা জানা প্রয়োজন” headings; no `transition-all`, no `100vw` inside the section. Negative control: swap one BN `href` to the English path and confirm `verify:build` exits non-zero.
- [ ] Record each suite’s wall-clock seconds in the PR. `verify:build` already exceeds two minutes and timed out at 120 s during the first review; mounting the real App twice will add to that. If the new suite pushes CI past tolerance, split the mount and saved assertions into two scripts rather than dropping either.

### U4 — Assets and register

**Files:** `public/assets/images/`, `src/utils/imageAssets.ts`, `docs/image-sources.md`, `src/components/HomeEditorialCardsSection.tsx`

- [ ] `.gitignore` guard (§4.2) first; masters moved out of `public/` second; derivatives generated from masters third. Add the four bases with their own heights — **900, 675, 900, 800** — to `RESPONSIVE_IMAGE_HEIGHTS`.
- [ ] `docs/image-sources.md`: four rows, tool `ChatGPT gpt-image` via `OpenAI Media Service API`, `digitalSourceType = trainedAlgorithmicMedia`, the per-file `urn:c2pa:…` instance ID (three are already read out in the asset sheet §9), “no third-party attribution required”, masters outside the repo. Note in the register that the derivatives carry no C2PA manifest — converting drops the `caBX` chunk — so the master is the evidentiary copy.
- [ ] Replace the four preview assignments in `HomeEditorialCardsSection.tsx`: card 1 `about_mid_desk_20261117` → `home_visa_checklist`, card 2 `visas_hero_20261117` → `home_application_help`, card 3 placeholder → `home_trip_budget`, card 4 placeholder → `home_flights_gate`. Delete no existing derivative: `about_mid_desk_20261117` stays on `/about`, `visas_hero_20261117` stays on `/visa-assistance`.
- [ ] Finalize alt text from the delivered crops using the asset sheet §8, both locales, then re-run the **saved** suite so the alt strings are proven in `dist/`, not just in React.

### U5 — Verify, look, hand over

- [ ] `npm run lint`; `npm run test:editorial-card`; `npm run build`; `npm run test:home-editorial-section -- --built`; `npm run verify:build` — all to completion, exit codes and timings attached. The earlier session timed out at 120 s on `verify:build`; give it 600 s and report the real duration rather than “passed”.
- [ ] Contrast, from the tokens in `DESIGN.md`: eyebrow `#8A5A00` on white 5.93:1; body `#475569` on white ≈ 8:1; action `#0F4A3F` on white ≈ 10:1; title `#0B1426` on white ≈ 17:1. All above 4.5:1 without relying on the photograph.
- [ ] Keyboard: tab into the section yields exactly four stops; Enter activates; the focus ring is visible against both photo and white; Bengali focus order is still 1→4.
- [ ] 200 % zoom and 320 px reflow: no horizontal scroll, no clipped Bengali; the icon, eyebrow and title still occupy one readable column.
- [ ] `prefers-reduced-motion`: no arrow translation and no outline animation.
- [ ] In the final preview, ask each locale: *“Where would you check the rules yourself? Where would you look for paid help?”* Both must land on different cards. This is the acceptance test for the photography (§4 of the asset sheet).
- [ ] Throttled mobile, three cold loads per locale, same profile: LCP and CLS medians for base and final, recorded as lab numbers. **Do not** claim field CWV or a traffic result from this. Watch the CLS item list specifically: if the four thumbnails appear in it, the reservation in U1 is wrong and full-bleed 16:9 images become the fallback — not smaller type.

---

## 6. Release gates

| Gate | Proof |
|---|---|
| Both saved homepages contain the four correct cards | `test:home-editorial-section --built`, plus `verify:build` saved-HTML assertions |
| React and saved HTML agree on copy, routes, images, alt | same suite, mounted-versus-`dist` equality |
| Bengali never falls back to English hrefs | per-locale href whitelist / blacklist |
| Section is not a wall of photographs on a phone | measured height at 390 ≤ 1,400 px, and lower than the base panel at the same viewport |
| Eager JS still within budget | `verify:build` 185 KB gzip assertion |
| Four real photographs, none a placeholder | `[data-editorial-card-placeholder]` count is 0 in both saved files, four distinct `src` |
| Provenance and rights recorded | four rows in `docs/image-sources.md` with the C2PA instance IDs |
| Masters not in the shipped tree | `public/assets/images/` holds no `home_*.png`; `.gitignore` guard in place; `git status --porcelain public/assets` shows no PNG |
| Accessibility | one anchor per card, single accessible name, 44 px target, visible focus, contrast measured |
| No brand drift | type, palette, radii, shadows and section order unchanged; no new token; no hero or nav edit |

---

## 7. What this release does not claim

- **No conversion or traffic effect.** Real, useful, correctly labelled imagery replaces buttons; whether it changes clicks needs instrumentation that does not exist yet.
- **No Core Web Vitals guarantee.** Lab LCP/CLS only; no field data.
- **No English `/costs` fix.** The hub intro and the BDT worksheet inputs stay as they are, stated plainly in §2. If the owner wants the English hub to read currency-neutrally, that is its own copy change with its own review.
- **No vertical-page redesign.** Phase 5 in the 28 November document is deferred, and it is not a merge condition for the homepage — which is the part that draft got wrong, by making `U6.2` depend on all four index pages.
- **No Bengali rewrite.** BN copy in §2 is the branch’s existing Bengali, reviewed for accuracy, not re-authored.
- **No new statistics.** No counter, no “12,000+”, no fabricated number anywhere.

---

## 8. Heights, costs, and the targets this plan will actually be judged on

Measured on the current branch (Chrome, 1000 px window, CSS px, EN / BN):

| Viewport | Section now | Cause | Target after |
|---|---|---|---|
| 1280 | 732 / 684 | 2-up grid, 2/5 photo — **sound design** | ≤ base panel + 10 % |
| 768 | **2,523 / 2,500** | one column, full-width 16:9 photo, 370 px tall | ≤ **900** |
| 390 | **2,025 / 1,930** | one column, 175 px tall photo in a 439 px card | ≤ **1,400** |

Targets for 768 and 390 are arithmetic on the shipped copy — title ≈ 2–3 lines at 18 px, description ≈ 3–5 lines at 14 px, one 44 px action line, 32 px padding, heading block ≈ 150 px — i.e. **≈ 1,150–1,350 px at 390** and **≈ 700–880 px at 768**. They must be overwritten with the measured number in U1, and a miss reported to the owner with a screenshot rather than absorbed by shrinking type, tightening tracking, or clipping Bengali. Bengali descriptions are the longest strings in the deck; measure 390 in Bengali first, English second.

At 1024 and above the branch already looks like a considered index; the only desktop defect is the `sizes` overstatement, and its fix is a one-string correction, not another redesign. **No desktop layout change ships in this PR.** The denser desktop media grid, if wanted, belongs with the vertical pages later.

Cost of the four thumbnails, from measured comparables: ≈ 20–32 KB AVIF or ≈ 52–76 KB WebP for all four, lazy, `decoding="async"`, below the fold, no preload, no `<link rel=preload>` change. Nothing here threatens the eager-JS budget, which is about script and not images.

---

## 9. Ready-made dashboard

| | Now | After |
|---|---|---|
| Saved homepage has cards | ✗ (0 sections) | ✓ (4 anchors, both locales) |
| Cards work with JS disabled | ✗ | ✓ |
| Cards in CI | ✗ (suites unregistered) | ✓ (counted by the dynamic guard) |
| Section height @ 390 (BN) | 2,025 px | ≤ 1,400 px |
| Section height @ 768 (BN) | 2,500 px | ≤ 900 px |
| Section height @ 1280 | 732 px | ≤ base + 10 % |
| `sizes` vs rendered photo @ 1280 | 640 px vs 223 px | 20 vw vs 2/5 of card |
| Thumbnail frame consistency | 16:9 (mobile) / ~0.85 (desktop) / 1:1 (plan) | 4:3 at every width |
| Photos shipped | 2 real + 2 placeholders | 3 accepted + 1 reshoot, one scene each |
| Provenance rows | 0 of 4 | 4 of 4, with C2PA IDs |
| Masters in the served tree | 17.5 MB of PNG, ignored by every check | not served, `.gitignore`ed |
| Regression guard | advisory tests | blocking tests + `verify:build` |

---

## 10. Owner decisions still open

1. **Accept the three files in §4** and shoot the budget card once more from the prompt in asset sheet §5. The four files with names that look like card titles are the four that fail — that is the main finding of the image review, and it is why this plan now accepts `Card 1.png`, `card 2.png` and `Flights – Airport aircraft.png` instead.
2. **The signature in §3** — gold eyebrow rule, one emerald line icon per card, 2 px arrow nudge. Recommended: all three. At 88 px the ticks in the visa photograph disappear and the envelope in the help photograph survives; the icons are what stop cards 1 and 2 becoming the same card.
3. **The portrait on the application form in `card 2.png`.** It is a fabricated headshot that never renders above about fifteen pixels, so it is not identifiable — but if that still bothers you, `Card 3.png` drops into slot 2 with no other change, or asset sheet §5 has a replacement prompt that removes it.
4. **The English `/costs` hub wording.** Recommended: leave it out of this PR; the card claims no currency.
5. **Deployment timing.** If Cloudflare Pages builds this branch to a preview URL, the preview is reviewable and stage 2 approval is a deploy. If it deploys on merge to `main`, approval must come *before* the merge. Which of those is true is worth stating in the PR body; the answer decides whether “approved” means merge or deploy.
6. **Vertical pages and PR #168**: remaining in their own queue. Recommended: confirm that this homepage slice can merge without them.
