/**
 * Phase 2/3 surface adoption tests (docs/design/12-design-system-code-layer.md §4 item 2).
 *
 * Covers the concrete PR 3 surfaces:
 *  - FilterTabs adopted on /blog, both /experiences strips and Travel Essentials,
 *    with valid ids, matching aria-controls and tabpanel wrappers;
 *  - CheckedStamp adopted on guides with a real updatedAt and reference count;
 *  - Header demotion of Email Updates, 40px utility row, mobile single row and
 *    the >120px scroll shrink;
 *  - Compact mobile consent sheet and the 44px WhatsApp launcher hidden while
 *    consent is open.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Window } from "happy-dom";

const win = new Window({ url: "https://uraltravel.co.uk/" });
const scope = globalThis as unknown as Record<string, unknown>;
scope.window = win;
scope.document = win.document;
for (const name of [
  "HTMLElement",
  "HTMLInputElement",
  "Element",
  "Node",
  "Event",
  "CustomEvent",
  "MutationObserver",
  "localStorage",
]) {
  scope[name] = (win as unknown as Record<string, unknown>)[name];
}
scope.IS_REACT_ACT_ENVIRONMENT = true;
Object.defineProperty(win, "innerWidth", { value: 1280, writable: true });
Object.defineProperty(win, "scrollY", { value: 0, writable: true, configurable: true });
// happy-dom has no layout. Only visibility measurement and inert browser
// effects are supplied; DOM, events and React state remain real.
win.HTMLElement.prototype.getClientRects = function () {
  return this.closest("[hidden]") ? [] : [{ width: 44, height: 44 }];
} as unknown as typeof win.HTMLElement.prototype.getClientRects;
win.HTMLElement.prototype.scrollIntoView = function () {} as unknown as typeof win.HTMLElement.prototype.scrollIntoView;
(win as unknown as { scrollTo: () => void }).scrollTo = () => {};
(win as unknown as { matchMedia: (query: string) => unknown }).matchMedia = (query: string) => ({
  matches: false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
  dispatchEvent() { return false; },
});
class InertResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
scope.ResizeObserver = InertResizeObserver;
(win as unknown as { ResizeObserver: typeof InertResizeObserver }).ResizeObserver = InertResizeObserver;

const React = await import("react");
const { createRoot } = await import("react-dom/client");
const { renderToStaticMarkup } = await import("react-dom/server");
const { default: BlogIndexRouteView } = await import("../src/routes/BlogIndexRouteView");
const { ExperiencesPage } = await import("../src/components/ExperiencesPage");
const { TravelEssentials } = await import("../src/components/TravelEssentials");
const { BlogArticleHeader } = await import("../src/components/BlogArticleHeader");
const { CostPlanningGuide } = await import("../src/components/CostPlanningGuide");
const { SiteHeader } = await import("../src/components/SiteHeader");
const { default: ConsentBanner } = await import("../src/components/ConsentBanner");
const { WhatsAppSupport } = await import("../src/components/WhatsAppSupport");
const { BLOG_CATEGORY_TABS } = await import("../src/utils/blogCategories");
const { NAVIGATION_RECORDS } = await import("../src/data/navigation");
const { buildNavigation, navigationHref } = await import("../src/utils/navigation");

const IMAGE = "/img/home_visa_checklist-1200.webp";
const VALID_ID = /^[A-Za-z][A-Za-z0-9_-]*$/;

let passed = 0;
const failures: string[] = [];
async function test(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    passed += 1;
    console.log(`PASS ${name}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    failures.push(`${name}: ${message}`);
    console.error(`FAIL ${name}\n  ${message}`);
  }
}
function parse(markup: string) {
  const host = document.createElement("div");
  host.innerHTML = markup;
  return host;
}
const settle = async () => {
  await React.act(async () => {
    await new Promise((resolve) => win.setTimeout(resolve, 35));
  });
};
async function mount(element: React.ReactElement) {
  const host = document.createElement("div");
  document.body.appendChild(host);
  const root = createRoot(host);
  await React.act(async () => { root.render(element); });
  return {
    host,
    root,
    rerender: async (next: React.ReactElement) => { await React.act(async () => { root.render(next); }); },
    unmount: async () => {
      await React.act(async () => { root.unmount(); });
      host.remove();
    },
  };
}
async function click(element: Element) {
  await React.act(async () => {
    element.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true, button: 0 }) as unknown as Event);
  });
}

function assertTabContract(host: ParentNode, options: { idPrefix?: string } = {}) {
  const panels = [...host.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  assert.ok(panels.length >= 1, "a role=tabpanel element must exist");
  for (const panel of panels) {
    assert.equal(panel.getAttribute("tabindex"), "0", "tabpanel must be focusable (tabindex=0)");
  }
  const tabs = [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  assert.ok(tabs.length > 0, "tabs must be rendered");
  const ids = tabs.map((tab) => tab.id);
  assert.equal(new Set(ids).size, ids.length, `duplicate tab ids: ${ids.join(", ")}`);
  for (const tab of tabs) {
    assert.match(tab.id, VALID_ID, `tab id must be a clean HTML id without whitespace: ${tab.id}`);
    if (options.idPrefix) assert.ok(tab.id.startsWith(options.idPrefix), `tab id ${tab.id} must start with ${options.idPrefix}`);
    const controls = tab.getAttribute("aria-controls");
    assert.ok(controls, `tab ${tab.id} needs aria-controls`);
    const panel = host.querySelector<HTMLElement>(`[id="${controls}"]`);
    assert.ok(panel, `aria-controls="${controls}" must resolve to a panel`);
    assert.equal(panel!.getAttribute("role"), "tabpanel", `#${controls} must be role=tabpanel`);
    assert.equal(panel!.getAttribute("tabindex"), "0", `#${controls} must be tabindex=0`);
    assert.ok(tab.closest(".ural-filter-tabs"), `tab ${tab.id} must come from the shared FilterTabs primitive`);
  }
  return { tabs, panels };
}

// ── T1. FilterTabs adoption ─────────────────────────────────────────────────

function renderBlogIndex(lang: "en" | "bn") {
  const isBn = lang === "bn";
  const context: Record<string, unknown> = {
    BLOG_DATA: [],
    localizedBlogs: [],
    blogCategoryFilter: "all",
    blogSearchQuery: "",
    isAdmin: false,
    isBn,
    isLanding: false,
    lang,
    section: "blog",
    setBlogCategoryFilter: () => {},
    setBlogSearchQuery: () => {},
    getLocalizedRouteHref: (path: string) => (isBn ? `/bn${path}` : path),
    getBlogAeoSnippet50Words: () => "Snippet",
    getBlogCoverImage: () => IMAGE,
    navigateTo: () => {},
    blogHeroBannerImg: IMAGE,
    localizedHajjFaqs: [],
    TravelEssentials: () => React.createElement("div", { "data-stub-essentials": "true" }),
    TravelpayoutsEmbed: () => React.createElement("div", { "data-stub-embed": "true" }),
    TravelpayoutsWidgetSkeleton: () => React.createElement("div", { "data-stub-skeleton": "true" }),
    areTpScriptsReady: false,
    TopicalAuthorityBlueprint: () => null,
  };
  return renderToStaticMarkup(React.createElement(BlogIndexRouteView, { context }));
}

for (const lang of ["en", "bn"] as const) {
  await test(`Blog index (${lang}) uses FilterTabs for all ${BLOG_CATEGORY_TABS.length} tabs with a matching tabpanel`, () => {
    const markup = renderBlogIndex(lang);
    const host = parse(markup);
    assert.equal(host.querySelectorAll(".ural-filter-tabs").length, 1, "exactly one shared FilterTabs strip");
    assert.equal(host.querySelectorAll('[role="tablist"]').length, 1, "exactly one tablist");
    const { tabs, panels } = assertTabContract(host);
    assert.equal(tabs.length, BLOG_CATEGORY_TABS.length, "every BLOG_CATEGORY_TABS entry is a tab");
    assert.equal(panels.length, 1, "one results tabpanel");
    assert.equal(tabs[0].getAttribute("aria-selected"), "true", "All Guides is active by default");
    const text = host.textContent ?? "";
    assert.ok(text.includes(lang === "bn" ? "সব গাইড" : "All Guides"), "All tab label is localised");
    assert.ok(text.includes(lang === "bn" ? "হজ্জ ও ওমরাহ" : "Hajj & Umrah"), "category tab label is localised");
    assert.ok(tabs.every((tab) => tab.getAttribute("aria-controls") === panels[0].id), "every tab controls the results panel");
    const activeTab = tabs.find((tab) => tab.getAttribute("aria-selected") === "true")!;
    assert.equal(activeTab.tabIndex, 0, "roving tabindex keeps the active tab reachable");
    assert.ok(tabs.filter((tab) => tab !== activeTab).every((tab) => tab.tabIndex === -1), "inactive tabs are out of the tab order");
  });
}

for (const lang of ["en", "bn"] as const) {
  await test(`Experiences (${lang}) uses FilterTabs for the region and city strips with a shared results tabpanel`, () => {
    const markup = renderToStaticMarkup(
      React.createElement(ExperiencesPage, { lang, onNavigate: () => {} }),
    );
    const host = parse(markup);
    assert.equal(host.querySelectorAll(".ural-filter-tabs").length, 2, "two shared FilterTabs strips");
    const tablists = [...host.querySelectorAll('[role="tablist"]')];
    assert.equal(tablists.length, 2, "two tablists");
    const regionTabs = [...tablists[0].querySelectorAll('[role="tab"]')];
    const cityTabs = [...tablists[1].querySelectorAll('[role="tab"]')];
    assert.equal(regionTabs.length, 3, "All / Europe / Asia region tabs");
    assert.equal(cityTabs.length, 8, "All Cities + 7 city hubs");
    const { tabs, panels } = assertTabContract(host);
    assert.equal(tabs.length, 11);
    assert.equal(panels.length, 1, "one shared results panel");
    assert.ok(tabs.every((tab) => tab.getAttribute("aria-controls") === panels[0].id));
    const text = host.textContent ?? "";
    assert.ok(text.includes(lang === "bn" ? "সব গ্লোবাল হাব" : "All Global Hubs"));
    assert.ok(text.includes(lang === "bn" ? "সব শহর" : "All Cities"));
    assert.ok(text.includes("Paris"));
    assert.equal(regionTabs[0].getAttribute("aria-selected"), "true");
    assert.equal(cityTabs[0].getAttribute("aria-selected"), "true");
  });
}

await test("Experiences region tab click navigates and updates the active tab", async () => {
  const visits: string[] = [];
  const mounted = await mount(
    React.createElement(ExperiencesPage, { lang: "en", onNavigate: (path: string) => visits.push(path) }),
  );
  try {
    const tablists = [...mounted.host.querySelectorAll('[role="tablist"]')];
    const asia = [...tablists[0].querySelectorAll<HTMLButtonElement>('[role="tab"]')].find((tab) =>
      (tab.textContent ?? "").includes("Asia & Middle East"),
    );
    assert.ok(asia, "Asia region tab exists");
    await click(asia!);
    assert.deepEqual(visits, ["/experiences/asia"], "region tab navigates to the clean region route");
    assert.equal(asia!.getAttribute("aria-selected"), "true", "clicked region tab becomes active");
    const cityAll = [...tablists[1].querySelectorAll<HTMLButtonElement>('[role="tab"]')][0];
    assert.equal(cityAll.getAttribute("aria-selected"), "true", "changing region resets the city filter");
  } finally {
    await mounted.unmount();
  }
});

for (const lang of ["en", "bn"] as const) {
  await test(`Travel Essentials (${lang}) uses FilterTabs for its four categories with a matching tabpanel`, () => {
    const markup = renderToStaticMarkup(
      React.createElement(TravelEssentials, { country: "Thailand", lang }),
    );
    const host = parse(markup);
    assert.equal(host.querySelectorAll(".ural-filter-tabs").length, 1);
    const { tabs, panels } = assertTabContract(host);
    assert.equal(tabs.length, 4);
    assert.equal(panels.length, 1);
    const labels = tabs.map((tab) => (tab.textContent ?? "").trim());
    if (lang === "en") {
      assert.deepEqual(labels, ["Airport Pickups", "Tours & Passes", "Travel eSIM", "Car Rental"]);
    } else {
      assert.ok(labels[0].includes("Airport Transfer"));
      assert.ok(labels[2].includes("Travel eSIM"));
    }
    assert.equal(tabs[0].getAttribute("aria-selected"), "true");
  });
}

await test("Travel Essentials tab click switches the active tab and panel content", async () => {
  const mounted = await mount(
    React.createElement(TravelEssentials, { country: "Thailand", lang: "en" }),
  );
  try {
    const tabs = [...mounted.host.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const esim = tabs.find((tab) => (tab.textContent ?? "").includes("Travel eSIM"))!;
    await click(esim);
    assert.equal(esim.getAttribute("aria-selected"), "true");
    assert.equal(tabs[0].getAttribute("aria-selected"), "false");
    const panel = mounted.host.querySelector('[role="tabpanel"]')!;
    assert.ok((panel.textContent ?? "").includes("Digital Travel eSIM"), "panel shows the eSIM tab content");
  } finally {
    await mounted.unmount();
  }
});

await test("Two Travel Essentials instances on one page never share tab or panel ids", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      React.Fragment,
      null,
      React.createElement(TravelEssentials, { country: "Thailand", lang: "en" }),
      React.createElement(TravelEssentials, { country: "Nepal", lang: "en", defaultTab: "esim" }),
    ),
  );
  const host = parse(markup);
  const tabs = [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...host.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  assert.equal(tabs.length, 8);
  assert.equal(panels.length, 2);
  const ids = [...tabs.map((tab) => tab.id), ...panels.map((panel) => panel.id)];
  assert.equal(new Set(ids).size, ids.length, `duplicate ids across instances: ${ids.join(", ")}`);
  for (const tab of tabs) {
    const panel = host.querySelector(`[id="${tab.getAttribute("aria-controls")}"]`);
    assert.ok(panel, `tab ${tab.id} controls an existing panel`);
  }
});

// ── T2. CheckedStamp adoption ───────────────────────────────────────────────

const refs = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    name: `Source ${index + 1}`,
    nameBn: `সূত্র ${index + 1}`,
    url: `https://example.com/source-${index + 1}`,
  }));

function renderBlogHeader(overrides: Record<string, unknown> = {}) {
  const post = {
    id: 1,
    slug: "test-guide",
    title: "Test Guide",
    summary: "A plain summary for the guide.",
    category: "Travel Tips",
    date: "2026-01-01",
    updatedAt: "2026-11-12",
    readTime: "5 min",
    author: "URAL Desk",
    references: refs(3),
    ...overrides,
  } as any;
  const locale: "en" | "bn" = overrides.locale === "bn" ? "bn" : "en";
  return renderToStaticMarkup(
    React.createElement(BlogArticleHeader, {
      post,
      canonicalPost: post,
      locale,
      coverImage: IMAGE,
    }),
  );
}

await test("Blog header renders the Checked Stamp after QuickAnswer from real updatedAt + reference count", () => {
  const markup = renderBlogHeader();
  assert.ok(markup.includes("Checked 12 November 2026 · 3 sources"), "stamp shows the real date and count");
  assert.ok(markup.includes('href="#article-reference-links-heading"'), "stamp links to the reference list");
  const quickAnswerAt = markup.indexOf('id="article-quick-answer"');
  const stampAt = markup.indexOf('href="#article-reference-links-heading"');
  assert.ok(quickAnswerAt >= 0 && stampAt > quickAnswerAt, "stamp sits directly after the QuickAnswer");
});

await test("Blog header localises the Checked Stamp on Bengali guides", () => {
  const markup = renderBlogHeader({
    locale: "bn",
    title: "পরীক্ষামূলক গাইড",
    summary: "সংক্ষিপ্ত সারসংক্ষেপ।",
    category: "ভ্রমণ টিপস",
    author: "URAL ডেস্ক",
    references: refs(2),
  });
  assert.ok(markup.includes("যাচাই করা হয়েছে"), "Bengali verb");
  assert.ok(markup.includes("2টি সূত্র"), "Bengali source count uses the real count");
  assert.ok(markup.includes('href="#article-reference-links-heading"'));
});

await test("Blog header omits the Checked Stamp without a real date or without references", () => {
  const undated = renderBlogHeader({ updatedAt: undefined });
  assert.equal(undated.includes('href="#article-reference-links-heading"'), false, "no date -> no stamp");
  assert.equal(undated.includes("Checked "), false);
  const unreferenced = renderBlogHeader({ references: [] });
  assert.equal(unreferenced.includes('href="#article-reference-links-heading"'), false, "zero references -> no stamp");
  assert.equal(unreferenced.includes("Checked "), false);
});

function renderCostGuide(overrides: Record<string, unknown> = {}) {
  const cost = {
    id: "nepal-costs",
    country: "Nepal",
    countryBn: "নেপাল",
    currencyIso: "NPR",
    quickAnswer: "A plain budget answer.",
    categories: [{ name: "Flights", basis: "Return ticket", check: "Compare dated quotes." }],
    seasonalVariation: "Dates change the total.",
    moneyHacks: ["Compare dates."],
    keyFacts: [{ label: "Days", value: "5" }],
    faqs: [{ question: "Is this a quote?", answer: "No." }],
    updatedAt: "2026-11-11",
    references: refs(3),
    ...overrides,
  } as any;
  return renderToStaticMarkup(
    React.createElement(CostPlanningGuide, { cost, isBn: Boolean(overrides.isBn) }),
  );
}

await test("Cost guide renders the Checked Stamp after QuickAnswer and links to its sources", () => {
  const markup = renderCostGuide();
  assert.ok(markup.includes("Checked 11 November 2026 · 3 sources"), "stamp shows the real updatedAt and count");
  assert.ok(markup.includes('href="#cost-sources"'), "stamp links to the sources section");
  const quickAnswerAt = markup.indexOf('id="cost-aeo-text-box"');
  const stampAt = markup.indexOf('href="#cost-sources"');
  assert.ok(quickAnswerAt >= 0 && stampAt > quickAnswerAt, "stamp sits directly after the QuickAnswer");
});

await test("Cost guide localises the Checked Stamp on Bengali pages and omits it without references", () => {
  const bn = renderCostGuide({
    isBn: true,
    countryBn: "নেপাল",
    quickAnswer: "সংক্ষিপ্ত বাজেট উত্তর।",
    references: refs(2),
  });
  assert.ok(bn.includes("যাচাই করা হয়েছে"));
  assert.ok(bn.includes("2টি সূত্র"));
  assert.ok(bn.includes('href="#cost-sources"'));
  const noRefs = renderCostGuide({ references: [] });
  assert.equal(noRefs.includes('href="#cost-sources"') && noRefs.includes("Checked "), false, "zero references -> no stamp");
});

// ── T3. Header demotion, height budget and scroll shrink ────────────────────

await test("Header CSS uses the 40px utility row + 64px primary row, mobile single row and shrink rule", () => {
  const css = readFileSync(new URL("../src/index.css", import.meta.url), "utf8");
  assert.match(css, /:root\s*\{\s*--ural-header-offset:\s*6\.5rem;\s*\}/, "desktop header offset is 104px (6.5rem)");
  const utilityInner = css.match(/\.ural-utility-inner\s*\{[^}]+\}/)?.[0] ?? "";
  assert.ok(utilityInner.includes("min-height: 40px"), "utility row is 40px");
  const primaryInner = css.match(/\.ural-primary-inner\s*\{[^}]+\}/)?.[0] ?? "";
  assert.ok(primaryInner.includes("min-height: 64px"), "primary row is 64px");
  const shrunk = css.match(/\.ural-site-header\.is-shrunk\s+\.ural-utility-row\s*\{[^}]+\}/)?.[0] ?? "";
  assert.ok(/display:\s*none/.test(shrunk), "utility row hides when the header is shrunk");
  const mobile = css.match(/@media \(max-width: 1279px\)\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
  assert.ok(mobile.includes("--ural-header-offset: 4rem"), "mobile header offset is 64px (4rem)");
  assert.ok(/\.ural-utility-row\b[^{}]*\{[^}]*display:\s*none/.test(mobile), "mobile hides the whole utility row");
  const emailCta = css.match(/\.ural-email-cta\s*\{[^}]+\}/)?.[0] ?? "";
  assert.ok(/background:\s*transparent/.test(emailCta), "Email Updates is a text link, not a gold pill");
  assert.equal(/background:\s*var\(--color-brand-gold\)/.test(emailCta), false, "no gold fill on Email Updates");
  const emailHover = css.match(/\.ural-email-cta:hover\s*\{[^}]+\}/)?.[0] ?? "";
  assert.equal(emailHover.includes("var(--color-brand-gold)"), false, "gold is not a subscription hover colour");
});

await test("Email Updates is demoted into the utility row and keeps its behaviour", async () => {
  let clicks = 0;
  const mounted = await mount(
    React.createElement(SiteHeader, {
      lang: "en",
      currentPath: "/",
      model: buildNavigation(NAVIGATION_RECORDS, "en"),
      getHref: (path: string) => navigationHref(path, "en"),
      onNavigate: () => {},
      onLanguageChange: () => {},
      localeHrefs: { en: "/", bn: "/bn/" },
      utilitySearch: React.createElement("input", { id: "test-search", "aria-label": "Search URAL" }),
      searchOpen: false,
      consentOpen: false,
      onRequestSearch: () => {},
      onEmailUpdates: () => { clicks += 1; },
    }),
  );
  try {
    const cta = document.getElementById("btn-signup-cta");
    assert.ok(cta, "#btn-signup-cta exists");
    assert.ok(cta!.closest(".ural-utility-row"), "Email Updates sits in the utility row");
    assert.equal(cta!.closest("#main-navbar-sticky"), null, "Email Updates is out of the primary row");
    assert.ok(cta!.classList.contains("ural-email-cta"), "text-link styling hook kept");
    assert.ok(cta!.classList.contains("ural-utility-link"), "uses the utility text-link class");
    assert.equal(cta!.classList.contains("ural-desktop-email"), false, "retired desktop pill class is gone");
    assert.equal(cta!.textContent, "Email Updates");
    await click(cta!);
    assert.equal(clicks, 1, "Email Updates still focuses the signup card");
  } finally {
    await mounted.unmount();
  }
});

await test("Header adds is-shrunk after 120px of scroll and removes it back at the top", async () => {
  const mounted = await mount(
    React.createElement(SiteHeader, {
      lang: "en",
      currentPath: "/",
      model: buildNavigation(NAVIGATION_RECORDS, "en"),
      getHref: (path: string) => navigationHref(path, "en"),
      onNavigate: () => {},
      onLanguageChange: () => {},
      localeHrefs: { en: "/", bn: "/bn/" },
      utilitySearch: null,
      searchOpen: false,
      consentOpen: false,
      onRequestSearch: () => {},
      onEmailUpdates: () => {},
    }),
  );
  try {
    const header = document.getElementById("sticky-site-header")!;
    Object.defineProperty(win, "scrollY", { value: 0, writable: true, configurable: true });
    assert.equal(header.classList.contains("is-shrunk"), false, "starts unshrunk at the top");
    Object.defineProperty(win, "scrollY", { value: 121, writable: true, configurable: true });
    await React.act(async () => { win.dispatchEvent(new win.Event("scroll")); });
    assert.equal(header.classList.contains("is-shrunk"), true, "shrinks past 120px");
    Object.defineProperty(win, "scrollY", { value: 60, writable: true, configurable: true });
    await React.act(async () => { win.dispatchEvent(new win.Event("scroll")); });
    assert.equal(header.classList.contains("is-shrunk"), false, "restores the utility row near the top");
  } finally {
    await mounted.unmount();
  }
});

await test("Drawer Email Updates is a text link and still reaches the signup card", async () => {
  win.innerWidth = 390;
  let clicks = 0;
  const mounted = await mount(
    React.createElement(SiteHeader, {
      lang: "en",
      currentPath: "/",
      model: buildNavigation(NAVIGATION_RECORDS, "en"),
      getHref: (path: string) => navigationHref(path, "en"),
      onNavigate: () => {},
      onLanguageChange: () => {},
      localeHrefs: { en: "/", bn: "/bn/" },
      utilitySearch: null,
      searchOpen: false,
      consentOpen: false,
      onRequestSearch: () => {},
      onEmailUpdates: () => { clicks += 1; },
    }),
  );
  try {
    await click(document.getElementById("mobile-menu-burger")!);
    await settle();
    const drawerLink = document.getElementById("mobile-email-updates");
    assert.ok(drawerLink, "drawer Email Updates exists");
    assert.ok(drawerLink!.classList.contains("ural-email-cta"));
    assert.ok(drawerLink!.classList.contains("ural-utility-link"), "drawer Email Updates is a text link");
    assert.equal(drawerLink!.closest(".ural-drawer-foot") !== null, true);
    await click(drawerLink!);
    await settle();
    assert.equal(clicks, 1, "drawer Email Updates still focuses the signup card");
  } finally {
    await mounted.unmount();
    win.innerWidth = 1280;
  }
});

// ── T4. Consent sheet and WhatsApp launcher ─────────────────────────────────

await test("Consent sheet is a compact mobile bottom sheet with Customize in the heading row and two action buttons", async () => {
  try { win.localStorage.clear(); } catch { /* ignore */ }
  const mounted = await mount(React.createElement(ConsentBanner, { lang: "en" }));
  try {
    await settle();
    const banner = document.querySelector<HTMLElement>("[data-consent-banner]");
    assert.ok(banner, "consent banner renders on a fresh visit");
    const cls = banner!.className;
    assert.ok(/\bmax-h-\[34dvh\]/.test(cls), "mobile sheet caps at 34dvh");
    assert.ok(/\bmd:max-h-\[85dvh\]/.test(cls), "desktop keeps the larger cap");
    const heading = document.getElementById("ural-consent-heading")!;
    const headingRow = heading.parentElement!;
    const customize = headingRow.querySelector<HTMLButtonElement>('button[aria-controls="ural-consent-categories"]');
    assert.ok(customize, "Customize sits in the heading row as a compact control");
    const reject = banner!.querySelector<HTMLButtonElement>('[data-consent-action="reject-all"]')!;
    const accept = banner!.querySelector<HTMLButtonElement>('[data-consent-action="accept-all"]')!;
    assert.ok(reject && accept, "equal one-click Reject All / Accept All buttons remain");
    const actionRow = reject.parentElement!;
    assert.equal(actionRow.querySelectorAll("button").length, 2, "the action row holds only Reject All and Accept All");
    assert.equal(actionRow.contains(customize!), false, "Customize is no longer a third action button");
    assert.equal(reject.textContent, "Reject All");
    assert.equal(accept.textContent, "Accept All");
    const copy = banner!.textContent ?? "";
    assert.ok(copy.includes("We keep only strictly necessary security controls active by default."), "consent copy unchanged");
    assert.ok(copy.includes("Optional analytics (GA4/GTM), affiliate tracking and embedded partner tools"), "consent copy unchanged");
    await click(customize!);
    assert.ok(document.getElementById("ural-consent-categories"), "Customize still opens the categories");
    await click(reject);
    await settle();
    assert.equal(document.querySelector("[data-consent-banner]"), null, "Reject All still dismisses the sheet");
  } finally {
    await mounted.unmount();
  }
});

