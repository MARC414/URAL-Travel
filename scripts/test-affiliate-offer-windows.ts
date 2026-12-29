/**
 * Partner offer-window and lifecycle integrity.
 *
 * Why this suite exists. On 28 December 2026 Travelpayouts extended Go City's
 * increased commission through 31 March 2027, but `AFFILIATE_OFFER_REGISTRY`
 * still said "December 31, 2026" — a hand-typed sentence sitting beside a
 * structured `expiresAt`. Nothing failed, because an expired date never pauses a
 * link and no reader-facing surface prints the rate or the end date. That is
 * exactly why the drift survived: it was invisible to the build and invisible to
 * the reader, and visible only to whoever read the note next.
 *
 * So this suite asserts three things that do not rot as time passes:
 *   1. a note's human-readable date must equal the entry's structured date;
 *   2. a label must be derived from the structured date, not typed twice;
 *   3. every dated window must own a row, with a review date, in
 *      docs/04-monetization/PARTNER-OFFER-WINDOWS.md.
 *
 * A window that has ended or is within 30 days of its review date prints a
 * `WARN` line and does NOT fail: extending or lapsing a partner programme is an
 * owner decision backed by partner evidence, and a build should nag rather than
 * block on it. The suite runs before `npm run build` in CI because it reads
 * source and docs, never `dist/`.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isAffiliateUrl } from "../src/utils/affiliateLinks";
import {
  AFFILIATE_LINKS,
  AFFILIATE_OFFER_REGISTRY,
  GO_CITY_PROMO,
  INTLROAM_OFFER,
  KLOOK_PROMO,
  RADICAL_STORAGE_PROMO,
  YESIM_PROMO,
  ESIM_PARTNER_DISCLOSURE,
  formatOfferDate,
  getPromoDaysRemaining,
  goCityPlacementUrl,
  intlroamPlacementUrl,
  isPromoActive,
} from "../src/components/AffiliatePartners";

let assertions = 0;
function test(name: string, run: () => void) {
  run();
  assertions++;
  console.log(`PASS ${name}`);
}

const WINDOWS_DOC = readFileSync(
  new URL("../docs/04-monetization/PARTNER-OFFER-WINDOWS.md", import.meta.url),
  "utf8"
);

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/**
 * Every "Month D, YYYY" or "Mon D, YYYY" in a note, as ISO dates.
 * Long month names must come first in the alternation so "January" is not
 * matched as "Jan".
 */
function proseDates(text: string): string[] {
  const pattern =
    /\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec)\.?\s+(\d{1,2}),\s*(\d{4})\b/g;
  const found: string[] = [];
  for (const match of text.matchAll(pattern)) {
    const monthName = match[1].toLowerCase().replace(/\.$/, "");
    const monthIndex = MONTHS.findIndex((fullName) => fullName.startsWith(monthName.slice(0, 3)));
    if (monthIndex < 0) continue;
    const day = Number(match[2]);
    const year = Number(match[3]);
    found.push(`${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`);
  }
  return found;
}

/** Notes and their structured dates, for every registry entry that carries one. */
const datedEntries = Object.values(AFFILIATE_OFFER_REGISTRY)
  .filter((entry) => Boolean(entry.expiresAt))
  .map((entry) => ({
    id: entry.id,
    expiresAt: entry.expiresAt as string,
    notes: `${entry.activeNote} ${entry.expiredFallbackBehavior}`,
  }));

test("a structured date renders one unambiguous label", () => {
  assert.equal(formatOfferDate("2027-03-31"), "March 31, 2027");
  assert.equal(formatOfferDate("2026-12-31"), "December 31, 2026");
  assert.equal(formatOfferDate("2026-10-31"), "October 31, 2026");
  // A malformed value is passed through rather than silently becoming "Invalid
  // Date" or the 1970 epoch, so a typo stays visible in the note.
  assert.equal(formatOfferDate("not-a-date"), "not-a-date");
});

