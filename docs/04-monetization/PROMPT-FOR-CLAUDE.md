# PROMPT FOR CLAUDE — paste this whole file into Claude

**Prepared 2 December 2026. Owner-approved. This is the task prompt, not a summary.**

---

## Your job, in one paragraph

The owner of uraltravel.co.uk has decided that **all new content is written for a UK reader, in
English only.** The 70 articles that already exist, and their 70 Bengali translations, stay exactly
as they are — nobody touches them. Before any new article can be written, three pieces of plumbing
have to be built, in order. You are doing that plumbing now. You are not writing articles yet.
Read the files listed below in the order given before you write one line of code.

---

## Step 0 — Read these files first, in this exact order

Do not skip. Do not skim step 4. Each one tells you something the others do not.

| # | File | What you are looking for |
|---|---|---|
| 1 | `AGENTS.md` | Repo-wide rules. These outrank everything else, including this prompt. |
| 2 | `docs/04-monetization/STAGE-2-EXPANSION-PLAN.md` | **Why** the plan looks the way it does. Read §0 (two corrections), §2 (why Japan is first), §4 (the tiers). |
| 3 | `docs/04-monetization/CLAUDE-STAGE-2-V2-WORK-ORDER.md` | **What** to build. This is your specification. Read every task and every acceptance box. |
| 4 | `docs/04-monetization/EXPANSION-OPERATING-MANUAL.md` | **How** work is gated here. Read §4.3 and the quality bar. |
| 5 | `docs/04-monetization/CLAUDE-CONTENT-BRIEF.md` | Writing rules. **Read §5 carefully — it changed.** |
| 6 | `docs/04-monetization/STAGE-2-EXECUTION-REGISTER.md` | Tracking, risks, and the decision log that records what was already decided. |

Once you have read them, **write back a short summary first**: what changed, which task you are
starting, and anything in the files that contradicts this prompt. Wait for a yes before coding.

---

## What changed, so you understand the changes instead of just following orders

Read this section before step 1. If you do not understand *why*, you will make the wrong judgement
call on the first edge case.

**1. The audience changed, not the product.**
This site was built for Bangladeshi travellers. New content now targets British travellers. Same
country guides, same affiliate partners, same Klook inventory — different reader.

**2. The old plan put Japan last. The new plan puts it first.**
The old reason for putting Japan last was the visa. A Bangladeshi passport needs a visa for Japan
and China; that is slow, expensive and uncertain. **A British passport needs no visa for Japan (90
days) and no visa for China (30 days, confirmed until 31 December 2028).** The reason Japan was
last has disappeared. Japan also holds 168 Klook hotels, 101 of them with a city attached. Thailand
holds 100 hotels but **none of them has a city**, so a Bangkok city hotel page cannot be built from
that data at all.

**3. There is a bug you are fixing, and it is not the bug you might guess.**
Seven UK Umrah articles are written for British readers, and they currently display a link that
sells help getting **into** Britain. A British reader does not need a UK visa. That link cannot
convert. **`/destinations/london-guide` is not part of this bug** — its title is *"London
Destination Guide from Bangladesh"* and its reader is a Bangladeshi planning a trip to London. The
link is correct there. **Do not touch it.** An earlier draft of these docs got this wrong and said
eight pages were broken. It is seven.

**4. Bengali stops for new content, and only for new content.**
New UK articles get no Bengali version. The reason is **build gates and cost**, not hreflang — there
is an earlier wrong explanation about hreflang floating around; ignore it. Six checks in
`scripts/verify-build.ts` currently assume every English article has a Bengali twin. That is why
Task 1 exists before Task 5.

**5. This site has no eVisas revenue for UK readers yet — and that is a data problem, not a strategy problem.**
Every eVisas campaign sells a visa to *enter* a country. A British passport needs none of the five
current campaigns except Pakistan. The destinations where a British passport *does* need a visa
(Egypt, India, Cambodia, Kenya) are exactly the ones where Klook has **zero hotels**. Nothing about
that is decided yet — do not build any eVisas page. Task 4 only *researches* it.

---

## The rules you must never break

These are not preferences. Breaking one of them has already caused a bad merge on this repo.

1. **One task, one branch, one pull request.** Never combine two tasks.
2. **`npm run verify:build` is the truth.** Not your reading of the code. Paste the command and the
   real output in the PR body. A task with a green gate and no pasted evidence is not finished.
3. **Never invent a value.** No invented `sub_id`, price, date, visa rule or eligibility claim. If
   a fact is missing, stop and say exactly which fact and where you looked.
4. **Tasks 1 and 2 must not change a single rendered page.** Build `main`, build your branch,
   `diff -r` the two `dist/` folders, and paste the empty result. "I did not change anything" is not
   evidence.
