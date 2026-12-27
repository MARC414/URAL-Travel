/**
 * Phase 3 visual moments tests (docs/design/11-design-strategy-2026-12-24.md §11).
 *
 * Covers the Phase 3 adoption work:
 *  - A: shared blog-body parser, Accordion FAQ, DataTable tables + UmrahBudgetTable,
 *       .ural-prose-link inline links in React and prerendered HTML;
 *  - B: photo heroes on /destinations, /experiences, /tools, /costs with LCP preloads;
 *  - C: cost-ledger styling on the two calculators;
 *  - D: card clamps;
 *  - E: section-rhythm utilities with consumers;
 *  - F: T5 >=12px uppercase/tracking label normalisation.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  MD_TABLE_SEPARATOR,
  parseMarkdownTableBlock,
  splitBlogBlocks,
} from "../src/utils/blogBody";
import { BLOG_DATA, DESTINATIONS_DATA as EN_DESTINATIONS_DATA, VISA_DATA } from "../src/constants";
import { BLOG_BODY } from "../src/data/blogContent";
import { BENGALI_VISA_DETAILS } from "../src/data/bengaliVisaDetails";
import { getVisaDeadlineFact } from "../src/utils/visaDeadlines";
import { TRIP_COSTS_DATA } from "../src/data/tripCosts";
import { getLocalizedBlogs, getLocalizedHajjFaqs } from "../src/data/bengaliContent";
import BlogPostRouteView from "../src/routes/BlogPostRouteView";
import DestinationsRouteView from "../src/routes/DestinationsRouteView";
import ToolsRouteView from "../src/routes/ToolsRouteView";
import CostsRouteView from "../src/routes/CostsRouteView";
import { ExperiencesPage } from "../src/components/ExperiencesPage";
import { CostPlanningHub } from "../src/components/CostPlanningGuide";

const ROOT = new URL("../", import.meta.url);
const readSource = (relative: string) => fs.readFileSync(new URL(relative, ROOT), "utf8");

let passed = 0;
const failures: string[] = [];
function test(name: string, run: () => void) {
  try {
    run();
    passed += 1;
    console.log(`PASS ${name}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    failures.push(`${name}: ${message}`);
    console.error(`FAIL ${name}\n  ${message}`);
  }
}

function renderBlog(parameterId: string, isBn: boolean, contentOverride?: Record<string, string>) {
  const locale = isBn ? "bn" : "en";
  const posts = contentOverride
    ? Object.entries(contentOverride).map(([slug, content]) => ({
        slug,
        title: "Phase 3 test guide",
        category: "Travel Tips",
        author: "URAL Editorial Team",
        date: "2026-12-27",
        updatedAt: "2026-12-27",
        content,
        references: [{ name: "Example source", url: "https://example.com/source" }],
        internalLinks: [],
      }))
    : getLocalizedBlogs(locale);
  const blogBodies: Record<string, string> = {};
  if (contentOverride) Object.assign(blogBodies, contentOverride);
  else blogBodies[parameterId] = (isBn ? posts.find((p) => p.slug === parameterId)?.content : BLOG_BODY[parameterId]) ?? "";
  return renderToStaticMarkup(
    React.createElement(BlogPostRouteView as any, {
      context: {
        AuthorBioCard: () => null,
        blogBodies,
        getBlogAeoSnippet50Words: (_slug: string, _isBn: boolean, fallback: string) => fallback,
        getBlogCoverImage: () => "/assets/images/madinah_green_dome_1790484369923-1200.webp",
        getLocalizedRouteHref: (path: string) => (isBn ? `/bn${path}` : path),
        isBn,
        isLanding: false,
        lang: locale,
        localizedBlogs: posts.map((entry) =>
          !contentOverride && entry.slug === parameterId
            ? { ...entry, content: blogBodies[parameterId] ?? entry.content }
            : entry,
        ),
        localizedHajjFaqs: getLocalizedHajjFaqs(locale),
        navigateTo: () => {},
        parameterId,
        section: "blog",
        setAffiliateToast: () => {},
      },
    }),
  );
}

// ---------------------------------------------------------------------------
// A. Shared blog-body parser and primitives
// ---------------------------------------------------------------------------

test("blogBody parser: markdown pipe tables parse into header + rows; prose returns null", () => {
  assert.ok(MD_TABLE_SEPARATOR instanceof RegExp);
  const table = parseMarkdownTableBlock("| Item | Cost |\n| --- | ---: |\n| Flight | BDT 10 |\n| Hotel | BDT 5 |");
  assert.deepEqual(table, {
    header: ["Item", "Cost"],
    rows: [
      ["Flight", "BDT 10"],
      ["Hotel", "BDT 5"],
    ],
  });
  assert.equal(parseMarkdownTableBlock("Just a paragraph with | pipes | inside"), null);
  assert.equal(parseMarkdownTableBlock("| one line |"), null);
});

test("blogBody parser: splitBlogBlocks normalises CRLF and blank lines", () => {
  assert.deepEqual(splitBlogBlocks("One\r\n\r\nTwo\n\n\nThree"), ["One", "Two", "Three"]);
  assert.deepEqual(splitBlogBlocks(""), []);
});

for (const isBn of [false, true]) {
  const locale = isBn ? "bn" : "en";
  test(`${locale}: blog FAQ renders as the shared Accordion with details/summary`, () => {
    const html = renderBlog("umrah-hajj-guide-bangladesh-nusuk-bdt-cost", isBn);
    assert.ok(html.includes('id="blog-article-faq-heading"'));
    assert.ok(html.includes('class="ural-accordion'));
    assert.ok(html.includes('class="ural-accordion__item"'));
    assert.ok(html.includes('class="ural-accordion__summary'));
    assert.equal([...html.matchAll(/class="ural-accordion__item"/g)].length, 5);
  });

  test(`${locale}: UmrahBudgetTable adopts DataTable (ural-table-wrap + ural-table)`, () => {
    const html = renderBlog("umrah-hajj-guide-bangladesh-nusuk-bdt-cost", isBn);
    assert.ok(html.includes("ural-table-wrap"));
    assert.ok(html.includes('class="ural-table"'));
    assert.ok(html.includes("<caption"));
    assert.ok(html.includes('scope="col"'));
    assert.ok(html.includes('scope="row"'));
    assert.ok(html.includes("BDT 1,16,000–1,32,000"));
    assert.ok(!html.includes("[[UMRAH_BUDGET_TABLE]]"));
    assert.equal([...html.matchAll(/<table\b/g)].length, 1);
  });
}

test("blog markdown table and inline links adopt DataTable and .ural-prose-link", () => {
  const content = [
    "## Plan the next step",
    "Read [the trip costs hub](/costs) and [the official source](https://example.com/source).",
    "| Item | Cost |\n| --- | --- |\n| Flight | **BDT 10** |\n| Hotel | BDT 5 |",
  ].join("\n\n");
  const html = renderBlog("phase3-test-guide", false, { "phase3-test-guide": content });
  assert.ok(html.includes("ural-table-wrap"));
  assert.ok(html.includes('class="ural-table"'));
  assert.ok(html.includes('scope="col"'));
  assert.ok(html.includes('scope="row"'));
  assert.ok(/<a[^>]*href="\/costs"[^>]*class="ural-prose-link[^"]*"/.test(html));
  assert.ok(/<a[^>]*href="https:\/\/example\.com\/source"[^>]*target="_blank"[^>]*class="ural-prose-link[^"]*"/.test(html));
});

test("prerender mirrors the blog primitives and shares the parser", () => {
  const prerender = readSource("scripts/prerender.ts");
  assert.ok(/from "\.\.\/src\/utils\/blogBody"/.test(prerender), "prerender must import the shared parser");
  assert.ok(prerender.includes("ural-accordion__item") && prerender.includes("ural-accordion__summary"));
  assert.ok(prerender.includes("ural-table-wrap") && prerender.includes("ural-table"));
  assert.ok(prerender.includes("ural-prose-link"));
});

// ---------------------------------------------------------------------------
// B. Door-page photo heroes
// ---------------------------------------------------------------------------

const HERO_IMAGES = {
  destinations: "ayutthaya_wat_phra_si_sanphet_chedis_1791427300000",
  experiences: "bangkok_wat_arun_chao_phraya_1790486821534",
  tools: "home_trip_budget",
  costs: "home_trip_budget",
};

test("destinations landing header uses the shared photo hero (Ayutthaya) and lazy directory cards", () => {
  const html = renderToStaticMarkup(
    React.createElement(DestinationsRouteView as any, {
      context: {
        isLanding: true,
        isBn: false,
        lang: "en",
        localizedDestinations: EN_DESTINATIONS_DATA,
        navigateTo: () => {},
        getLocalizedRouteHref: (path: string) => path,
      },
    }),
  );
  assert.ok(html.includes(HERO_IMAGES.destinations));
  assert.ok(html.includes('fetchPriority="high"'));
  assert.ok(html.includes("bg-brand-navy"));
  assert.ok(!html.includes("PLAN A TRIP FROM BANGLADESH"));
});

test("experiences hub hero carries the Wat Arun photo layer with high fetch priority", () => {
  const html = renderToStaticMarkup(React.createElement(ExperiencesPage, { lang: "en", onNavigate: () => {} }));
  assert.ok(html.includes(HERO_IMAGES.experiences));
  assert.ok(html.includes('fetchPriority="high"'));
  assert.ok(/bg-gradient-to-|from-brand-navy/.test(html));
});

test("tools hub uses the shared photo hero; tool sub-pages keep their text header", () => {
  const stub = () => null;
  const baseContext = {
    InteractiveTools: stub,
    TravelpayoutsCustomWidget: stub,
    TravelpayoutsEmbed: stub,
    TravelpayoutsOnboarding: stub,
    TravelpayoutsWidgetSkeleton: stub,
    areTpScriptsReady: false,
    isAdmin: false,
    isBn: false,
    lang: "en",
    section: "tools",
    setAreTpScriptsReady: () => {},
  };
  const hubHtml = renderToStaticMarkup(
    React.createElement(ToolsRouteView as any, { context: { ...baseContext, parameterId: undefined } }),
  );
  assert.ok(hubHtml.includes(HERO_IMAGES.tools));
  assert.ok(hubHtml.includes('fetchPriority="high"'));
  assert.ok(hubHtml.includes("A calculator, notebook and coins on a wooden desk."));

  const subHtml = renderToStaticMarkup(
    React.createElement(ToolsRouteView as any, { context: { ...baseContext, parameterId: "budget-calculator" } }),
  );
  assert.ok(!subHtml.includes("fetchPriority=\"high\""));
});

test("costs hub uses the shared photo hero (home_trip_budget)", () => {
  const html = renderToStaticMarkup(React.createElement(CostPlanningHub, { costs: TRIP_COSTS_DATA, isBn: false }));
  assert.ok(html.includes(HERO_IMAGES.costs));
  assert.ok(html.includes('fetchPriority="high"'));
  assert.ok(html.includes("A calculator, notebook and coins on a wooden desk."));
});

test("CostsRouteView keeps the hub (and its hero) on /costs after hydration despite the fallback parameter id", () => {
  const html = renderToStaticMarkup(
    React.createElement(CostsRouteView as any, {
      context: { isBn: false, isLanding: true, localizedCosts: TRIP_COSTS_DATA, parameterId: "nepal-costs" },
    }),
  );
  assert.ok(html.includes(HERO_IMAGES.costs), "hydrated /costs must render the hub hero image");
  assert.ok(html.includes('fetchPriority="high"'), "hydrated /costs hero keeps high fetch priority");
  assert.ok(html.includes("Trip Budget Guides"), "hydrated /costs must render the hub, not the Nepal guide");
  assert.ok(!html.includes("Nepal Trip Budget Planning"), "hydrated /costs must not fall through to the Nepal guide");
  assert.ok(
    /if\s*\(isLanding \|\| !activeCost\)/.test(readSource("src/routes/CostsRouteView.tsx")),
    "CostsRouteView must keep the hub when isLanding is true",
  );
});

test("prerender gives all four door hubs a hero LCP image preload and renders the same hero into saved HTML", () => {
  const prerender = readSource("scripts/prerender.ts");
  const heroes = readSource("src/data/doorPageHeroes.ts");
  for (const key of ["destinations", "experiences", "tools", "costs"] as const) {
    assert.ok(heroes.includes(HERO_IMAGES[key]), `doorPageHeroes missing ${key} image ${HERO_IMAGES[key]}`);
  }
  assert.ok(prerender.includes("EditorialPageHero"), "prerender must render EditorialPageHero for the saved door hubs");
  // The AVIF preload is derived from lcpImageUrl, so each hub route needs the field.
  const routeBlocks: Array<[string, string]> = [
    ['routePath: "/destinations"', "DOOR_PAGE_HEROES.destinations.src"],
    ['routePath: "/costs"', "DOOR_PAGE_HEROES.costs.src"],
    ['routePath: "/experiences"', "DOOR_PAGE_HEROES.experiences.src"],
    ['routePath: "/tools"', "DOOR_PAGE_HEROES.tools.src"],
  ];
  for (const [marker, reference] of routeBlocks) {
    const start = prerender.indexOf(marker);
    assert.ok(start >= 0, `missing route block ${marker}`);
    const block = prerender.slice(start, start + 1400);
    assert.ok(/lcpImageUrl:/.test(block), `${marker} lacks lcpImageUrl`);
    assert.ok(block.includes(reference), `${marker} lcpImageUrl does not use ${reference}`);
    assert.ok(/lcpImageSizes:/.test(block), `${marker} lacks lcpImageSizes`);
  }
});

// ---------------------------------------------------------------------------
// C. Cost-ledger styling for the two calculators
// ---------------------------------------------------------------------------

test("ui.css carries the shared ledger helpers", () => {
  const uiCss = readSource("src/styles/ui.css");
  for (const cls of [".ural-ledger", ".ural-ledger__figure", ".ural-ledger__value", ".ural-ledger__row", ".ural-ledger__total"]) {
    assert.ok(uiCss.includes(cls), `ui.css missing ${cls}`);
  }
  assert.ok(/\.ural-ledger__figure[\s\S]*?font-family:\s*var\(--font-mono\)/.test(uiCss));
});

test("TripCostEstimator result and breakdown adopt the ledger classes without losing data hooks", () => {
  const source = readSource("src/components/TripCostEstimator.tsx");
  assert.ok(source.includes("ural-ledger"));
  assert.ok(source.includes("ural-ledger__figure"));
  assert.ok(source.includes("ural-ledger__row"));
  assert.ok(source.includes("ural-ledger__value"));
  assert.ok(source.includes("ural-ledger__total"));
  assert.ok(source.includes("data-trip-estimate-total"));
  assert.ok(source.includes("data-trip-estimate-source"));
  assert.ok(!/underline underline-offset-/.test(source), "estimator prose links use .ural-prose-link");
});

test("UmrahBudgetCalculator result card adopts the ledger classes and keeps its total marker", () => {
  const source = readSource("src/components/UmrahBudgetCalculator.tsx");
  assert.ok(source.includes("ural-ledger"));
  assert.ok(source.includes("ural-ledger__figure"));
  assert.ok(source.includes('data-umrah-budget-total="true"'));
});

// ---------------------------------------------------------------------------
// D. Card clamps (title + excerpt two-line clamp, DESIGN.md -> Cards)
// ---------------------------------------------------------------------------

const CLAMP_CARDS: Array<[string, string, string]> = [
  ["src/components/VisaDirectoryCards.tsx", "ural-card-title", "<p"],
  ["src/components/HotelDirectoryCards.tsx", "ural-card-title", "<p"],
  ["src/components/EditorialCard.tsx", "font-serif text-lg", "<p"],
  ["src/routes/BlogIndexRouteView.tsx", "ural-card-title", "<p"],
  ["src/routes/DestinationsRouteView.tsx", "font-serif text-xl", "<p"],
];

for (const [file, titleNeedle, excerptTag] of CLAMP_CARDS) {
  test(`${file}: card title and excerpt clamp to two lines`, () => {
    const source = readSource(file);
    const titleMatch = source.match(new RegExp(`<(?:h2|h3)[^>]*className="([^"]*${titleNeedle}[^"]*)"`));
    assert.ok(titleMatch, `${file}: title heading with ${titleNeedle} not found`);
    assert.ok(/\bline-clamp-2\b/.test(titleMatch![1]), `${file}: title is not clamped to two lines`);
    const excerptMatches = [...source.matchAll(new RegExp(`${excerptTag}[^>]*className="([^"]*)"`, "g"))];
    assert.ok(
      excerptMatches.some((match) => /\bline-clamp-2\b/.test(match[1])),
      `${file}: no excerpt paragraph clamped to two lines`,
    );
  });
}

// ---------------------------------------------------------------------------
// E. Red refinement: sourced deadline and neutral form feedback
// ---------------------------------------------------------------------------

test("Maldives Deadline Strip reuses only its existing localized Traveller Declaration fact", () => {
  const visa = VISA_DATA.find((entry) => entry.id === "maldives-visa")!;
  const fact = getVisaDeadlineFact(visa)!;
  assert.ok(fact, "Maldives has a Traveller Declaration fact");
  assert.equal(fact.label, "Traveller Declaration");
  const bengaliVisa = { ...visa, ...BENGALI_VISA_DETAILS["maldives-visa"] };
  assert.equal(getVisaDeadlineFact(bengaliVisa)?.value, "আগমনের আগে ৯৬ ঘণ্টার মধ্যে free IMUGA submission");
  assert.equal(getVisaDeadlineFact(VISA_DATA.find((entry) => entry.id === "dubai-visa")!), undefined, "other visas stay unchanged");
});

test("no legacy checked red utility was reintroduced into source", () => {
  const checkedRed = /(?:^|["'`\s])(?:[\w-]*:)?(?:(?:text|decoration|outline)-brand-red|(?:text|bg|border|fill|stroke|decoration|outline)-red-\d)(?:\b|-)/;
  for (const file of listSourceFiles("src")) {
    assert.equal(checkedRed.test(readSource(file)), false, `${file}: red text/decoration or legacy red utility`);
  }
  assert.equal(checkedRed.test(readSource("scripts/prerender.ts")), false, "prerender: red text/decoration or legacy red utility");
});

// ---------------------------------------------------------------------------
// F. Section rhythm
// ---------------------------------------------------------------------------

test("index.css defines section-rhythm utilities that consume the three tokens", () => {
  const css = readSource("src/index.css");
  assert.ok(/\.ural-section-py\s*\{\s*padding-block:\s*var\(--section-py\);/.test(css), "missing .ural-section-py");
  assert.ok(/\.ural-section-py-sm\s*\{\s*padding-block:\s*var\(--section-py-sm\);/.test(css), "missing .ural-section-py-sm");
  assert.ok(/\.ural-section-py-lg\s*\{\s*padding-block:\s*var\(--section-py-lg\);/.test(css), "missing .ural-section-py-lg");
  assert.ok(!css.includes("today these tokens have no consumers"), "stale zero-consumers comment remains");
});

test("section-rhythm utilities are adopted by the page frame, door pages, guides and home", () => {
  const app = readSource("src/App.tsx");
  assert.ok(/<main[^>]*ural-section-py-sm/.test(app), "outer main uses the sm rhythm token");
  assert.ok(!app.includes("py-10 sm:py-12"), "outer main no longer invents its own padding");
  assert.ok(/className="[^"]*ural-section-py/.test(app), "home uses a section rhythm utility");
  assert.ok(readSource("src/components/HomeEditorialCardsSection.tsx").includes("ural-section-py"), "home editorial section");
  for (const file of [
    "src/routes/DestinationsRouteView.tsx",
    "src/components/ExperiencesPage.tsx",
    "src/routes/ToolsRouteView.tsx",
    "src/components/CostPlanningGuide.tsx",
  ]) {
    assert.ok(readSource(file).includes("ural-section-py"), `${file} must adopt section rhythm`);
  }
});

// ---------------------------------------------------------------------------
// G. T5 label normalisation (>=12px uppercase/tracking labels)
// ---------------------------------------------------------------------------

const T5_ALLOWLIST = new Set([
  "src/components/DesignCatalogue.tsx",
  "src/components/AeoInspector.tsx",
  "src/components/TravelpayoutsOnboarding.tsx",
  "src/components/EditorialPageHero.tsx",
  "src/components/HotelHero.tsx",
  "src/components/QuickAnswer.tsx",
]);

function listSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(new URL(`${dir}/`, ROOT), { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) {
      if (rel === "src/components/ui") continue;
      out.push(...listSourceFiles(rel));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      out.push(rel);
    }
  }
  return out;
}

test("no non-allowlisted source file carries uppercase or wide/tight tracking utilities", () => {
  const offenders: string[] = [];
  for (const file of listSourceFiles("src")) {
    if (T5_ALLOWLIST.has(file)) continue;
    const text = readSource(file);
    text.split(/\r?\n/).forEach((line, index) => {
      if (/\buppercase\b|tracking-(wide|wider|widest|\[)/.test(line)) {
        offenders.push(`${file}:${index + 1}: ${line.trim().slice(0, 120)}`);
      }
    });
  }
  assert.deepEqual(offenders, [], `non-allowlisted uppercase/tracking utilities:\n${offenders.join("\n")}`);
});

test("allowlisted page eyebrows and catalogue samples keep their single uppercase label role", () => {
  assert.ok(readSource("src/components/EditorialPageHero.tsx").includes("uppercase"));
  assert.ok(readSource("src/components/HotelHero.tsx").includes("uppercase"));
  assert.ok(readSource("src/components/QuickAnswer.tsx").includes("uppercase"));
  assert.ok(readSource("src/components/DesignCatalogue.tsx").includes("uppercase"));
  const css = readSource("src/index.css");
  assert.ok(/\.section-eyebrow\s*\{[\s\S]*?text-transform:\s*uppercase;[\s\S]*?\}/.test(css), "section-eyebrow remains the one tracked CSS label");
});

test("CSS-only labels are normalised to sentence case with tracking 0", () => {
  const indexCss = readSource("src/index.css");
  assert.equal((indexCss.match(/text-transform:\s*uppercase/g) ?? []).length, 1, "only .section-eyebrow keeps text-transform: uppercase");
  assert.ok(/\.eyebrow-badge\s*\{[\s\S]*?font-size:\s*12px;[\s\S]*?letter-spacing:\s*0;[\s\S]*?text-transform:\s*none;/.test(indexCss));
  assert.ok(/\.ural-mega-column h3, \.ural-drawer-group h3 \{[^}]*letter-spacing: 0; text-transform: none;/.test(indexCss));
  const hotelCss = readSource("src/styles/hotel-partner.css");
  assert.ok(!/text-transform:\s*uppercase/.test(hotelCss), "hotel-partner.css drops uppercase labels");
  const marquee = readSource("src/components/PartnerLogoMarquee.tsx");
  assert.ok(/\.partner-marquee__eyebrow\s*\{[\s\S]*?font:\s*600 12px\/1\.35 Inter/.test(marquee));
  assert.ok(!/\.partner-marquee__eyebrow\s*\{[\s\S]*?text-transform/.test(marquee));
});

const T5_LABEL_FIXES: Array<[string, string, string]> = [
  ["src/components/BlogArticleHeader.tsx", '"UPDATED"', '"Updated"'],
  ["src/components/BlogArticleHeader.tsx", '"PUBLISHED"', '"Published"'],
  ["src/components/CityDestinationLanding.tsx", "FLIGHT PLANNING FROM THE UK", "Flight planning from the UK"],
  ["src/components/GlobalAttractionsHub.tsx", "1. SELECT YOUR CITY HUB", "1. Select your city hub"],
  ["src/components/KKdayPromoBanner.tsx", "OFFICIAL TRAVEL PARTNER", "Official travel partner"],
  ["src/components/AttractionDetailPage.tsx", "OFFICIAL TICKET & PASS", "Official ticket & pass"],
  ["src/components/KlookHotelSpotlight.tsx", "PARTNER HOTEL COLLECTION", "Partner hotel collection"],
  ["src/components/KlookHotelSpotlight.tsx", "OPENS IN A NEW TAB", "Opens in a new tab"],
  ["src/components/FlightsIndex.tsx", "FLIGHT GUIDES FROM DHAKA", "Flight guides from Dhaka"],
  ["src/components/SitemapPage.tsx", "INTERACTIVE PRE-FLIGHT VERIFICATION", "Interactive pre-flight verification"],
  ["src/components/SitemapPage.tsx", "COMPLETE CRAWLABLE DIRECTORY", "Complete crawlable directory"],
  ["src/routes/ContactRouteView.tsx", "DIRECT DIAL DESK", "Direct dial desk"],
  ["src/routes/ContactRouteView.tsx", "OFFICIAL SUPPORT EMAIL", "Official support email"],
  ["src/routes/DestinationsRouteView.tsx", "OUTBOUND ROUTE SUITES:", "Outbound route suites:"],
  ["src/routes/FlightsRouteView.tsx", "FLIGHT ROUTE GUIDE", "Flight route guide"],
  ["src/routes/FlightsRouteView.tsx", "SELECT FLIGHT ROUTE:", "Select flight route:"],
  ["src/routes/HotelsRouteView.tsx", "STAY A LITTLE SMARTER", "Stay a little smarter"],
  ["src/routes/HotelsRouteView.tsx", "CITY STAY GUIDE", "City stay guide"],
  ["src/routes/HotelsRouteView.tsx", "THE STAY DIRECTORY", "The stay directory"],
  ["src/routes/HotelsRouteView.tsx", "FLIGHT ROUTING & ENTRY DETAILS:", "Flight routing & entry details:"],
  ["src/routes/VisaRouteView.tsx", "FOR BANGLADESHI PASSPORT HOLDERS", "For Bangladeshi passport holders"],
  ["src/routes/VisaRouteView.tsx", "ENTRY GUIDANCE FOR BANGLADESHI CITIZENS", "Entry guidance for Bangladeshi citizens"],
  ["src/routes/VisaRouteView.tsx", "THE VISA DIRECTORY", "The visa directory"],
  ["src/data/evisaProgram.ts", "PAID APPLICATION SERVICE", "Paid application service"],
];

test("literal ALL-CAPS English labels are converted to sentence case", () => {
  for (const [file, oldLabel, newLabel] of T5_LABEL_FIXES) {
    const source = readSource(file);
    assert.ok(source.includes(newLabel), `${file}: missing sentence-case label ${newLabel}`);
    assert.ok(!source.includes(oldLabel), `${file}: ALL-CAPS label ${oldLabel} remains`);
  }
});

// ---------------------------------------------------------------------------
// G. Blog inline-figure EN/BN parity
// ---------------------------------------------------------------------------

test("every [[figure]] marker has a localized inlineFigure and both locales keep the marker", async () => {
  const { SCHEDULED_BLOG_DATA } = await import("../src/data/scheduledBlogPosts.generated");
  const { SCHEDULED_BLOG_BODY } = await import("../src/data/scheduledBlogBodies.generated");
  const { BENGALI_BLOG_OVERRIDES } = await import("../src/data/bengaliContent");
  const all = [...BLOG_DATA, ...SCHEDULED_BLOG_DATA];
  const figurePosts = all.filter((post: any) => post.inlineFigure);
  assert.ok(figurePosts.length > 0, "expected at least one blog inlineFigure");
  for (const post of figurePosts) {
    const enBody = BLOG_BODY[post.slug] ?? SCHEDULED_BLOG_BODY[post.slug] ?? post.content ?? "";
    const bnBody = (BENGALI_BLOG_OVERRIDES as any)[post.slug]?.content ?? "";
    assert.ok(enBody.includes("[[figure]]"), `${post.slug}: EN body missing [[figure]] marker`);
    assert.ok(bnBody.includes("[[figure]]"), `${post.slug}: BN body missing [[figure]] marker`);
    const fig = post.inlineFigure!;
    assert.ok(fig.imageSrc && fig.altEn && fig.altBn && fig.captionEn && fig.captionBn, `${post.slug}: inlineFigure lacks a localized field`);
  }
});

// The three longest guides carry no inlineFigure data and no marker; adding
// figures there would be new image/caption copy, which the Phase 3 task does
// not authorise. The parity invariant above guards every figure that exists.

console.log(`\n${passed} Phase 3 checks passed; ${failures.length} failed.`);
if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