test("promo labels are derived from the structured date, never typed twice", () => {
  assert.equal(GO_CITY_PROMO.validUntil, formatOfferDate(GO_CITY_PROMO.expiresAt));
  assert.equal(KLOOK_PROMO.validUntil, formatOfferDate(KLOOK_PROMO.expiresAt));
  assert.equal(
    RADICAL_STORAGE_PROMO.commissionBoostValidUntil,
    formatOfferDate(RADICAL_STORAGE_PROMO.expiresAt)
  );
});

test("every promo constant's structured date is a real ISO calendar date", () => {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/;
  const candidates = [
    ["GO_CITY_PROMO", GO_CITY_PROMO.expiresAt],
    ["KLOOK_PROMO", KLOOK_PROMO.expiresAt],
    ["RADICAL_STORAGE_PROMO", RADICAL_STORAGE_PROMO.expiresAt],
    ["YESIM_PROMO", YESIM_PROMO.expiresAt],
  ] as const;
  for (const [name, value] of candidates) {
    const match = iso.exec(value);
    assert.ok(match, `${name}.expiresAt is not YYYY-MM-DD: ${value}`);
    const [, year, month, day] = match;
    const parsed = new Date(`${year}-${month}-${day}T00:00:00Z`);
    assert.equal(
      parsed.toISOString().slice(0, 10),
      value,
      `${name}.expiresAt is not a calendar date: ${value}`
    );
  }
});

test("no registry note contradicts its structured expiry date", () => {
  assert.ok(datedEntries.length >= 5, "expected the dated registry entries to still exist");
  const mismatches: string[] = [];
  for (const entry of datedEntries) {
    for (const proseDate of proseDates(entry.notes)) {
      if (proseDate !== entry.expiresAt) {
        mismatches.push(`${entry.id}: note says ${proseDate}, expiresAt is ${entry.expiresAt}`);
      }
    }
  }
  assert.deepEqual(
    mismatches,
    [],
    `registry prose drifted from the structured date:\n  ${mismatches.join("\n  ")}`
  );
});

test("the drift check actually catches drift (negative control)", () => {
  // The Go City note as it stood before 28 December 2026: correct at the time,
  // wrong after the extension. If this ever stops being flagged, the guard above
  // is decorative.
  const staleNote = "Boosted 8.5% through December 31, 2026; live after Dec 31, 2026";
  const found = proseDates(staleNote);
  assert.deepEqual(found, ["2026-12-31", "2026-12-31"]);
  assert.notEqual(found[0], GO_CITY_PROMO.expiresAt);
  // And the replacement note agrees with the structured date, in both the long
  // and the short form the registry uses.
  assert.deepEqual(proseDates("through March 31, 2027"), [GO_CITY_PROMO.expiresAt]);
  assert.deepEqual(proseDates("through Mar 31, 2027"), [GO_CITY_PROMO.expiresAt]);
});

test("the registry stays internally consistent", () => {
  const keys = Object.keys(AFFILIATE_OFFER_REGISTRY).sort();
  assert.deepEqual(keys, Object.keys(AFFILIATE_LINKS).sort(), "registry keys must match AFFILIATE_LINKS");
  for (const [key, entry] of Object.entries(AFFILIATE_OFFER_REGISTRY)) {
    assert.equal(entry.id, key, `${key}: id does not match its registry key`);
    assert.ok(entry.url.length > 0, `${key}: has no resolved URL`);
    assert.ok(
      entry.fallbackPartner in AFFILIATE_OFFER_REGISTRY,
      `${key}: fallbackPartner "${entry.fallbackPartner}" is not a registry entry`
    );
    assert.ok(
      ["active", "paused"].includes(entry.status),
      `${key}: unexpected status "${entry.status}"`
    );
    assert.ok(
      ["evergreen", "commission-boost", "customer-promo"].includes(entry.offerType),
      `${key}: unexpected offerType "${entry.offerType}"`
    );
    if (entry.offerType === "evergreen") {
      assert.equal(entry.expiresAt, undefined, `${key}: an evergreen entry must not expire`);
    }
  }
});

/**
 * Rows in the review table: `| key | partner | offer type | ends | review by | state |`.
 * A dated window without a row is an unscheduled decision.
 */
