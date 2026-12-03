/**
 * The Bangkok article's deal table must never outlive the deals it describes.
 *
 * The page used to hardcode `valid through 2026-12-31` in both locales. A date in
 * prose has no expiry mechanism: on 1 January the article would still promise a
 * discount that had ended, and no build check would notice. The rows now carry an
 * aid, and the renderer asks `THAILAND_OFFERS` what is still true today.
 *
 * This suite proves the mechanism from both ends: that every declared row exists
 * in the partner workbook, and that a closed window renders as "check the live
 * price" instead of a dead date.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getBlogBody } from "../src/data/blogContent";
import { getLocalizedBlogs } from "../src/data/bengaliContent";
import { THAILAND_OFFERS } from "../src/data/klook/inventory/thailand";
import {
  BANGKOK_ARTICLE_OFFER_ROWS,
  fallbackOfferLabel,
  offerAidsIn,
  resolveOfferSuffix,
  resolveOfferTokens,
} from "../src/data/klook/bangkokArticleOffers";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const SLUG = "bangkok-day-trips-attractions-bangladesh-guide";
const read = (file: string) => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null);

let checks = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
  } catch (error) {
    console.error(`\nFAIL ${name}`);
    throw error;
  }
  checks += 1;
  console.log(`PASS ${name}`);
}

const englishBody = getBlogBody(SLUG) ?? "";
const bengaliBody = getLocalizedBlogs("bn").find((post) => post.slug === SLUG)?.content ?? "";

test("every declared row exists in the partner workbook", () => {
  const missing = BANGKOK_ARTICLE_OFFER_ROWS.filter(
    (row) => !THAILAND_OFFERS.some((offer) => offer.aid === row.aid),
  ).map((row) => row.aid);
  assert.deepEqual(missing, [], `rows advertise an aid the workbook does not carry: ${missing.join(", ")}`);
  const dates = BANGKOK_ARTICLE_OFFER_ROWS.map((row) => {
    const offer = THAILAND_OFFERS.find((item) => item.aid === row.aid);
    return `${row.aid}:${offer?.endsOn}`;
  });
  // Pinned so a workbook refresh that silently moves a window shows up as a test diff.
  assert.deepEqual(dates, ["16870:2026-12-31", "361:2026-12-30", "49271:2026-12-31", "66894:2026-12-31"]);
});

test("the article copy refers to exactly those rows, in both locales", () => {
  const enAids = offerAidsIn(englishBody);
  const bnAids = offerAidsIn(bengaliBody);
  const expected = BANGKOK_ARTICLE_OFFER_ROWS.map((row) => row.aid);
  assert.deepEqual(enAids, expected, "English body tokens drifted from the offer table");
  assert.deepEqual(bnAids, expected, "Bengali body tokens drifted from the offer table");
});

test("a live row states the discount and the real end date", () => {
  for (const row of BANGKOK_ARTICLE_OFFER_ROWS) {
    const offer = THAILAND_OFFERS.find((item) => item.aid === row.aid)!;
    // One day inside the window.
    const inside = new Date(`${offer.endsOn}T00:00:00Z`);
    inside.setUTCDate(inside.getUTCDate() - 1);
    const en = resolveOfferSuffix(row.aid, "en", { today: inside });
    const bn = resolveOfferSuffix(row.aid, "bn", { today: inside });
    assert.equal(en.live, true, `${row.aid} should still be live one day before ${offer.endsOn}`);
    assert.ok(en.text.includes(row.discountEn), `${row.aid} English suffix lost its discount: ${en.text}`);
    assert.ok(bn.text.includes(row.discountBn), `${row.aid} Bengali suffix lost its discount: ${bn.text}`);
    assert.ok(/[0-9]/.test(en.text), `${row.aid} English suffix has no end date: ${en.text}`);
    assert.ok(/[০-৯]/.test(bn.text), `${row.aid} Bengali suffix has no end date: ${bn.text}`);
  }
});

test("a closed window renders as an instruction, never as a dead date", () => {
  for (const row of BANGKOK_ARTICLE_OFFER_ROWS) {
    const offer = THAILAND_OFFERS.find((item) => item.aid === row.aid)!;
    const after = new Date(`${offer.endsOn}T00:00:00Z`);
    after.setUTCDate(after.getUTCDate() + 1);
    const en = resolveOfferSuffix(row.aid, "en", { today: after });
    const bn = resolveOfferSuffix(row.aid, "bn", { today: after });
    assert.equal(en.live, false, `${row.aid} still reported live on ${after.toISOString().slice(0, 10)}`);
    assert.equal(en.text, fallbackOfferLabel("en"));
    assert.equal(bn.text, fallbackOfferLabel("bn"));
    assert.ok(!/\d/.test(en.text), `expired English suffix still shows a number: ${en.text}`);
    assert.ok(!en.text.includes("OFF"), `expired English suffix still advertises a discount: ${en.text}`);
    assert.ok(!/ডিসেম্বর|জানুয়ারি|২০২৬/.test(bn.text), `expired Bengali suffix still shows a date: ${bn.text}`);
  }
});

test("an aid the workbook does not carry never advertises a deal", () => {
  assert.equal(resolveOfferSuffix("000000", "en").live, false);
  assert.equal(resolveOfferSuffix("000000", "en").text, fallbackOfferLabel("en"));
  assert.equal(
    resolveOfferTokens("cell: {{klook-offer:000000}}", "bn"),
    `cell: ${fallbackOfferLabel("bn")}`,
  );
});

test("the article prose does not restate a deal window in words", () => {
  // The table renders windows from data. A sentence beside it that repeats
  // "three deals close on 2026-12-31" is the same stale claim in a different
  // shape — this is the check that was missing the first time.
  for (const [body, label] of [
    [englishBody, "English"],
    [bengaliBody, "Bengali"],
  ] as const) {
    const restated = body.match(/(20\d\d-\d\d-\d\d|[০-৯]{4}-[০-৯]{2}-[০-৯]{2})/);
    assert.equal(
      restated,
      null,
      `${label} body restates a deal date (${restated?.[0]}); render it from THAILAND_OFFERS instead`,
    );
  }
});

test("the built pages carry resolved copy and no raw token", () => {
  const en = read(path.join(DIST, "blog", `${SLUG}.html`));
  const bn = read(path.join(DIST, "bn", "blog", `${SLUG}.html`));
  assert.ok(en && bn, "Bangkok article pages are missing — run npm run build first");
  for (const [html, label] of [[en, "English"], [bn, "Bengali"]] as const) {
    assert.ok(!html!.includes("{{klook-offer"), `${label} page ships a raw offer token`);
    assert.ok(
      !/valid through 2026-12-3|শেষ ২০২৬-১২-৩/.test(html!),
      `${label} page still carries a hardcoded expiry that bypasses the workbook`,
    );
  }
  for (const row of BANGKOK_ARTICLE_OFFER_ROWS) {
    const suffix = resolveOfferSuffix(row.aid, "bn");
    if (!suffix.live) continue;
    assert.ok(bn!.includes(row.discountBn), `Bengali page is missing the ${row.aid} discount label`);
  }
});

test("no article ships a hand-written partner end date", () => {
  // The Bangkok table is the only place that talks about deal windows, and it
  // renders from the workbook, so a literal date anywhere is a regression.
  const pages = [
    ...(fs.existsSync(path.join(DIST, "blog"))
      ? fs.readdirSync(path.join(DIST, "blog")).filter((file) => file.endsWith(".html")).map((file) => path.join(DIST, "blog", file))
      : []),
    ...(fs.existsSync(path.join(DIST, "bn", "blog"))
      ? fs.readdirSync(path.join(DIST, "bn", "blog")).filter((file) => file.endsWith(".html")).map((file) => path.join(DIST, "bn", "blog", file))
      : []),
  ];
  assert.ok(pages.length > 100, `expected built articles (found ${pages.length}) — run npm run build first`);
  const offenders: string[] = [];
  for (const file of pages) {
    const html = fs.readFileSync(file, "utf8");
    const match = html.match(/valid through 20\d\d-\d\d-\d\d/);
    if (match) offenders.push(`${path.relative(DIST, file)}: ${match[0]}`);
  }
  assert.deepEqual(offenders, [], `hardcoded partner end dates:\n  ${offenders.join("\n  ")}`);
});

console.log(`\n${checks} Bangkok offer checks passed.`);
