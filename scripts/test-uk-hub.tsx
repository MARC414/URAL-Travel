import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { Window } from "happy-dom";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Guards the scoped /uk hub repair. The hub is a live English-only page that
// currently claims a Bengali twin, nests a second <main> landmark, lists two
// Nusuk/Bangladesh articles instead of its own UK pillar posts, and reads SERP
// copy from a table key that does not exist. Each check below fails on that
// state, so a green run proves the repair rather than describing it.
const win = new Window({ url: "https://uraltravel.co.uk/uk" });
const scope = globalThis as unknown as Record<string, unknown>;
scope.window = win;
scope.document = win.document;

const { default: UkHubView, isUkHubPost } = await import("../src/components/UkHubView");
const { CORE_PRIORITY_SEO_COPY } = await import("../src/utils/coreSeoCopy");
const { hasBengaliCounterpart } = await import("../src/utils/localeRoutes");
const { UK_HUB_UPDATED, CONTENT_UPDATED } = await import("../src/data/contentMeta");
const { BLOG_DATA } = await import("../src/constants");
const { SCHEDULED_BLOG_BODY } = await import("../src/data/scheduledBlogBodies.generated");

const built = process.argv.includes("--built");
const distDir = "dist";

// Expected membership is derived from the same predicate the hub renders with.
// This list used to be a hand-copied literal, so publishing any UK guide made it
// stale: the post correctly appeared on the hub, the copy did not, and CI failed
// on a change that was right. Deriving it removes that per-publication chore.
// The assertions below still carry the teeth — an excluded slug leaking in, or a
// UK guide going missing, both fail.
const UK_HUB_SLUGS = BLOG_DATA.filter((post) => isUkHubPost(post.slug))
  .map((post) => post.slug)
  .sort();

// Guides that must never appear on this hub, whatever the predicate says.
// "Europe, UK & USA" serves a reader leaving Bangladesh; the Nusuk and
// Bangladesh-cluster guides are covered by their own hubs.
const UK_HUB_MUST_EXCLUDE = [
  "europe-uk-usa-sightseeing-skip-the-line-passes-bangladesh-guide",
].sort();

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