function reviewRow(key: string): string[] | null {
  for (const line of WINDOWS_DOC.split(/\r?\n/)) {
    if (!line.trim().startsWith("|")) continue;
    const cells = line.split("|").map((cell) => cell.trim());
    if (cells[1] !== key) continue;
    if (cells[4] !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(cells[4])) return cells;
  }
  return null;
}

test("every dated window owns a review row with a date on or before it ends", () => {
  const windows = [
    ...datedEntries.map((entry) => ({ id: entry.id, expiresAt: entry.expiresAt, kind: "registry" })),
    // A dated customer promo that is not a registry entry of its own; the
    // registry's yesim row is evergreen.
    { id: "yesim", expiresAt: YESIM_PROMO.expiresAt, kind: "promo constant" },
  ];
  const problems: string[] = [];
  for (const window of windows) {
    const row = reviewRow(window.id);
    if (!row) {
      problems.push(`${window.id} (${window.kind}) has no row in PARTNER-OFFER-WINDOWS.md`);
      continue;
    }
    const [, , , , endsCell, reviewCell] = row;
    if (endsCell !== window.expiresAt) {
      problems.push(
        `${window.id}: the doc's window ends ${endsCell}, the code says ${window.expiresAt}`
      );
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(reviewCell ?? "")) {
      problems.push(`${window.id}: review date is not ISO (${reviewCell})`);
    } else if (reviewCell > window.expiresAt) {
      problems.push(
        `${window.id}: review date ${reviewCell} is after the window ends ${window.expiresAt}`
      );
    }
  }
  assert.deepEqual(problems, [], `unscheduled partner windows:\n  ${problems.join("\n  ")}`);
});

test("the review doc carries the decision rules it claims to enforce", () => {
  for (const phrase of [
    "no URAL commission rate and no boost end date appears in",
    "resolvePartnerUrl",
    "formatOfferDate",
    "test:affiliate-offer-windows",
    "Essential (ESS) | 0%",
    "goCityPlacementUrl('attraction_<cityId>')",
  ]) {
    assert.ok(WINDOWS_DOC.includes(phrase), `PARTNER-OFFER-WINDOWS.md lost: ${phrase}`);
  }
});

test("a closed window is recorded, and an open one nags", () => {
  // Non-failing by design: a rate window is a deal term, so an overdue review
  // needs a partner email or an owner decision, not a red build. Expiry never
  // pauses the link. One line per window, so the output is a to-do list rather
  // than a wall of repetition.
  const windows = [
    ...datedEntries.map((entry) => ({
      id: entry.id,
      expiresAt: entry.expiresAt,
      notes: entry.notes,
    })),
    { id: "yesim", expiresAt: YESIM_PROMO.expiresAt, notes: "" },
  ];
  const warnings: string[] = [];
  for (const window of windows) {
    const row = reviewRow(window.id);
    const recordedClosed = (row?.[6] ?? "").toLowerCase().includes("closed");
    const reviewDays = row === null ? null : getPromoDaysRemaining(row[5]);
    const endsIn = getPromoDaysRemaining(window.expiresAt);
    const stillClaimsBoost = /Boost|promotion/i.test(window.notes);
    if (recordedClosed) continue;
    if (reviewDays !== null && reviewDays <= 30) {
      warnings.push(
        `${window.id}: review date is ${reviewDays <= 0 ? "past" : `in ${reviewDays} day(s)`} — decide extend / lapse / pause in PARTNER-OFFER-WINDOWS.md`
      );
    } else if (endsIn !== null && endsIn < 0 && stillClaimsBoost) {
      warnings.push(
        `${window.id}: the window ended ${-endsIn} day(s) ago and the registry note still claims a boost`
      );
    }
  }
  for (const line of warnings) console.warn(`WARN ${line}`);
  assert.ok(true, "recorded as warnings rather than failures");
  assertions++;
  console.log(
    warnings.length === 0
      ? "PASS no partner window needs a decision in the next 30 days"
      : `PASS ${warnings.length} partner window(s) need a decision; recorded as warnings, not failures`
  );
});

