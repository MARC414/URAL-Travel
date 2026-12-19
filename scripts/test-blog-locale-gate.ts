/**
 * Guards the "English-only article" contract.
 *
 * A blog post has a Bengali page if and only if `BENGALI_BLOG_OVERRIDES` carries
 * Bengali copy for it. `ENGLISH_ONLY_BLOG_SLUGS` only mirrors that decision for
 * code that runs before the Bengali bundle loads, so the two must never disagree.
 *
 * This suite is the reason the mirror is safe. Without it, forgetting to list a
 * new one-language article would ship a `/bn/` language-switcher link and a
 * `bn-BD` hreflang pointing at a page that is never built — the failure PR #180
 * was written to prevent and PR #176 actually shipped.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BLOG_DATA } from "../src/constants";
import {
  BENGALI_BLOG_OVERRIDES,
  getBengaliRouteSeo,
  getLocalizedBlogs,
  hasBengaliBlogPost,
} from "../src/data/bengaliContent";
import { ENGLISH_ONLY_BLOG_SLUGS, isEnglishOnlyBlogSlug } from "../src/data/englishOnlyBlogs";
import { hasBengaliCounterpart } from "../src/utils/localeRoutes";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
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

const publishedSlugs = BLOG_DATA.map((post) => post.slug);
const bengaliSlugs = Object.keys(BENGALI_BLOG_OVERRIDES);
const derivedEnglishOnly = publishedSlugs.filter((slug) => !hasBengaliBlogPost(slug));
const derivedBengali = publishedSlugs.filter((slug) => hasBengaliBlogPost(slug));

test("the English-only list matches the Bengali data exactly, in both directions", () => {
  const declared = [...ENGLISH_ONLY_BLOG_SLUGS].sort();
  const derived = [...derivedEnglishOnly].sort();
  assert.deepEqual(
    declared,
    derived,
    "src/data/englishOnlyBlogs.ts must list exactly the published posts with no " +
      "BENGALI_BLOG_OVERRIDES entry:\n" +
      `  missing from the list: ${derived.filter((slug) => !declared.includes(slug)).join(", ") || "none"}\n` +
      `  listed but has Bengali copy: ${declared.filter((slug) => !derived.includes(slug)).join(", ") || "none"}`,
  );
  assert.equal(
    new Set(ENGLISH_ONLY_BLOG_SLUGS).size,
    ENGLISH_ONLY_BLOG_SLUGS.length,
    "the English-only list contains a duplicate slug",
  );
});

test("the Bengali post set is exactly the posts that have Bengali copy", () => {
  const localized = getLocalizedBlogs("bn").map((post) => post.slug);
  assert.deepEqual([...localized].sort(), [...derivedBengali].sort());
  assert.equal(localized.length, publishedSlugs.length - derivedEnglishOnly.length);
  // Every Bengali entry belongs to a published post. An override for a slug that
  // no longer exists is dead copy that nothing renders.
  const published = new Set(publishedSlugs);
  assert.deepEqual(
    bengaliSlugs.filter((slug) => !published.has(slug)),
    [],
    "BENGALI_BLOG_OVERRIDES carries entries for slugs that are not published",
  );
});

test("no Bengali page can carry an English body", () => {
  for (const post of getLocalizedBlogs("bn")) {
    const override = BENGALI_BLOG_OVERRIDES[post.slug];
    assert.ok(override, `${post.slug} is listed as Bengali but has no override`);
    assert.equal(post.content, override.content, `${post.slug} Bengali body fell back to the English body`);
    assert.equal(post.title, override.title, `${post.slug} Bengali title fell back to the English title`);
    assert.ok(/[\u0980-\u09FF]/.test(post.title), `${post.slug} Bengali title has no Bengali letters`);
    // Bengali links have no fallback: `getLocalizedBlogs("bn")` takes
    // `internalLinks` from the override only, so an empty array means the page
    // ships without its curated next steps. Completeness is audited separately
    // (parity + content-debt); here the contract is "not silently empty".
    assert.ok(
      (post.internalLinks ?? []).length > 0,
      `${post.slug} Bengali page has no curated internal links (no fallback exists)`,
    );
  }
});

test("routing and data agree for every published article", () => {
  for (const slug of publishedSlugs) {
    const dataHasBengali = hasBengaliBlogPost(slug);
    assert.equal(
      hasBengaliCounterpart(`/blog/${slug}`),
      dataHasBengali,
      `${slug}: hasBengaliCounterpart() disagrees with the Bengali data — the switcher and hreflang would point at a missing page`,
    );
    assert.equal(
      getBengaliRouteSeo(`/blog/${slug}`) !== null,
      dataHasBengali,
      `${slug}: the Bengali route is generated for a different set than the Bengali data`,
    );
    assert.equal(isEnglishOnlyBlogSlug(slug), !dataHasBengali);
  }
});

test("an unknown slug is never treated as having Bengali copy", () => {
  const missing = "not-a-published-article";
  assert.equal(hasBengaliBlogPost(missing), false);
  assert.equal(getBengaliRouteSeo(`/blog/${missing}`), null);
  assert.equal(getLocalizedBlogs("bn").some((post) => post.slug === missing), false);
  assert.equal(isEnglishOnlyBlogSlug(missing), false, "only listed slugs are declared English-only");
});

test("the build matches the contract: pages, hreflang, sitemap, hub links and search", () => {
  const sitemap = read(path.join(DIST, "sitemap.xml"));
  assert.ok(sitemap, "dist/sitemap.xml is missing — run npm run build first");
  const searchIndexRaw = read(path.join(DIST, "site-search-index.json"));
  assert.ok(searchIndexRaw, "dist/site-search-index.json is missing");
  const searchEntries = (JSON.parse(searchIndexRaw) as { entries: { id: string; pathEn: string; pathBn?: string }[] }).entries;
  const blogHub = read(path.join(DIST, "blog.html")) ?? "";
  const bnBlogHub = read(path.join(DIST, "bn", "blog.html")) ?? "";

  for (const slug of publishedSlugs) {
    const englishPath = `/blog/${slug}`;
    const bengaliPath = `/bn/blog/${slug}`;
    const englishHtml = read(path.join(DIST, "blog", `${slug}.html`));
    const bengaliHtml = read(path.join(DIST, "bn", "blog", `${slug}.html`));
    const expectsBengali = hasBengaliBlogPost(slug);

    assert.ok(englishHtml, `${englishPath} was not built`);
    assert.equal(Boolean(bengaliHtml), expectsBengali, `${bengaliPath} exists=${Boolean(bengaliHtml)} but Bengali copy=${expectsBengali}`);

    const hreflang = [...(englishHtml ?? "").matchAll(/hreflang="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(
      hreflang.includes("bn") || hreflang.includes("bn-BD"),
      expectsBengali,
      `${englishPath} hreflang cluster (${hreflang.join(", ")}) contradicts the Bengali data`,
    );
    assert.equal(
      (englishHtml ?? "").includes(bengaliPath),
      expectsBengali,
      `${englishPath} links to ${bengaliPath} but that page ${expectsBengali ? "should" : "must not"} exist`,
    );

    assert.equal(
      sitemap.includes(`<loc>https://uraltravel.co.uk${bengaliPath}</loc>`),
      expectsBengali,
      `sitemap.xml ${expectsBengali ? "is missing" : "still lists"} ${bengaliPath}`,
    );

    const entry = searchEntries.find((item) => item.id === englishPath);
    assert.ok(entry, `site search dropped ${englishPath}; an English-only article must stay searchable in English`);
    assert.equal(
      Boolean(entry?.pathBn),
      expectsBengali,
      `${englishPath} search entry pathBn=${entry?.pathBn ?? "none"} contradicts the Bengali data`,
    );

    assert.ok(blogHub.includes(englishPath), `/blog does not link to ${englishPath}`);
    assert.equal(
      bnBlogHub.includes(bengaliPath),
      expectsBengali,
      `/bn/blog lists ${bengaliPath} but that page ${expectsBengali ? "is missing" : "must not exist"}`,
    );
  }
});

console.log(`\n${checks} blog-locale gate checks passed (${derivedEnglishOnly.length} English-only, ${derivedBengali.length} bilingual).`);
