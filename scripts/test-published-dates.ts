/**
 * No page may claim to have been published, updated or last modified tomorrow.
 *
 * Why this exists: PR #176 hardcoded a `December 5, 2026` publish date into
 * BLOG_DATA while the article deployed on 2 December. The page, its JSON-LD
 * `datePublished` and its sitemap `<lastmod>` all advertised a future date, which
 * is the one lastmod signal crawlers are trained to distrust. The repository
 * already has a scheduling pipeline (`content/blog/*.md` + generate:scheduled)
 * for articles that must appear later; a future date on a *published* page means
 * that pipeline was bypassed.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BLOG_DATA } from "../src/constants";
import { toIsoDate } from "../src/utils/schema";
import { dhakaCalendarDate } from "./scheduledPosts";
import { rssPublicationDate } from "../src/utils/rssPublicationDate";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const read = (file: string) => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null);

const today = dhakaCalendarDate(new Date());
const isFuture = (iso: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const parsed = new Date(`${iso}T00:00:00Z`);
  // Reject impossible calendar values (2026-13-45) instead of comparing strings.
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== iso) return false;
  return iso > today;
};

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

test("the guard itself rejects a future date and accepts today", () => {
  const tomorrow = new Date(`${today}T00:00:00Z`);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  assert.equal(isFuture(tomorrow.toISOString().slice(0, 10)), true);
  assert.equal(isFuture(today), false);
  assert.equal(isFuture("2026-13-45"), false, "unparseable values are handled elsewhere, not silently accepted here");
});

test("every published article date is today or earlier", () => {
  const offenders: string[] = [];
  for (const post of BLOG_DATA) {
    // toIsoDate returns a Dhaka-offset timestamp; the calendar day is what ships.
    const published = toIsoDate(post.date).slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(published)) {
      offenders.push(`${post.slug}: unparseable date "${post.date}"`);
      continue;
    }
    if (isFuture(published)) offenders.push(`${post.slug}: date "${post.date}" (${published})`);
    if (post.updatedAt) {
      const updated = post.updatedAt.slice(0, 10);
      // updatedAt may precede publication (the copy can be frozen before a
      // scheduled publish date); it may never be in the future.
      if (isFuture(updated)) offenders.push(`${post.slug}: updatedAt ${post.updatedAt}`);
    }
  }
  assert.deepEqual(offenders, [], `published articles carry future dates:\n  ${offenders.join("\n  ")}`);
});

test("no sitemap lastmod is in the future", () => {
  const sitemap = read(path.join(DIST, "sitemap.xml")) ?? read(path.join(ROOT, "public", "sitemap.xml"));
  assert.ok(sitemap, "no sitemap found — run npm run build first");
  const offenders = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
    .filter((match) => isFuture(match[2].slice(0, 10)))
    .map((match) => `${match[1]} lastmod=${match[2]}`);
  assert.deepEqual(offenders, [], `sitemap entries claim a future modification:\n  ${offenders.join("\n  ")}`);
});

test("no built page publishes a future datePublished or dateModified", () => {
  const offenders: string[] = [];
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)],
    );
  const pages = fs.existsSync(DIST) ? walk(DIST).filter((file) => file.endsWith(".html")) : [];
  assert.ok(pages.length > 100, `expected built HTML in dist/ (found ${pages.length}) — run npm run build first`);
  for (const file of pages) {
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(/"(datePublished|dateModified)":"([^"]+)"/g)) {
      const value = match[2].slice(0, 10);
      if (isFuture(value)) offenders.push(`${path.relative(DIST, file)}: ${match[1]}=${match[2]}`);
    }
  }
  assert.deepEqual(offenders, [], `built pages advertise a future date:\n  ${offenders.join("\n  ")}`);
});

test("no built page advertises a dateModified earlier than its datePublished", () => {
  // `updatedAt` is the source-check date and may precede a scheduled publish
  // date. Emitted as dateModified it would claim the page was modified before
  // it existed, which Google discounts; the emission layer clamps it.
  const offenders: string[] = [];
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)],
    );
  const pages = fs.existsSync(DIST) ? walk(DIST).filter((file) => file.endsWith(".html")) : [];
  assert.ok(pages.length > 100, `expected built HTML in dist/ (found ${pages.length}) — run npm run build first`);
  for (const file of pages) {
    const html = fs.readFileSync(file, "utf8");
    const published = html.match(/"datePublished":"([^"]+)"/)?.[1]?.slice(0, 10);
    if (!published) continue;
    for (const match of html.matchAll(/"(dateModified|article:modified_time)":"?([^"<]+)"?/g)) {
      const modified = match[2].slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(modified) && modified < published) {
        offenders.push(`${path.relative(DIST, file)}: ${match[1]}=${modified} < datePublished=${published}`);
      }
    }
    for (const match of html.matchAll(/property="article:modified_time" content="([^"]+)"/g)) {
      const modified = match[1].slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(modified) && modified < published) {
        offenders.push(`${path.relative(DIST, file)}: article:modified_time=${modified} < datePublished=${published}`);
      }
    }
  }
  assert.deepEqual(offenders, [], `built pages claim modification before publication:\n  ${offenders.join("\n  ")}`);
});

test("RSS date-only entries do not invent a future morning time", () => {
  const earlyDhaka = Date.parse("2026-12-08T18:01:00Z"); // 00:01 on 9 December in Dhaka
  const dateOnly = rssPublicationDate("December 9, 2026", false);
  assert.equal(dateOnly, "Tue, 08 Dec 2026 18:00:00 GMT");
  assert.ok(Date.parse(dateOnly) <= earlyDhaka);
  // A scheduled article's real 09:00 release is not backdated.
  assert.equal(rssPublicationDate("December 9, 2026", true), "Wed, 09 Dec 2026 03:00:00 GMT");
  assert.equal(rssPublicationDate("2026-12-09T12:00:00+06:00", false), "Wed, 09 Dec 2026 06:00:00 GMT");
});

test("the RSS feed does not announce an item in the future", () => {
  const rss = read(path.join(DIST, "rss.xml")) ?? read(path.join(ROOT, "public", "rss.xml"));
  assert.ok(rss, "no rss.xml found — run npm run build first");
  const now = Date.now();
  const offenders = [...rss.matchAll(/<pubDate>([^<]+)<\/pubDate>/g)]
    .map((match) => ({ raw: match[1], time: Date.parse(match[1]) }))
    .filter((item) => Number.isFinite(item.time) && item.time > now + 60 * 60 * 1000)
    .map((item) => item.raw);
  assert.deepEqual(offenders, [], `rss.xml announces items in the future:\n  ${offenders.join("\n  ")}`);
});

console.log(`\n${checks} published-date checks passed (Dhaka date ${today}).`);