test("every Go City handoff is tagged with the surface that produced it", () => {
  // A tagged click is what makes the 2027-02-15 review answerable: without a
  // `sub_id` the home panel, both experiences CTAs, Travel Essentials, the
  // attraction page and every article callout report as one undifferentiated
  // number. `sub_id` is a placement label, never a reader identifier.
  assert.equal(
    goCityPlacementUrl("unit_test"),
    "https://gocity.tpo.li/rpHETE4N?sub_id=goCity_unit_test"
  );
  assert.ok(goCityPlacementUrl("unit_test").includes("sub_id=goCity_"), "helper lost the tag");
  const surfaces: Array<[string, string]> = [
    ["src/App.tsx", "home_city_break_panel"],
    ["src/components/ExperiencesPage.tsx", "experiences_hub_primary"],
    ["src/components/TravelEssentials.tsx", "travel_essentials_tours"],
    ["src/components/AttractionDetailPage.tsx", "attraction_"],
    ["src/components/AffiliatePartners.tsx", "blogcallout_"],
    ["scripts/prerender.ts", "article_city_pass_paragraph"],
    ["src/components/PartnerLogoMarquee.tsx", "partner_marquee"],
    ["src/components/TravelpayoutsCustomWidget.tsx", "widget_city_landing_strip"],
    ["src/components/TravelpayoutsWidget.tsx", "widget_offer_row"],
  ];
  const missing: string[] = [];
  for (const [file, tag] of surfaces) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    if (!source.includes(tag) || !source.includes("goCityPlacementUrl")) {
      missing.push(`${file} lost its ${tag} tag or its goCityPlacementUrl call`);
    }
  }
  assert.deepEqual(missing, [], missing.join("\n"));
});

test("no Go City link bypasses resolution or invents a city parameter", () => {
  const offenders: string[] = [];
  const files = [
    "src/App.tsx",
    "src/components/ExperiencesPage.tsx",
    "src/components/TravelEssentials.tsx",
    "src/components/AttractionDetailPage.tsx",
    "scripts/prerender.ts",
  ];
  for (const file of files) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    // The registry owns the URL; a renderer must not read it directly, because
    // that skips both the paused-programme fallback and the surface tag.
    if (/resolvePartnerUrl\(AFFILIATE_LINKS\.goCity\)/.test(source)) {
      offenders.push(`${file}: renders resolvePartnerUrl(AFFILIATE_LINKS.goCity) directly`);
    }
    if (/AFFILIATE_LINKS\.goCity\}?\?city=/.test(source)) {
      offenders.push(`${file}: appends a ?city= parameter the tracked short link does not document`);
    }
  }
  assert.deepEqual(offenders, [], offenders.join("\n"));
});

test("a window cannot rot for a month without a recorded decision", () => {
  // Warnings are for the last 30 days of a window and the first 30 after it.
  // Beyond that, an entry still advertising a boost means the record is simply
  // wrong, so the build stops: by then the fix is a two-line edit, not a
  // judgement call. Closed, lapsed and extended rows satisfy this.
  const rotten: string[] = [];
  for (const window of [
    ...datedEntries.map((entry) => ({ id: entry.id, expiresAt: entry.expiresAt, notes: entry.notes })),
    { id: "yesim", expiresAt: YESIM_PROMO.expiresAt, notes: "" },
  ]) {
    const row = reviewRow(window.id);
    const state = (row?.[6] ?? "").toLowerCase();
    const decided = /closed|lapsed|extended|lapse|extend/.test(state);
    const daysLeft = getPromoDaysRemaining(window.expiresAt);
    const claimsBoost = /Boost|promotion/i.test(window.notes);
    if (!decided && daysLeft !== null && daysLeft < -30 && claimsBoost) {
      rotten.push(
        `${window.id}: window ended ${-daysLeft} days ago, still claims a boost, and PARTNER-OFFER-WINDOWS.md records no decision`
      );
    }
  }
  assert.deepEqual(rotten, [], `overdue partner windows:\n  ${rotten.join("\n  ")}`);
});

