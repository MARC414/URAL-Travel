/**
 * Affiliate links must be identifiable as affiliate links.
 *
 * Google asks publishers to mark paid placements `rel="sponsored"` (or at least
 * `nofollow`). The article renderers used to decide this by testing for the
 * literal string `marker=675992`, which appears on exactly one of eighteen
 * partner links — so `klook.tpo.li`, `tiqets.tpo.li`, `airalo.tpo.li` and the
 * rest shipped as ordinary external links.
 *
 * The rule now lives in `src/utils/affiliateLinks.ts` and both renderers read it.
 * This suite checks the rule against the real partner list, checks the built HTML
 * that shipped, and checks that the exclusion that matters — an editorial source
 * on a partner's own site — still passes.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AFFILIATE_LINKS } from "../src/components/AffiliatePartners";
import { isAffiliateUrl, outboundLinkRel, withSubId } from "../src/utils/affiliateLinks";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");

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

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)],
  );
}

test("every partner URL in AFFILIATE_LINKS is recognised as affiliate", () => {
  const missed = Object.entries(AFFILIATE_LINKS)
    .filter(([, url]) => !isAffiliateUrl(url))
    .map(([key, url]) => `${key} → ${url}`);
  assert.deepEqual(missed, [], `partner links that would ship without rel="sponsored":\n  ${missed.join("\n  ")}`);
});

test("an untracked link to a partner site stays editorial", () => {
  // verify:build asserts this exact case in the analytics harness.
  assert.equal(isAffiliateUrl("https://evisas.com/affiliate"), false);
  assert.equal(isAffiliateUrl("https://evisas.com/?ref=uraltravel"), true);
  assert.equal(isAffiliateUrl("https://www.klook.com/activity/16870"), false);
  assert.equal(isAffiliateUrl("https://klook.tpo.li/IYOU76Bn?sub_id=x"), true);
});

test("internal and government links are never marked sponsored", () => {
  for (const url of [
    "/blog/bangkok-day-trips-attractions-bangladesh-guide",
    "https://uraltravel.co.uk/flights",
    "https://www.urlaubspartner.de/", // unrelated external link
    "https://www.immigration.gov.bd/",
    "https://www.visa.gov.sa/",
  ]) {
    assert.equal(isAffiliateUrl(url), false, `${url} should not be affiliate`);
    assert.equal(outboundLinkRel(url), "noopener noreferrer");
  }
});

test("a lookalike domain cannot smuggle itself in", () => {
  assert.equal(isAffiliateUrl("https://notklook.com/activity/1?ref=x"), false);
  assert.equal(isAffiliateUrl("https://klook.com.evil.example/x?ref=1"), false);
});

test("sub_id is added without destroying an existing query string", () => {
  assert.equal(withSubId("https://klook.tpo.li/IYOU76Bn", "klook_blog_x"), "https://klook.tpo.li/IYOU76Bn?sub_id=klook_blog_x");
  const keep = "https://tp.media/r?marker=675992&u=x";
  assert.ok(withSubId(keep, "welcome_blog_y").includes("marker=675992"));
  assert.ok(withSubId(keep, "welcome_blog_y").includes("sub_id=welcome_blog_y"));
  assert.equal(withSubId("https://klook.tpo.li/a?sub_id=already", "new"), "https://klook.tpo.li/a?sub_id=already");
});

test("every built page marks its partner links sponsored", () => {
  const pages = walk(DIST).filter((file) => file.endsWith(".html"));
  assert.ok(pages.length > 100, `expected the built site (found ${pages.length}) — run npm run build first`);
  const offenders: string[] = [];
  let sponsored = 0;
  for (const file of pages) {
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)) {
      const tag = match[0];
      const href = match[1].replace(/&amp;/g, "&");
      if (!/^https?:\/\//.test(href) || !isAffiliateUrl(href)) continue;
      const rel = tag.match(/rel="([^"]*)"/)?.[1] ?? "";
      if (!rel.includes("sponsored")) {
        offenders.push(`${path.relative(DIST, file)}: ${href} (rel="${rel}")`);
      } else {
        sponsored += 1;
      }
    }
  }
  assert.deepEqual(offenders.slice(0, 10), [], `affiliate links without rel="sponsored":\n  ${offenders.join("\n  ")}`);
  assert.ok(sponsored > 100, `expected many sponsored links across the site, found ${sponsored}`);
});

test("the checker rejects the markup it was written for", () => {
  const bad = '<a href="https://klook.tpo.li/IYOU76Bn" target="_blank" rel="noopener noreferrer">Klook</a>';
  const good = '<a href="https://klook.tpo.li/IYOU76Bn" target="_blank" rel="sponsored noopener noreferrer">Klook</a>';
  const relOf = (tag: string) => tag.match(/rel="([^"]*)"/)?.[1] ?? "";
  const hrefOf = (tag: string) => tag.match(/href="([^"]+)"/)?.[1] ?? "";
  assert.equal(isAffiliateUrl(hrefOf(bad)), true);
  assert.equal(relOf(bad).includes("sponsored"), false, "the old markup must fail this check");
  assert.equal(relOf(good).includes("sponsored"), true);
});

console.log(`\n${checks} affiliate-rel checks passed.`);