await test("WhatsApp floating launcher is 44px at a 16px inset and hides while consent is open", () => {
  const markup = renderToStaticMarkup(React.createElement(WhatsAppSupport, { lang: "en" }));
  const host = parse(markup);
  const aside = host.querySelector("aside")!;
  assert.ok(aside, "launcher aside renders");
  assert.ok(aside.className.includes("bottom-4") && aside.className.includes("right-4"), "bottom-right 16px inset");
  assert.equal(aside.className.includes("bottom-5") || aside.className.includes("right-5"), false, "old 20px inset removed");
  const trigger = aside.querySelector("button")!;
  assert.ok(trigger.className.includes("h-11") && trigger.className.includes("w-11"), "44px square trigger");
  assert.ok(trigger.getAttribute("aria-label"), "icon-only trigger keeps its accessible name");
  assert.equal((trigger.textContent ?? "").trim(), "", "no text label inside the 44px button");
  const hidden = renderToStaticMarkup(React.createElement(WhatsAppSupport, { lang: "en", consentOpen: true }));
  assert.equal(hidden, "", "launcher renders nothing while the consent sheet is open");
});

await test("App wires consentOpen into WhatsApp and keeps back-to-top clear of it", () => {
  const appSource = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert.ok(
    appSource.includes("<WhatsAppSupport lang={lang} consentOpen={consentBannerVisible} />"),
    "App passes live consent visibility to the WhatsApp launcher",
  );
  assert.ok(
    /bottom-\[4\.5rem\] right-4/.test(appSource),
    "back-to-top sits above the 44px launcher",
  );
  assert.ok(
    /showBackToTop && !consentBannerVisible/.test(appSource),
    "back-to-top hides while the consent sheet is open",
  );
});

// ── Report ──────────────────────────────────────────────────────────────────

if (failures.length > 0) {
  console.error(`\n[phase 2/3 surfaces] ${failures.length} check(s) failed, ${passed} passed.`);
  process.exit(1);
}
console.log(`\n[phase 2/3 surfaces] All ${passed} checks passed.`);