test("the intlroam handoff is monetised, tagged and resolvable", () => {
  // A direct affiliate is the easiest partner to add badly: the host is never
  // registered, so the link ships without `rel="sponsored"` and the reader sees
  // an undisclosed commercial handoff. Prove all three halves here.
  const href = intlroamPlacementUrl("unit_test");
  assert.ok(href.startsWith("https://intlroam.com/"), href);
  assert.ok(href.includes(`ref=${INTLROAM_OFFER.referralCode}`), "the code is not in the link");
  assert.ok(href.includes("utm_content=ural_unit_test"), "the surface tag is missing");
  assert.ok(isAffiliateUrl(href), "intlroam.com is not registered as a monetised host");
  assert.ok(isAffiliateUrl("https://intlroam.com/esim/saudi-arabia?ref=TBZHRJQB"));
  // A plain intlroam page with no ref is a citation, not a sale.
  assert.equal(isAffiliateUrl("https://intlroam.com/"), false);
});

test("the reader code lives in exactly one place", () => {
  // The code is printed to readers. Two hardcoded copies is how a page keeps
  // showing a code the account no longer uses.
  const sources = ["src/components/UkEsimComparator.tsx", "src/components/AffiliatePartners.tsx"];
  for (const file of sources) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    assert.ok(
      file !== "src/components/UkEsimComparator.tsx" || !source.includes(INTLROAM_OFFER.referralCode),
      `${file} hardcodes the referral code instead of reading INTLROAM_OFFER`
    );
    assert.ok(source.includes("INTLROAM_OFFER"), `${file} never reads INTLROAM_OFFER`);
  }
  const registry = readFileSync(new URL("../src/components/AffiliatePartners.tsx", import.meta.url), "utf8");
  // Three occurrences, all in AffiliatePartners: one in the comment, one in the
  // link, one in the offer constant. A fourth means someone re-typed it.
  assert.equal(
    (registry.match(/TBZHRJQB/g) ?? []).length,
    3,
    "expected the code exactly three times in AffiliatePartners (comment, link, offer constant)"
  );
});

test("the comparator hands off with the disclosure and the reader benefit", () => {
  const comparator = readFileSync(new URL("../src/components/UkEsimComparator.tsx", import.meta.url), "utf8");
  assert.ok(comparator.includes("intlroamPlacementUrl("), "the comparator builds its own intlroam URL");
  assert.ok(comparator.includes("ESIM_PARTNER_DISCLOSURE.en"), "no evergreen disclosure on the eSIM cards");
  assert.ok(
    /rel="noopener noreferrer sponsored"/.test(comparator),
    "the sponsored rel is missing from the affiliate handoffs"
  );
  // URAL's rate and the partner's tier must never reach this page.
  for (const forbidden of ["15%", "18%", "$1,000", "$1000"]) {
    assert.ok(!comparator.includes(forbidden), `the comparator publishes ${forbidden}`);
  }
  // The intlroam card is the newest and the one most likely to attract a
  // superlative. We do not price their plans, so we cannot rank them.
  const card = comparator.slice(comparator.indexOf("intlroam (direct affiliate"));
  const cardBody = card.slice(0, card.indexOf("Local SIM"));
  assert.ok(cardBody.length > 200, "the intlroam card block could not be located");
  for (const banned of ["Cheapest", "cheapest", "Best ", "best "]) {
    assert.ok(!cardBody.includes(banned), `the intlroam card claims "${banned.trim()}" — unverifiable`);
  }
  assert.ok(
    ESIM_PARTNER_DISCLOSURE.en.includes("commission") &&
      !ESIM_PARTNER_DISCLOSURE.en.includes("15%"),
    "the disclosure must say a commission may be earned without naming our rate"
  );
  assert.ok(ESIM_PARTNER_DISCLOSURE.bn.includes("কমিশন"), "the Bengali disclosure is missing");
});

test("the eSIM plan records the sequence and the gate that orders it", () => {
  const plan = readFileSync(
    new URL("../docs/04-monetization/ESIM-PARTNERSHIP-PLAN.md", import.meta.url),
    "utf8"
  );
  for (const phrase of [
    "UK first, UAE second, Saudi third",
    "2027-01-31",
    "Bangladeshi-issued card",
    "One eSIM action per page",
    "Never publish",
  ]) {
    assert.ok(plan.includes(phrase), `the eSIM plan lost: ${phrase}`);
  }
});

console.log(`\n${assertions} checks passed; ${datedEntries.length} dated registry windows tracked.`);
