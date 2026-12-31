# Next-task prompt (paste into the next session)

> Copy everything between the lines into the next chat. It is self-contained: it names the
> branch, the exact remaining task, the rules that bound it, and the gates that must pass.

---

You are continuing work on the URAL Travel repo (`/home/user/URAL-Travel`), branch
`arena/15681033-ural-travel`.

**State you are inheriting.** The branch is three commits ahead of `origin/main` and the tree is
clean: `afd2071` restore → `ef78b1c` merge of main PR #242 → `99190f7` docs → `38a2412` meta-date
split. `npm run build` passes, `npm run verify:build` is 695/695, all 62 `test:*` suites pass, and
site-search gzip is 143,704 of 148,480 bytes (cap 145 KB). The 36 markdown posts in `content/blog/`
are all scheduled and publishable. The full audit is in `docs/growth/18-SEO-AUDIT-2026-12-31.md` —
read §1 and §2 first.

**The next serial task is calendar row 22 (doc 17): Ihram/miqat — add the women's-clothing row and
link the women's guide.** It is a Bangladesh-market upgrade of the existing article
`/blog/wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules` (the live page in
`src/constants.ts`, not a markdown post). Sources: PAA query 3 ("Can I wear a bra during Umrah?")
and the owner's 23 Dec research PDF. It was unblocked by that PDF. The women's-guide answer it must
stay consistent with already shipped on 31 Dec: see `docs/growth/17-…` row 19 and the "Can I wear a
bra during Umrah?" section in `src/data/blogContent.ts` plus its BN twin in
`src/data/bengaliContent.ts` (references 11–13: Jordan General Iftaa fatwa 1261, the Ministry Ihram
Awareness Guide PDF, the Ministry Umrah and Visit Guide). Do not contradict or duplicate that
answer — link it and add the one women's-clothing row with its condition and source.

**Rules that bound the work (read before editing):**

- `docs/growth/10-CONTENT-UPGRADE-STANDARD.md`: S1 three sources, S4 date the check — set
  `updatedAt` only on the day you actually re-checked; §12.2 quick answer is an AEO asset; the
  QuickAnswer/summary must stay the answer-first, dated passage.
- `docs/growth/13-…` §7.1: one URL per day; a live page takes the merge/deploy date; do not rename
  or restructure the existing numbered sections.
- `AGENTS.md`, the publication standard, and the `docs/growth/17-…` §4 hard stops: no undated money
  figure, no claim resting on a page that will not open, no deployment without owner approval.
- Single-line `##`/`###` headings; no markdown lines ending ":" under 125 chars; BN parity — if the
  article is bilingual, mirror the EN change in BN and keep the EN/BN link parity.

**What to do, in order:**

1. Read `docs/growth/18-SEO-AUDIT-2026-12-31.md` §1–§2 and `docs/growth/17-…` rows 19, 22.
2. Open the live article in `src/constants.ts` (slug
   `wearing-ihram-dhaka-airport-vs-transit-flight-miqat-rules`) and its BN override in
   `src/data/bengaliContent.ts`; confirm what "women's clothing" it already says before adding. The
   existing answer is pinned: the test asserts the phrases "loose, covering and not ornamental" and
   "niqab and gloves" (BN: "ঢিলেঢালা, শরীর ঢাকা ও অলংকারমুক্ত", "নিকাব ও গ্লাভস"). Keep those.
3. Add the women's-clothing row to the clothing answer in EN and BN, and link the women's guide
   `/blog/umrah-rules-for-women-bangladesh-mahram-visa-ladies-gates` in both. Add any reference to
   BOTH the EN list in `src/constants.ts` and the BN override — a BN-only reference is shadowed.
4. Bump `updatedAt` to the real check date (≤ Dhaka today). Do not change the publication date.
5. **Update the pins that will break, deliberately:** `scripts/test-ihram-miqat-guide.ts` asserts
   `updatedAt === "2026-10-19"`, `references?.length === 6`, citations 1..6, and `FAQ === 6
   questions` — update those to the new values (as the women's-guide pins were updated on 31 Dec).
   Check whether `scripts/verify-build.ts` pins any of those numbers for this slug too.
6. Rebuild and gate: `npm run build`, then `npm run verify:build` (must stay 695/695), then
   `npm run -s test:ihram-miqat-guide` and the other `test:*` suites; the site-search gzip must
   stay under 145 KB (currently 143,704 of 148,480). If the prose pushes it over, bump the cap with
   a dated comment or trim.
7. Commit (one content commit) with a message that names row 22. Do not push.
8. Record the row as **Done** in `docs/growth/17-…` (the calendar table and a short note), as rows
   12, 17, 19 and the two off-calendar refreshes were recorded.

**Also available if you have room after row 22 (owner decisions still open, do not guess):**
the new URL `nusuk-app-not-working-error-fixes` for 20 Jan (free slug `nusuk-app-error-fixes`,
`reddit.com` already filed in `NON_OFFICIAL_HOSTS`), and the row-28 301 treatment. If the owner has
not answered those, leave them and do only row 22.

**Do not** re-plan, add a new partner, or touch the technical SEO surface discussed in doc 18 §2
(meta-length rewrites, the 10 `updatedAt < publishDate` fixes, the `/uk` second H1, the eSIM link
gap, `llms.txt`) unless the owner explicitly asks — those are proposed fixes, not approved work.

---