const hubHtml = renderToStaticMarkup(React.createElement(UkHubView as React.ComponentType<Record<string, unknown>>, {}));
const linkedSlugs = [...hubHtml.matchAll(/href="\/blog\/([^"?#]+)"/g)].map((match) => match[1]).sort();

test("uk_hub_lists_its_uk_posts_and_no_nusuk_article", () => {
  assert.deepStrictEqual(
    linkedSlugs,
    UK_HUB_SLUGS,
    "the hub must list exactly the UK pillar posts: Nusuk and Bangladesh articles belong elsewhere",
  );
  // The predicate is the component's own, so assert the outcome explicitly too:
  // a Bangladesh-market guide leaking in is the regression this test exists for.
  for (const excluded of UK_HUB_MUST_EXCLUDE) {
    assert.equal(
      linkedSlugs.includes(excluded),
      false,
      `the UK hub must not list ${excluded}: it serves readers leaving Bangladesh`,
    );
  }
  assert.ok(
    linkedSlugs.includes("umrah-hajj-guide-united-kingdom-2026"),
    "the UK Umrah/Hajj pillar must always be listed on the UK hub",
  );
});

test("uk_hub_does_not_nest_a_main_landmark", () => {
  assert.equal(
    /<main\b/i.test(hubHtml),
    false,
    "App already renders <main id=\"main-content\">; a second landmark splits the page for screen readers and crawlers",
  );
});

test("uk_hub_reads_serp_copy_from_the_shared_table", () => {
  const copy = CORE_PRIORITY_SEO_COPY["/uk"];
  assert.ok(copy, "/uk must have an entry in CORE_PRIORITY_SEO_COPY instead of falling back to inline strings");
  assert.ok(
    hubHtml.includes(copy.description),
    "the hub renders the description it declares, so the visible page and the SERP snippet cannot drift",
  );
});

test("uk_hub_has_all_ten_generated_image_assets_and_responsive_hero_variants", () => {
  const directAssets = [
    "/assets/images/uk_evisa_banner.webp",
    "/assets/images/uk_evisa_pakistan_hero.webp",
    "/assets/images/uk_evisa_uae_hero.webp",
    "/assets/images/uk_evisa_thailand_hero.webp",
    "/assets/images/uk_evisa_turkey_hero.webp",
    "/assets/images/uk_evisa_india_hero.webp",
    "/assets/images/uk_tp_flights_hero.webp",
    "/assets/images/uk_tp_hotels_hero.webp",
    "/assets/images/uk_tp_experiences_hero.webp",
  ];
  for (const asset of directAssets) {
    assert.ok(hubHtml.includes(asset), `the UK hub renders ${asset}`);
    assert.ok(existsSync(`public${asset}`), `the source asset exists: ${asset}`);
  }

  const heroStem = "uk_hub_hero_20261214";
  assert.ok(hubHtml.includes(`${heroStem}-1200.webp`), "the UK hub uses the optimized 1200w hero");
  for (const width of [640, 960, 1200]) {
    assert.ok(existsSync(`public/assets/images/${heroStem}-${width}.webp`), `the ${width}w WebP hero exists`);
    assert.ok(existsSync(`public/assets/images/${heroStem}-${width}.avif`), `the ${width}w AVIF hero exists`);
  }
});

test("uk_hub_generated_images_have_scene_specific_alternative_text", () => {
  for (const alt of [
    "Faisal Mosque in Islamabad at sunrise",
    "Burj Khalifa and Dubai Fountain illuminated at blue hour",
    "Wat Arun beside the Chao Phraya River at sunset in Bangkok",
    "Hagia Sophia and the Blue Mosque across the historic Istanbul peninsula at dawn",
    "The Taj Mahal reflected in the Yamuna River at sunrise",
    "An airport departures display in a modern terminal, intentionally out of focus",
    "A refined boutique hotel lobby with warm lighting, lounge seating and a floral arrangement",
    "A diverse group on a guided walking tour beside Westminster and Big Ben",
  ]) {
    assert.ok(hubHtml.includes(`alt=\"${alt}\"`), `the UK hub exposes descriptive alt text: ${alt}`);
  }
});

test("uk_has_no_bengali_counterpart", () => {
  assert.equal(
    hasBengaliCounterpart("/uk"),
    false,
    "no /bn/uk page is generated, so the switcher and the SPA hreflang must not advertise one",
  );
});

test("uk_hub_carries_one_esim_entry_point_and_no_partner_url", () => {
  // The hub is a planning page. It may point at OUR comparator; it may not sell
  // in place. One entry point also means one decision, which is what the reader
  // needs — two eSIM buttons would ask them to choose before they know the facts.
  // Canonical tool path, not the legacy `?tab=` query: verify:build rejects
  // internal query links, because they split the same page across two URLs.
  const esimLinks = [...hubHtml.matchAll(/href="(\/tools\/[^"]*)"/g)].map((m) => m[1]);
  assert.equal(esimLinks.length, 1, `expected one /tools/ entry point, found ${esimLinks.length}`);
  assert.equal(esimLinks[0], "/tools/esim-comparison", "the entry point must deep-link to the eSIM tool");
  // eSIM hosts only: the partner strip legitimately carries tracked travel links.
  for (const host of ["airalo.com", "intlroam.com", "yesim.com", "esim.holafly.com"]) {
    assert.equal(
      hubHtml.includes(host),
      false,
      `the UK hub hands off to ${host} directly — the comparator owns that handoff`,
    );
  }
  assert.ok(
    /UK SIM|UK number/.test(hubHtml),
    "the entry point must answer the keep-your-UK-number question, not just sell data",
  );
  assert.ok(
    hubHtml.includes("roaming"),
    "the entry point must name the alternative the reader may already own",
  );
});

const ESIM_DECISION_SLUG = "uk-umrah-esim-keep-uk-number-saudi-data";

test("the uk esim decision page cites primary sources and claims only what they support", () => {
  const post = BLOG_DATA.find((candidate) => candidate.slug === ESIM_DECISION_SLUG);
  assert.ok(post, "the UK eSIM decision page is not in BLOG_DATA");
  assert.equal(post!.category, "Hajj & Umrah", "it belongs in the pilgrimage cluster");
  assert.equal(post!.journeyStage, "travel", "connectivity is a travel-stage problem");
  assert.equal(post!.affiliateCTA?.provider, "intlroam", "the page must hand off to the eSIM partner");

  // Every cited page must be a page we actually read. A reference list is the
  // page's evidence, so an invented or unvisited host fails here rather than
  // reaching a reader.
  const allowedHosts = new Set(["support.apple.com", "intlroam.com"]);
  const references = post!.references ?? [];
  assert.ok(references.length >= 3, `only ${references.length} references`);
  for (const reference of references) {
    const host = new URL(reference.url).host;
    assert.ok(allowedHosts.has(host), `unverified citation host: ${host}`);
    assert.ok(/checked 29 December 2026|linked from/i.test(reference.name), `${host}: reference is undated`);
  }

  const body = SCHEDULED_BLOG_BODY[ESIM_DECISION_SLUG];
  assert.ok(body, "the article body is missing");
  // The reader code is the one commercial fact the page may print.
  assert.ok(body.includes("TBZHRJQB"), "the reader code is missing");
  // URAL's economics and unverifiable superlatives stay out.
  for (const banned of ["15%", "18%", "$1,000", "best eSIM", "cheapest", "instant 5G", "three times cheaper"]) {
    assert.equal(
      body.toLowerCase().includes(banned.toLowerCase()),
      false,
      `the decision page publishes "${banned}"`,
    );
  }
  // No carrier roaming price: the page deliberately does not reprint them.
  assert.equal(/£\s?\d/.test(body), false, "the page prints a carrier price it could not verify");
  // One eSIM action: one comparison link in the article's own link strip.
  const comparisonLinks = (post!.internalLinks ?? []).filter((link) => link.path === "/tools/esim-comparison");
  assert.equal(comparisonLinks.length, 1, "the page must offer one eSIM action");
});

test("the built decision page carries the sourced facts and one tracked handoff", () => {
  const html = readFileSync(`${distDir}/blog/${ESIM_DECISION_SLUG}.html`, "utf8");
  assert.ok(html.includes("TBZHRJQB"), "the saved page lost the reader code");
  assert.ok(html.includes("support.apple.com/en-gb/109317"), "the Apple Dual SIM source is not cited");
  assert.ok(html.includes("intlroam.com/esim/saudi-arabia-internet"), "the partner plan page is not cited");
  assert.ok(
    html.includes(`sub_id=intlroam_blog_${ESIM_DECISION_SLUG}`),
    "the page's eSIM handoff is untraceable",
  );
  // The one eSIM action per page rule, seen from the outside: the article CTA is
  // the only place the tracked short link appears, because the Journey Help panel
  // drops its connectivity row on this page.
  const tracked = (html.match(/ref=TBZHRJQB&amp;sub_id=/g) ?? []).length;
  assert.equal(tracked, 1, `expected one tracked eSIM handoff, found ${tracked}`);
  assert.equal(html.includes("airalo.com"), false, "a second eSIM provider appears on the page");
});

test("the esim entry point highlights once, in the brand's own device", () => {
  // DESIGN.md calls gold a highlighter: "small, warm, decisive — never a large
  // fill". One mark, on the sentence that carries the argument. A second mark
  // would mean the panel has two arguments, which is the failure this counts.
  const marks = (hubHtml.match(/class="ural-highlight"/g) ?? []).length;
  assert.equal(marks, 1, `expected exactly one highlighter mark, found ${marks}`);
  assert.ok(
    /<mark class="ural-highlight">[^<]*UK SIM stays in the phone/.test(hubHtml),
    "the highlighter must land on the keep-your-number sentence, not a decoration",
  );
  const source = readFileSync("src/components/UkEsimEntryPoint.tsx", "utf8");
  // "Never gray on colour": grey on navy reads as disabled.
  assert.ok(
    !/text-slate-[1-9]/.test(source),
    "the navy panel uses neutral grey for secondary text; use white/75–white/80",
  );
  assert.ok(
    source.includes('"text-white/75"') || source.includes("text-white/80"),
    "the panel lost its tinted-white secondary text",
  );
});

test("the esim entry point never becomes the affiliate surface", () => {
  const source = readFileSync("src/components/UkEsimEntryPoint.tsx", "utf8");
  assert.ok(!/https:\/\//.test(source.replace(/localhost/g, "")), "the entry point must not contain an external URL");
  assert.ok(
    !/rel="[^"]*sponsored/.test(source),
    "a same-origin handoff must not claim a sponsored relationship",
  );
  assert.ok(!/15%|18%|\$1,000/i.test(source), "the entry point publishes our commission rate");
  assert.ok(
    source.includes('"/tools/esim-comparison"'),
    "the entry point lost its same-origin target",
  );
  assert.ok(
    !/href="[^"]*\?tab=/.test(source),
    "the entry point links a legacy query URL",
  );
});

if (built) {

  const ukPath = `${distDir}/uk.html`;
  assert.ok(existsSync(ukPath), "dist/uk.html must exist after a build");
  const ukHtml = readFileSync(ukPath, "utf8");
  const copy = CORE_PRIORITY_SEO_COPY["/uk"];

  test("built_uk_head_declares_only_an_english_cluster", () => {
    assert.match(ukHtml, /<html lang="en-GB">/, "the page declares en-GB");
    assert.match(ukHtml, /<link rel="alternate" hreflang="en-gb" href="https:\/\/uraltravel\.co\.uk\/uk" \/>/);
    assert.match(ukHtml, /<link rel="alternate" hreflang="x-default" href="https:\/\/uraltravel\.co\.uk\/uk" \/>/);
    assert.equal(
      /hreflang="(?:bn|bn-bd)"[^>]*href="https:\/\/uraltravel\.co\.uk\/uk"/.test(ukHtml),
      false,
      "an English page must not claim a Bengali alternate pointing at itself",
    );
    assert.equal(
      /hreflang="(?:bn|bn-bd)"[^>]*href="https:\/\/uraltravel\.co\.uk\/bn\/uk"/.test(ukHtml),
      false,
      "/bn/uk is not generated, so a Bengali alternate would point at a 404",
    );
  });

  test("built_uk_head_declares_the_uk_open_graph_locale", () => {
    assert.match(ukHtml, /<meta property="og:locale" content="en_GB" \/>/);
    assert.equal(
      /<meta property="og:locale:alternate" content="bn_BD" \/>/.test(ukHtml),
      false,
      "a UK page with no Bengali twin must not advertise a Bengali alternate locale",
    );
  });

  test("built_uk_page_has_one_main_landmark_and_the_uk_posts", () => {
    assert.equal((ukHtml.match(/<main\b/gi) ?? []).length, 1, "exactly one <main> landmark");
    for (const slug of UK_HUB_SLUGS) {
      assert.ok(ukHtml.includes(`/blog/${slug}`), `the saved hub links ${slug}`);
    }
    for (const slug of ["nusuk-app-saudi-visa-bio-guide-bangladesh-rawdah-permit", "umrah-hajj-guide-bangladesh-nusuk-bdt-cost"]) {
      assert.equal(ukHtml.includes(`/blog/${slug}`), false, `the saved hub must not list ${slug}`);
    }
  });

  test("the highlighter device compiles into the shipped stylesheet", () => {
    // A utility that never reaches dist/ is a comment, not a design system: the
    // mark would render as browser-default black-on-yellow with no geometry.
    const assets = readFileSync(`${distDir}/index.html`, "utf8");
    const cssFile = assets.match(/\/assets\/[^"]+\.css/)?.[0];
    assert.ok(cssFile, "the built page references a stylesheet");
    const css = readFileSync(`${distDir}${cssFile}`, "utf8");
    for (const device of [".ural-highlight{", ".ural-highlight-soft{"]) {
      assert.ok(css.includes(device), `the shipped CSS is missing ${device}`);
    }
    assert.ok(css.includes("--color-brand-gold"), "the highlighter lost the gold token");
    assert.ok(ukHtml.includes("ural-highlight"), "the saved hub lost the mark");
  });

  test("built_uk_metadata_matches_the_shared_table", () => {
    assert.ok(copy, "the shared table entry exists");
    // The saved <title> is HTML-escaped, so compare against the escaped form.
    const escapedTitle = copy.title.replace(/&/g, "&amp;");
    assert.ok(ukHtml.includes(`<title>${escapedTitle}</title>`), "the saved title comes from the shared table");
    assert.ok(
      ukHtml.includes(`<meta name="description" content="${copy.description}" />`),
      "the saved description comes from the shared table",
    );
  });

  const sitemap = readFileSync(`${distDir}/sitemap.xml`, "utf8");
  const ukEntry = sitemap.match(/<url>\s*<loc>https:\/\/uraltravel\.co\.uk\/uk<\/loc>[\s\S]*?<\/url>/)?.[0] ?? "";

  test("sitemap_uk_entry_has_no_self_referential_bengali_alternate", () => {
    assert.ok(ukEntry, "the sitemap contains the /uk URL");
    assert.match(ukEntry, /hreflang="en-gb" href="https:\/\/uraltravel\.co\.uk\/uk"/);
    assert.match(ukEntry, /hreflang="x-default" href="https:\/\/uraltravel\.co\.uk\/uk"/);
    assert.equal(/hreflang="bn"/.test(ukEntry), false, "the sitemap must not pair /uk with a Bengali URL");
  });

  test("sitemap_uk_lastmod_is_the_hub_change_date", () => {
    assert.ok(
      UK_HUB_UPDATED,
      "the hub keeps its own change date instead of CONTENT_UPDATED",
    );
    assert.notEqual(
      UK_HUB_UPDATED,
      CONTENT_UPDATED,
      "a hub date equal to the site-wide fallback would move lastmod for every other page",
    );
    assert.match(
      ukEntry,
      new RegExp(`<lastmod>${UK_HUB_UPDATED}</lastmod>`),
      `the sitemap states the hub change date (${UK_HUB_UPDATED}), not the blog content date`,
    );
  });

  const ukHubSlug = "umrah-hajj-guide-united-kingdom-2026";
  const ukHubEnPath = `${distDir}/blog/${ukHubSlug}.html`;
  const ukHubBnPath = `${distDir}/bn/blog/${ukHubSlug}.html`;

  test("built_uk_umrah_hub_is_english_only", () => {
    assert.ok(existsSync(ukHubEnPath), "the English UK Umrah hub is built");
    assert.equal(existsSync(ukHubBnPath), false, "no Bengali twin page is generated for the UK hub");
    const html = readFileSync(ukHubEnPath, "utf8");
    assert.match(html, /<html lang="en">/);
    assert.match(html, /<link rel="alternate" hreflang="en" href="https:\/\/uraltravel\.co\.uk\/blog\/umrah-hajj-guide-united-kingdom-2026" \/>/);
    assert.match(html, /<link rel="alternate" hreflang="x-default" href="https:\/\/uraltravel\.co\.uk\/blog\/umrah-hajj-guide-united-kingdom-2026" \/>/);
    assert.equal(/hreflang="(?:bn|bn-bd)"/.test(html), false, "an English-only guide must not claim a Bengali alternate");
    assert.equal(html.includes(`/bn/blog/${ukHubSlug}`), false, "no built link points at the removed Bengali twin");
    assert.equal(sitemap.includes(`/bn/blog/${ukHubSlug}`), false, "the sitemap must not list a Bengali twin");
    assert.equal(readFileSync(`${distDir}/sitemap.txt`, "utf8").includes(`/bn/blog/${ukHubSlug}`), false);
    const searchIndex = readFileSync(`${distDir}/site-search-index.json`, "utf8");
    assert.equal(searchIndex.includes(`/bn/blog/${ukHubSlug}`), false, "site search must not index a Bengali twin");
  });

  test("built_uk_umrah_hub_schema_and_body_stay_in_the_uk_market", () => {
    const html = readFileSync(ukHubEnPath, "utf8");
    const articleMatch = html.match(/<article\b[\s\S]*?<\/article>/i);
    assert.ok(articleMatch, "the built UK hub carries one article element");
    const articleHtml = articleMatch[0];
    const articleText = articleHtml
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    assert.doesNotMatch(
      articleText,
      /Bangladesh|Dhaka|\bBDT\b|Bangladeshi/i,
      "the UK article body, bio, planning links and CTA must not mention Bangladesh, Dhaka, BDT or Bangladeshi",
    );

    const schemaBlocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
      .map((match) => JSON.parse(match[1]));
    const graphNodes = schemaBlocks.flatMap((block) => Array.isArray(block?.["@graph"]) ? block["@graph"] : [block]);
    const articleNode = graphNodes.find((node) => node?.["@type"] === "Article");
    const faqNode = graphNodes.find((node) => node?.["@type"] === "FAQPage");
    assert.equal(articleNode?.inLanguage, "en-GB", "the UK article schema declares en-GB");
    assert.equal(articleNode?.author?.description?.includes("Bangladesh"), false, "the UK author schema uses UK-neutral wording");
    assert.equal(faqNode?.inLanguage, "en-GB", "the UK FAQ schema declares en-GB");
    assert.equal(faqNode?.mainEntity?.length, 4, "four UK-specific FAQ questions are published");

    for (const href of ["/uk", "/resources#uk-hajj-umrah", "/hotels", "/glossary", "/blog"]) {
      assert.ok(articleHtml.includes(`href="${href}"`), `the UK article planning hubs include ${href}`);
    }
    const hubsSection = articleHtml.match(/<section aria-labelledby="planning-hub-links"[\s\S]*?<\/section>/)?.[0] ?? "";
    assert.ok(hubsSection, "the planning hubs section is shipped");
    for (const href of ["/flights", "/visa", "/destinations", "/costs"]) {
      assert.equal(hubsSection.includes(`href="${href}"`), false, `the UK planning hubs must not send readers to the Bangladesh-market ${href} hub`);
    }
  });

  const packagesSlug = "uk-umrah-packages-atol-operator-checks";
  const packagesEnPath = `${distDir}/blog/${packagesSlug}.html`;
  const packagesBnPath = `${distDir}/bn/blog/${packagesSlug}.html`;

  test("built_uk_packages_guide_is_english_only", () => {
    assert.ok(existsSync(packagesEnPath), "the English UK packages guide is built");
    assert.equal(existsSync(packagesBnPath), false, "no Bengali twin page is generated for the UK packages guide");
    const html = readFileSync(packagesEnPath, "utf8");
    assert.match(html, /<html lang="en">/);
    assert.match(html, /<link rel="alternate" hreflang="en" href="https:\/\/uraltravel\.co\.uk\/blog\/uk-umrah-packages-atol-operator-checks" \/>/);
    assert.match(html, /<link rel="alternate" hreflang="x-default" href="https:\/\/uraltravel\.co\.uk\/blog\/uk-umrah-packages-atol-operator-checks" \/>/);
    assert.equal(/hreflang="(?:bn|bn-bd)"/.test(html), false, "an English-only guide must not claim a Bengali alternate");
    assert.equal(html.includes(`/bn/blog/${packagesSlug}`), false, "no built link points at the removed Bengali twin");
    assert.ok(sitemap.includes(`https://uraltravel.co.uk/blog/${packagesSlug}`), "the sitemap lists the English packages guide");
    assert.equal(sitemap.includes(`/bn/blog/${packagesSlug}`), false, "the sitemap must not list a Bengali twin");
    assert.equal(readFileSync(`${distDir}/sitemap.txt`, "utf8").includes(`/bn/blog/${packagesSlug}`), false);
    const searchIndex = readFileSync(`${distDir}/site-search-index.json`, "utf8");
    assert.equal(searchIndex.includes(`/bn/blog/${packagesSlug}`), false, "site search must not index a Bengali twin");
    assert.ok(searchIndex.includes(`/blog/${packagesSlug}`), "site search still indexes the English packages guide");
  });

  test("built_uk_packages_guide_stays_in_the_uk_market_with_the_atol_primary_cta", () => {
    const html = readFileSync(packagesEnPath, "utf8");
    const articleMatch = html.match(/<article\b[\s\S]*?<\/article>/i);
    assert.ok(articleMatch, "the built UK packages guide carries one article element");
    const articleHtml = articleMatch[0];
    const articleText = articleHtml
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    assert.doesNotMatch(
      articleText,
      /Bangladesh|Dhaka|\bBDT\b|Bangladeshi/i,
      "the UK packages article body, bio, planning links and CTA must not mention Bangladesh, Dhaka, BDT or Bangladeshi",
    );
    assert.match(articleText, /No verified dated quote/i, "the airport/star grid carries its honest quote caveat");
    assert.match(articleHtml, /href="\/tools\/atol-protection-checker"/, "the ATOL checker is the primary on-site CTA");
    assert.match(articleHtml, /Frequently Asked Questions/, "the visible FAQ block matches the FAQPage schema");

    const schemaBlocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
      .map((match) => JSON.parse(match[1]));
    const graphNodes = schemaBlocks.flatMap((block) => (Array.isArray(block?.["@graph"]) ? block["@graph"] : [block]));
    const articleNode = graphNodes.find((node) => node?.["@type"] === "Article");
    const faqNode = graphNodes.find((node) => node?.["@type"] === "FAQPage");
    assert.equal(articleNode?.inLanguage, "en-GB", "the UK packages article schema declares en-GB");
    assert.equal(articleNode?.author?.description?.includes("Bangladesh"), false, "the UK author schema uses UK-neutral wording");
    assert.equal(faqNode?.inLanguage, "en-GB", "the UK packages FAQ schema declares en-GB");
    assert.equal(faqNode?.mainEntity?.length, 7, "seven UK-specific FAQ questions are published");
  });
}

console.log(`\n[test-uk-hub] ${checks} checks passed.`);