5. **You never merge and never deploy.** You push a branch and open a PR. The owner merges.
6. **Never publish a promo code.** `KLOOK_PROMO_CODES_CLEARED` is `false` and stays `false`.
7. **Never touch the 70 existing `/bn/` pages**, never edit `content/blog/*.md` bodies, never add a
   price to a page.

---

## The work, in order

Full detail and acceptance boxes are in `CLAUDE-STAGE-2-V2-WORK-ORDER.md`. The short version:

### Task 1 — build the English-only mechanism (branch `feat/english-only-blog-gate`)

Right now there is no way for one article to be English-only. The gate in
`src/utils/localeRoutes.ts` works on whole route groups (`DEFERRED_BN_GROUPS = ["/uk"]`), not on
individual articles. Add `ENGLISH_ONLY_BLOG_SLUGS` beside it, empty at first, and teach the six
`verify-build.ts` assertions to skip slugs on that list. Add one new assertion: **no slug may
appear in both `ENGLISH_ONLY_BLOG_SLUGS` and `BENGALI_BLOG_OVERRIDES`.**

This task publishes nothing. Output must be byte-identical. Prove it with a diff.

### Task 2 — fix the money plumbing (branch `fix/affiliate-subids`)

This is the highest-revenue task in the whole plan. Do it before any article.

- Ten English and ten Bengali article pages render `href="https://klook.tpo.li/IYOU76Bn"` — a bare
  short link with no target and no `sub_id`, so every click is unattributable. Route them through
  `buildKlookDeepLink` (`src/components/KlookHotelOffers.tsx:64`) with
  `sub_id = klook_blog_<slug>_cta`.
- **No page on the site links to a Klook hotel detail page.** Zero, across 160 built pages, while
  the repo holds 831 hotels. Wire `KlookHotelSpotlight` (`:206` of `src/routes/HotelsRouteView.tsx`)
  and `KlookHotelBlogCallout` (`:395` of `KlookHotelOffers.tsx`) to real hotel ids with
  `sub_id = klook_hotels_<city>_<hotelId>`. Start with `bangkok-hotels` and `kuala-lumpur-hotels`,
  then add Bangkok to `KLOOK_HOTEL_BLOG_PLACEMENTS`. Hotels pay 8% on the largest basket — this is
  the actual revenue.
- Add `rel="sponsored"` to every `*.tpo.li` link, including the inline table links.

Note: Bangkok and KL are Bangladesh-audience pages. That is on purpose. They already exist and
already rank, so wiring them costs nothing and earns immediately. Do not wait for Japan.

### Task 3 — stop selling a UK visa to UK residents (branch `fix/evisas-uk-placements`)

Remove the seven `{ campaign: "uk" }` entries from `EVISAS_BLOG_PLACEMENTS`
(`src/data/evisaProgram.ts:339–345`). Nothing else.

- **This also removes the link from the seven `/bn/` twins, and that is intended.** The owner
  decided this on 2 December 2026. The Bengali twins are the same article translated — `"যুক্তরাজ্য
  থেকে ওমরাহ"` means *"Umrah **from** the UK"* — so the reader is a British resident either way. Do
  **not** build a locale-aware map.
- **Do not** substitute `campaign: "pakistan"`. Out of scope twice over.
- **Do not touch** `EVISAS_DESTINATION_CAMPAIGNS["london-guide"]` at line 352. It is correct.

### Task 4 — research the GB eVisas catalogue (branch `docs/evisas-gb-catalogue`)

Documentation only. No code, no page, no constant.

There is a dated snapshot of eVisas' destination list for a **Bangladeshi** passport at
`src/data/evisaProgram.ts:276–294`, captured 15 November 2026. There is **none for a British
passport**, so no UK-reader visa page can honestly claim eligibility. Go to
`https://evisas.com/app/destinations` with nationality set to United Kingdom, record the list and
the date, and cross-check every destination against **GOV.UK entry requirements** — not aggregator
blogs. Then state plainly, destination by destination, **where eVisas does not beat the official
route**. Egypt's $30 cash visa on arrival and India's own eVisa are serious competition. If eVisas
loses, write that down. That is the point of the task.

### Task 5 — the first UK article (do not start yet)

Blocked until Tasks 1, 2 and 3 are merged. And **do not choose the article yourself.** Bring the
owner three candidate topics with a one-line case for each, and let them pick. The plan says Japan
is the first market; which Japan page comes first needs keyword evidence nobody has collected.

---

## How to report back

For every task, use exactly this shape:

```
TASK:        <number> — <name>
BRANCH:      <branch name>
GATES:       lint <exit code> · build <exit code> · verify:build <exit code> (<n> checks)
EVIDENCE:    <the commands you ran and their verbatim output>
CHANGED:     <files>
NOT CHANGED: <what you verified was untouched, with the number that proves it>
OPEN:        <anything you could not confirm>
```

---

## If you are unsure

Stop and ask. A question costs one message. A guessed `sub_id`, a guessed visa rule or a
hand-edited Bengali file costs a bad merge — which this repo has already had once.
