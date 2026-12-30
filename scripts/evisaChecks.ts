import fs from "node:fs";
import path from "node:path";
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { Window } from "happy-dom";
import { AFFILIATE_OFFER_REGISTRY } from "../src/components/AffiliatePartners";
import { EVISAS_WIDGET_SLOW_MS, EvisaArticleCta, EvisaBanner, EvisaBlogBanner, EvisaBlogContextLink, EvisaDestinationPlacement, EvisaHomeSection, EvisaPersonalPageLink, EvisaVisaPanel, EvisaWidgetPrivacyNote } from "../src/components/EvisaPanels";
import VisaAssistancePage from "../src/components/VisaAssistancePage";
import { EVISAS_BANGLADESH_DESTINATIONS, EVISAS_BANNERS, EVISAS_BLOG_PLACEMENTS, EVISAS_DESTINATION_CAMPAIGNS, EVISAS_GUIDE_COUNTRY, EVISAS_HOME_COPY, EVISAS_PERSONAL_PAGE_COPY, EVISAS_PERSONAL_PAGE_URL, EVISAS_QUALIFIED_GUIDES, EVISAS_WIDGET, EVISAS_WIDGET_PRIVACY, evisasCampaignUrl, evisasPersonalPageUrl, type EvisaLang } from "../src/data/evisaProgram";
import { getLocalizedBlogs } from "../src/data/bengaliContent";
import { resolveBlogAffiliateUrl } from "../src/utils/blogAffiliate";
import type { EvisaCampaignKey } from "../src/types";
import { evisaWidgetConsentFromEvent, hasEvisaWidgetConsent } from "../src/utils/evisaWidgetConsent";
import {
  CONSENT_CATEGORY_LABELS,
  consentFromEvent,
  hasConsent,
  readConsentState,
  readOptionalStorage,
  subscribeConsent,
  writeConsentChoice,
  writeOptionalStorage,
} from "../src/utils/consent";

/** Exercise destination attribution and the static/client commercial contract. */
export function checkEvisaIntegration(dist: string, check: (ok: boolean, label: string) => void) {
  const window = new Window({ url: "https://uraltravel.co.uk/" });
  const parse = (html: string) => {
    const root = window.document.createElement("div");
    root.innerHTML = html;
    return root;
  };
  const render = (node: React.ReactNode) => renderToStaticMarkup(node);
  const expectedUrls: Record<EvisaCampaignKey | "general", string> = {
    general: "https://evisas.com/?ref=uraltravel",
    uae: "https://evisas.com/?ref=uraltravel&sid=dubai",
    thailand: "https://evisas.com/?ref=uraltravel&sid=thailand",
    morocco: "https://evisas.com/?ref=uraltravel&sid=morocco",
    pakistan: "https://evisas.com/?ref=uraltravel&sid=pakistan",
    uk: "https://evisas.com/?ref=uraltravel&sid=uk",
    turkey: "https://evisas.com/?ref=uraltravel&sid=turkey",
    india: "https://evisas.com/?ref=uraltravel&sid=india",
  };
  const inspectLinks = (html: string, expected: string) => {
    const links = [...parse(html).querySelectorAll('a[href^="https://evisas.com/"]')]
      .filter((link) => !link.hasAttribute("data-evisa-personal-page"));
    return links.length > 0 && links.every((link) =>
      link.getAttribute("href") === expected &&
      link.getAttribute("target") === "_blank" &&
      ["noopener", "noreferrer", "sponsored"].every((token) => link.getAttribute("rel")?.split(/\s+/).includes(token)) &&
      Boolean(link.getAttribute("data-affiliate-placement")),
    );
  };
  type Case = { file: string; campaign: keyof typeof expectedUrls; banner: boolean; render: (lang: EvisaLang) => string };
  const cases: Case[] = [
    { file: "index.html", campaign: "general", banner: true, render: (lang) => render(React.createElement(EvisaHomeSection, { lang })) },
    { file: "visa.html", campaign: "general", banner: true, render: (lang) => render(React.createElement(EvisaBanner, { size: "horizontal", lang, placement: "evisas_visa_hub_banner", showPersonalPageLink: true })) },
    ...["thailand-visa", "dubai-visa"].map((visaId): Case => ({ file: `visa/${visaId}.html`, campaign: visaId === "dubai-visa" ? "uae" : "thailand", banner: visaId === "dubai-visa", render: (lang) => render(React.createElement(EvisaVisaPanel, { visaId, lang })) })),
    ...["thailand-guide", "dubai-guide"].map((guideId): Case => ({ file: `destinations/${guideId}.html`, campaign: guideId === "dubai-guide" ? "uae" : "thailand", banner: guideId === "dubai-guide", render: (lang) => render(React.createElement(EvisaDestinationPlacement, { guideId, lang })) })),
    ...Object.entries(EVISAS_BLOG_PLACEMENTS).map(([slug, placement]): Case => ({
      file: `blog/${slug}.html`, campaign: placement!.campaign, banner: Boolean(placement!.banner),
      render: (lang) => render(React.createElement(EvisaBlogContextLink, { slug, lang })),
    })),
    { file: "blog/chefchaouen-morocco-travel-guide-bangladesh.html", campaign: "morocco", banner: true, render: (lang) => {
      const cta = getLocalizedBlogs(lang).find((post) => post.slug === "chefchaouen-morocco-travel-guide-bangladesh")?.affiliateCTA;
      return cta ? render(React.createElement(EvisaArticleCta, { cta, lang })) : "";
    } },
  ];
  const active = AFFILIATE_OFFER_REGISTRY.evisas.status === "active";
  const issues: string[] = [];
  const eligibilityIssues: string[] = [];
  for (const entry of cases) {
    for (const lang of ["en", "bn"] as const) {
      const file = path.join(dist, lang === "bn" ? "bn" : "", entry.file);
      const html = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
      const root = parse(html);
      if (!html) issues.push(`${lang}/${entry.file}: missing page`);
      if (active && (!entry.render(lang) || !html.includes(entry.render(lang)) || !inspectLinks(html, expectedUrls[entry.campaign]))) issues.push(`${lang}/${entry.file}: missing shared markup or incorrect sponsored campaign link`);
      if (!active && root.querySelector('a[href^="https://evisas.com/"]')) issues.push(`${lang}/${entry.file}: paused programme still linked`);
      const creatives = [...root.querySelectorAll("[data-evisa-creative]")];
      if (creatives.length !== (active && entry.banner ? 1 : 0)) issues.push(`${lang}/${entry.file}: missing or duplicate ad`);
      if (lang === "bn" && root.querySelector('img[src*="partners/evisas"]')) issues.push(`${entry.file}: English artwork on Bengali page`);
      const adWords = lang === "bn" ? ["বিজ্ঞাপন", "বেসরকারি"] : ["Advertisement", "Private"];
      const pageDisclosesCommission = lang === "bn" ? root.textContent.includes("কমিশন") : /commission/i.test(root.textContent);
      for (const creative of creatives) {
        const figure = creative.closest("figure");
        const caption = figure?.querySelector("figcaption")?.textContent ?? "";
        const panel = creative.closest("[data-evisa-panel]")?.textContent ?? "";
        if (figure) {
          if (!adWords.every((word) => caption.includes(word))) issues.push(`${lang}/${entry.file}: ad is not labelled beside the creative`);
        } else if (!(lang === "bn" ? panel.includes("বেসরকারি") : /private/i.test(panel))) {
          issues.push(`${lang}/${entry.file}: creative sits in an unlabelled panel`);
        }
        if (!pageDisclosesCommission && !(lang === "bn" ? panel.includes("কমিশন") : /commission/i.test(`${caption} ${panel}`))) issues.push(`${lang}/${entry.file}: neither the page footer nor the ad discloses a commission`);
      }
      if (active && entry.campaign === "thailand") {
        const section = root.querySelector('[data-evisa-context="thailand"], [data-evisa-panel]');
        const official = section?.querySelector('a[href="https://www.thaievisa.go.th/"]');
        if (!official || official.getAttribute("rel")?.includes("sponsored") || !section?.textContent.includes(lang === "bn" ? "বাংলাদেশ নেই" : "excludes Bangladesh")) eligibilityIssues.push(`${lang}/${entry.file}: lost Thailand qualification or official route`);
        const primary = section?.querySelector('[data-evisa-action="primary"]');
        if (primary && primary.getAttribute("href") !== "https://www.thaievisa.go.th/") eligibilityIssues.push(`${lang}/${entry.file}: Thailand affiliate became primary`);
      }
      if (active && entry.campaign === "morocco" && (!root.textContent.includes("residence permit") || !root.querySelector('a[href="https://www.acces-maroc.ma/"]'))) eligibilityIssues.push(`${lang}/${entry.file}: lost Morocco condition or official route`);
    }
  }
  check(issues.length === 0, `eVisas saved EN/BN placements match React, keep exact campaign URLs and show one disclosed ad per selected page [${issues.join("; ")}]`);
  check(eligibilityIssues.length === 0, `Thailand keeps the official route first; Morocco retains its eligibility conditions in both languages [${eligibilityIssues.join("; ")}]`);

  const assetIssues = Object.values(EVISAS_BANNERS).filter((asset) => !fs.existsSync(path.join(dist, asset.src)));
  const evisaDistDir = path.join(dist, "assets", "partners", "evisas");
  const strayPngs = fs.existsSync(evisaDistDir)
    ? fs.readdirSync(evisaDistDir).filter((name) => name.toLowerCase().endsWith(".png"))
    : [];
  check(
    assetIssues.length === 0 && Object.keys(EVISAS_BANNERS).length === 4 && strayPngs.length === 0,
    "all four supplied eVisas banner sizes have shipped WebP assets with zero unreferenced PNG originals in dist/",
  );
  {
    const dubaiEn = render(React.createElement(EvisaDestinationPlacement, { guideId: "dubai-guide", lang: "en" }));
    const dubaiBn = render(React.createElement(EvisaDestinationPlacement, { guideId: "dubai-guide", lang: "bn" }));
    check(
      !active ||
        (((dubaiEn.match(/commission/gi) ?? []).length === 1) &&
          ((dubaiBn.match(/কমিশন/g) ?? []).length === 1)),
      "Dubai destination placement emits a single commission disclosure across its paired square creative and context link (EN + BN)",
    );
  }
  const homeHtml = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  const homeBnHtml = fs.readFileSync(path.join(dist, "bn", "index.html"), "utf8");
  const homeIssues: string[] = [];
  for (const [lang, html] of [["en", homeHtml], ["bn", homeBnHtml]] as const) {
    const root = parse(html);
    const section = root.querySelector('[data-evisa-panel="home-evisas-check"]');
    if (!active) continue;
    if (!section || !html.includes(render(React.createElement(EvisaHomeSection, { lang })))) homeIssues.push(`${lang}: missing shared section`);
    if (root.querySelectorAll('#home-evisas-check').length !== 1 || section?.querySelector("h2")?.textContent !== EVISAS_HOME_COPY[lang].headline || section?.querySelector("h3")?.textContent !== EVISAS_HOME_COPY[lang].hook) homeIssues.push(`${lang}: heading or hook differs`);
    if (root.querySelector('[data-evisa-creative="horizontal"]') || !section?.querySelector('[data-evisa-creative="square"]')) homeIssues.push(`${lang}: not a single square creative`);
    if (root.querySelector(`iframe[src="${EVISAS_WIDGET.src}"]`) || section?.querySelector("[data-evisa-widget-src]")?.getAttribute("data-evisa-widget-src") !== EVISAS_WIDGET.src) homeIssues.push(`${lang}: unsafe initial iframe or wrong embed`);
    if (!section?.querySelector('a[data-affiliate-placement="evisas_home_banner_cta"]')) homeIssues.push(`${lang}: missing the primary eVisas button under the square`);
    const personalPageCta = section?.querySelector('a[data-affiliate-placement="evisas_home_personal_page"][data-evisa-personal-page]');
    if (
      !personalPageCta ||
      personalPageCta.getAttribute("href") !== EVISAS_PERSONAL_PAGE_URL ||
      personalPageCta.textContent !== `${EVISAS_PERSONAL_PAGE_COPY[lang].label}${lang === "bn" ? " (নতুন ট্যাবে খুলবে)" : " (opens in a new tab)"}` ||
      personalPageCta.getAttribute("data-evisa-action") !== "secondary"
    ) homeIssues.push(`${lang}: missing or incorrect secondary URAL personal-page button`);
    if ((section?.querySelector("figcaption")?.textContent ?? "") !== EVISAS_HOME_COPY[lang].bannerCaption) homeIssues.push(`${lang}: square caption is not the single ad label`);
    const partnerActions = section ? [...section.querySelectorAll('a[href^="https://evisas.com/"]')].filter((link) => !link.hasAttribute("data-evisa-creative")) : [];
    if (partnerActions.length !== 2 || partnerActions.some((link) => !link.closest(".home-evisa-ad"))) homeIssues.push(`${lang}: primary and secondary partner buttons are not both under the creative`);
    const primaryCtaClass = section?.querySelector('a[data-affiliate-placement="evisas_home_banner_cta"]')?.getAttribute("class") ?? "";
    const consentBtn = section?.querySelector("button[data-evisa-consent-trigger]");
    const consentBtnClass = consentBtn?.getAttribute("class") ?? "";
    if (!consentBtn || consentBtnClass.includes("bg-brand-gold") || !consentBtnClass.includes("min-h-11") || !primaryCtaClass.includes("bg-brand-gold") || !primaryCtaClass.includes("min-h-11")) {
      homeIssues.push(`${lang}: consent trigger must stay a neutral >=44px secondary button while the direct partner link owns the primary gold style`);
    }
    if (section?.querySelector("footer, .home-evisa-links") || section?.querySelector('a[href="/visa"], a[href="/bn/visa"]')) homeIssues.push(`${lang}: removed disclosure footer or guide button came back`);
  }
  check(homeIssues.length === 0, `both homepages contain one large-heading eVisas section, a short hook, square creative, two partner handoffs and consent-safe widget fallback [${homeIssues.join("; ")}]`);

  const personalPageIssues: string[] = [];
  for (const lang of ["en", "bn"] as const) {
    for (const file of ["index.html", "visa.html", "visa-assistance.html"]) {
      const saved = fs.readFileSync(path.join(dist, lang === "bn" ? "bn" : "", file), "utf8");
      const page = parse(saved);
      const links = page.querySelectorAll('a[data-evisa-personal-page]');
      const link = links[0];
      if (
        links.length !== 1 ||
        !link ||
        link.getAttribute("href") !== EVISAS_PERSONAL_PAGE_URL ||
        link.getAttribute("target") !== "_blank" ||
        link.getAttribute("data-evisa-action") !== "secondary" ||
        !["noopener", "noreferrer", "sponsored"].every((token) => link.getAttribute("rel")?.split(/\s+/).includes(token)) ||
        !link.textContent.includes(EVISAS_PERSONAL_PAGE_COPY[lang].label)
      ) personalPageIssues.push(`${lang}/${file}: missing or incorrect personal-page CTA`);
    }
  }
  for (const entry of cases.filter((item) => item.campaign !== "general")) {
    for (const lang of ["en", "bn"] as const) {
      const saved = fs.readFileSync(path.join(dist, lang === "bn" ? "bn" : "", entry.file), "utf8");
      if (parse(saved).querySelector('a[data-evisa-personal-page]')) {
        personalPageIssues.push(`${lang}/${entry.file}: generic personal-page CTA leaked into destination campaign`);
      }
    }
  }
  check(
    personalPageIssues.length === 0,
    `URAL personal-page CTA appears once on each general eVisas surface and never on destination campaigns [${personalPageIssues.join("; ")}]`,
  );

  const repoRoot = path.join(dist, "..");
  const appSource = fs.readFileSync(path.join(repoRoot, "src", "App.tsx"), "utf8");
  check((appSource.match(/<EvisaHomeSection\b/g) ?? []).length === 1 && !/EvisaHome(?:Card|Banner)/.test(appSource) && appSource.indexOf("<EvisaHomeSection") < appSource.indexOf('id="destinations-section"') && appSource.indexOf('id="airport-code-reference"') > appSource.indexOf('id="destinations-section"') && appSource.indexOf("<EvisaHomeSection") < appSource.indexOf('<TravelEssentials country='), "the homepage runs flight search, then eVisas, then the destination cards and the airport-code reference, then Travel Essentials");
  const evisaSuspenseWindow = appSource.slice(Math.max(0, appSource.indexOf("<EvisaHomeSection") - 2400), appSource.indexOf("<EvisaHomeSection") + 120);
  check(
    !/fallback=\{\s*null\s*\}/.test(evisaSuspenseWindow) &&
      evisaSuspenseWindow.includes("resolvePartnerUrl(AFFILIATE_LINKS.evisas)") &&
      evisaSuspenseWindow.includes("data-evisa-skeleton") &&
      evisaSuspenseWindow.includes('aria-hidden="true"') &&
      evisaSuspenseWindow.includes("home-evisa-widget-slot--live") &&
      evisaSuspenseWindow.includes("home-evisa-skeleton-square") &&
      evisaSuspenseWindow.includes("home-evisa-skeleton-actions"),
    "homepage EvisaHomeSection uses a pause-gated, aria-hidden, dimension-matched Suspense placeholder instead of fallback={null}",
  );
  const evisaCss = fs.readFileSync(path.join(repoRoot, "src", "styles", "evisa.css"), "utf8");
  const consentBaseRule = evisaCss.match(/\.home-evisa-consent\s*\{([^}]*)\}/)?.[1] ?? "";
  const consentMinHeight = Number(consentBaseRule.match(/min-height:\s*(\d+)px/)?.[1] ?? "0");
  const containerRules = [...evisaCss.matchAll(/@container\s+evisa-widget[^{]*\{([\s\S]*?\n\})/g)].map((m) => m[1]).join("\n");
  check(
    consentMinHeight >= 200 &&
      consentMinHeight < 300 &&
      !/(?:^|[\s;])height\s*:/.test(consentBaseRule) &&
      /@media\s*\(min-width:\s*1024px\)\s*\{[\s\S]*?\.home-evisa-consent\s*\{[^}]*min-height:\s*340px/.test(evisaCss) &&
      containerRules.includes(".home-evisa-frame") &&
      containerRules.includes(".home-evisa-widget-slot--live") &&
      containerRules.includes("500px") &&
      containerRules.includes("580px") &&
      !containerRules.includes(".home-evisa-consent") &&
      evisaCss.includes(".home-evisa-skeleton") &&
      evisaCss.includes(".home-evisa-skeleton-actions::before") &&
      evisaCss.includes(".home-evisa-skeleton-actions::after"),
    "evisa.css keeps 500px/580px mobile height for the live iframe while keeping the unconsented fallback compact, zoom-safe (no fixed height) and 340px-balanced on desktop",
  );
  const evisaPanelSrc = fs.readFileSync(path.join(repoRoot, "src", "components", "EvisaPanels.tsx"), "utf8");

  // Design-system review for the two-level CTA hierarchy. These assertions use
  // rendered markup rather than source strings so a future class-builder change
  // must preserve the actual public affordance on both light and navy surfaces.
  {
    const hasClasses = (node: { getAttribute(name: string): string | null } | null, tokens: string[]) => {
      const classes = node?.getAttribute("class")?.split(/\s+/) ?? [];
      return tokens.every((token) => classes.includes(token));
    };
    const home = parse(render(React.createElement(EvisaHomeSection, { lang: "bn" })));
    const homePrimary = home.querySelector('[data-affiliate-placement="evisas_home_banner_cta"]');
    const homeSecondary = home.querySelector('[data-affiliate-placement="evisas_home_personal_page"]');
    const visaHubSecondary = parse(render(React.createElement(EvisaPersonalPageLink, { lang: "en", placement: "design-check" }))).querySelector("a");
    const assistance = parse(render(React.createElement(VisaAssistancePage, { lang: "en", onNavigate: () => undefined })));
    const assistancePrimary = assistance.querySelector('[data-affiliate-placement="evisas_visa_assistance_primary"]');
    const assistanceSecondary = assistance.querySelector('[data-affiliate-placement="evisas_visa_assistance_personal_page"]');
    const assistanceBody = assistance.querySelector('[data-evisa-assistance-copy="body"]');
    const assistanceDisclosure = assistance.querySelector('[data-evisa-assistance-copy="disclosure"]');
    check(
      hasClasses(homePrimary, ["min-h-11", "sm:min-h-12", "rounded-action", "bg-brand-gold", "font-bold", "evisa-cta-wrap", "focus-visible:ring-brand-gold-dark"]) &&
        hasClasses(homeSecondary, ["min-h-11", "rounded-control", "border-border-default", "bg-bg-white", "font-semibold", "evisa-cta-wrap", "focus-visible:ring-brand-gold-dark"]) &&
        hasClasses(visaHubSecondary, ["min-h-11", "rounded-control", "border-border-default", "bg-bg-white", "font-semibold", "evisa-cta-wrap"]) &&
        hasClasses(assistancePrimary, ["min-h-11", "sm:min-h-12", "rounded-action", "bg-brand-gold", "font-bold", "evisa-cta-wrap", "focus-visible:ring-offset-brand-navy"]) &&
        hasClasses(assistanceSecondary, ["min-h-11", "rounded-control", "border-white/30", "bg-white/10", "font-semibold", "text-white", "evisa-cta-wrap", "focus-visible:ring-offset-brand-navy"]) &&
        hasClasses(assistanceBody, ["text-white/75"]) &&
        hasClasses(assistanceDisclosure, ["text-white/70"]) &&
        /\.evisa-cta-wrap\s*\{[^}]*white-space:\s*normal;[^}]*text-wrap:\s*balance;/s.test(evisaCss),
      "eVisas CTAs follow URAL v2 primary/secondary hierarchy, brand tones, focus rings, tap targets and wrap-safe EN/BN labels",
    );
  }

  {
    const prevWin = (globalThis as { window?: unknown }).window;
    const prevDoc = (globalThis as { document?: unknown }).document;
    const prevCustomEvent = (globalThis as { CustomEvent?: unknown }).CustomEvent;
    const prevActEnv = (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT;
    const winTyped = window as unknown as {
      IntersectionObserver?: unknown;
      setTimeout: typeof globalThis.setTimeout;
      clearTimeout: typeof globalThis.clearTimeout;
    };
    const prevIO = winTyped.IntersectionObserver;
    const prevSetTimeout = winTyped.setTimeout;
    const prevClearTimeout = winTyped.clearTimeout;
    let slowTimerOk = false;
    try {
      (globalThis as { window?: unknown }).window = window;
      (globalThis as { document?: unknown }).document = window.document;
      (globalThis as { CustomEvent?: unknown }).CustomEvent = window.CustomEvent;
      (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

      type ObserverCb = (entries: Array<{ isIntersecting: boolean; intersectionRatio: number }>) => void;
      let latestCb: ObserverCb | null = null;
      let disconnectedCount = 0;
      class MockIO {
        cb: ObserverCb;
        constructor(cb: ObserverCb) {
          this.cb = cb;
          latestCb = cb;
        }
        observe() {}
        unobserve() {}
        disconnect() {
          disconnectedCount++;
        }
      }
      const pendingSlowTimers = new Map<number, () => void>();
      let nextTimerId = 1;
      winTyped.IntersectionObserver = MockIO;
      winTyped.setTimeout = (((cb: () => void, ms?: number) => {
        if (ms === EVISAS_WIDGET_SLOW_MS) {
          const id = nextTimerId++;
          pendingSlowTimers.set(id, cb);
          return id as unknown as ReturnType<typeof setTimeout>;
        }
        return prevSetTimeout.call(window, cb, ms);
      }) as unknown) as typeof globalThis.setTimeout;
      winTyped.clearTimeout = (((id: number) => {
        if (pendingSlowTimers.delete(id)) return;
        prevClearTimeout.call(window, id);
      }) as unknown) as typeof globalThis.clearTimeout;

      window.localStorage.clear();
      writeConsentChoice("accepted");
      const host = window.document.createElement("div");
      window.document.body.appendChild(host);
      const root = createRoot(host as unknown as Element);
      act(() => {
        root.render(React.createElement(EvisaHomeSection, { lang: "en" }));
      });
      // 1. Consented mount while off-screen: iframe renders immediately (no consent flash),
      //    status says "loading", and NO 12s slow-load timer has started yet.
      const offscreenOk =
        Boolean(host.querySelector(`iframe[src="${EVISAS_WIDGET.src}"]`)) &&
        Boolean(host.querySelector(".home-evisa-widget-slot--live")) &&
        Boolean(host.querySelector(".home-evisa-widget-slot--loading")) &&
        host.querySelector('[role="status"]')?.textContent === EVISAS_HOME_COPY.en.loading &&
        pendingSlowTimers.size === 0 &&
        latestCb !== null;

      // 2. Slot enters viewport: observer disconnects and 12s timer arms; status stays "loading" until timer fires.
      act(() => {
        latestCb?.([{ isIntersecting: true, intersectionRatio: 0.25 }]);
      });
      const armedOk =
        disconnectedCount >= 1 &&
        pendingSlowTimers.size === 1 &&
        host.querySelector('[role="status"]')?.textContent === EVISAS_HOME_COPY.en.loading;

      // 3. 12s elapses after entering viewport without iframe load -> switches to slow copy.
      act(() => {
        for (const [id, fn] of [...pendingSlowTimers.entries()]) {
          pendingSlowTimers.delete(id);
          fn();
        }
      });
      const slowShownOk = host.querySelector('[role="status"]')?.textContent === EVISAS_HOME_COPY.en.slow;

      // 4. Iframe finally finishes loading -> status banner clears completely.
      act(() => {
        host.querySelector("iframe")?.dispatchEvent(new window.Event("load"));
      });
      const clearedOnLoadOk =
        host.querySelector('[role="status"]') === null &&
        host.querySelector(".home-evisa-widget-slot--loading") === null;

      // 5. Consent withdrawal resets state to compact consent card (no --live class, no iframe);
      //    re-granting while off-screen returns to loading without prematurely scheduling slow timer.
      latestCb = null;
      act(() => {
        writeConsentChoice("declined");
      });
      const withdrawnOk =
        host.querySelector("iframe") === null &&
        host.querySelector(".home-evisa-widget-slot--live") === null &&
        Boolean(host.querySelector(".home-evisa-consent"));

      act(() => {
        writeConsentChoice("accepted");
      });
      const regrantedOffscreenOk =
        Boolean(host.querySelector("iframe")) &&
        host.querySelector('[role="status"]')?.textContent === EVISAS_HOME_COPY.en.loading &&
        pendingSlowTimers.size === 0;

      // 6. Environments without IntersectionObserver still arm the 12s fallback safely.
      act(() => {
        writeConsentChoice("declined");
      });
      winTyped.IntersectionObserver = undefined;
      act(() => {
        writeConsentChoice("accepted");
      });
      const fallbackIoOk = pendingSlowTimers.size === 1;

      act(() => {
        root.unmount();
      });
      const cleanupOnUnmountOk = pendingSlowTimers.size === 0;
      host.remove();
      slowTimerOk =
        evisaPanelSrc.includes("IntersectionObserver") &&
        offscreenOk &&
        armedOk &&
        slowShownOk &&
        clearedOnLoadOk &&
        withdrawnOk &&
        regrantedOffscreenOk &&
        fallbackIoOk &&
        cleanupOnUnmountOk;
    } finally {
      window.localStorage.clear();
      winTyped.IntersectionObserver = prevIO;
      winTyped.setTimeout = prevSetTimeout;
      winTyped.clearTimeout = prevClearTimeout;
      if (prevActEnv === undefined) delete (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT;
      else (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = prevActEnv;
      if (prevWin === undefined) delete (globalThis as { window?: unknown }).window;
      else (globalThis as { window?: unknown }).window = prevWin;
      if (prevDoc === undefined) delete (globalThis as { document?: unknown }).document;
      else (globalThis as { document?: unknown }).document = prevDoc;
      if (prevCustomEvent === undefined) delete (globalThis as { CustomEvent?: unknown }).CustomEvent;
      else (globalThis as { CustomEvent?: unknown }).CustomEvent = prevCustomEvent;
    }
    check(
      slowTimerOk,
      "homepage eVisas 12s slow-load notice stays disarmed off-screen, starts on viewport entry, clears on iframe load, resets on withdrawal and falls back cleanly without IntersectionObserver",
    );
  }

  const consentFixtures = [
    { status: null, settings: null, expected: false, analytics: false, functionality: false },
    { status: "declined", settings: '{"marketing":true,"analytics":true,"functionality":true}', expected: false, analytics: false, functionality: false },
    { status: "accepted", settings: null, expected: true, analytics: true, functionality: true },
    { status: "custom", settings: '{"analytics":true,"functionality":true,"marketing":false}', expected: false, analytics: true, functionality: true },
    { status: "custom", settings: '{"marketing":true}', expected: true, analytics: false, functionality: false },
    { status: "custom", settings: '{"marketing":"true","analytics":1,"functionality":"yes"}', expected: false, analytics: false, functionality: false },
    { status: "custom", settings: "bad json", expected: false, analytics: false, functionality: false },
    { status: "unknown", settings: '{"marketing":true}', expected: false, analytics: false, functionality: false },
  ];
  check(consentFixtures.every((fixture) => {
    const store = { getItem: (key: string) => key === "cookie-consent" ? fixture.status : fixture.settings };
    return (
      hasEvisaWidgetConsent(store) === fixture.expected &&
      hasConsent("marketing", store) === fixture.expected &&
      hasConsent("analytics", store) === fixture.analytics &&
      hasConsent("functionality", store) === fixture.functionality &&
      hasConsent("necessary", store) === true
    );
  }) &&
    readConsentState({ getItem: () => { throw new Error("Storage blocked"); } }).status === "unset" &&
    !hasEvisaWidgetConsent({ getItem: () => { throw new Error("Storage blocked"); } }) &&
    evisaWidgetConsentFromEvent({ payload: { ad_storage: "granted" } }) &&
    !evisaWidgetConsentFromEvent({ payload: { ad_storage: "denied" } }) &&
    evisaWidgetConsentFromEvent({ status: "custom", settings: { marketing: true, analytics: false } }) &&
    !evisaWidgetConsentFromEvent({ status: "custom", settings: { marketing: false, analytics: true } }) &&
    consentFromEvent("analytics", { status: "custom", settings: { marketing: false, analytics: true } }) &&
    !consentFromEvent("analytics", { status: "custom", settings: { marketing: true, analytics: false } }) &&
    !evisaWidgetConsentFromEvent(null),
    "central & eVisas consent fails closed for unset/declined/malformed/blocked storage, isolates analytics vs marketing vs preferences, and handles grant/withdrawal events");
  check(
    EVISAS_HOME_COPY.en.consent.includes(CONSENT_CATEGORY_LABELS.marketing.en) &&
      EVISAS_HOME_COPY.bn.consent.includes(CONSENT_CATEGORY_LABELS.marketing.bn) &&
      EVISAS_WIDGET_PRIVACY.en.body.includes(CONSENT_CATEGORY_LABELS.marketing.en) &&
      EVISAS_WIDGET_PRIVACY.bn.body.includes(CONSENT_CATEGORY_LABELS.marketing.bn),
    "eVisas EN/BN homepage consent prompt and privacy note reference the exact canonical Marketing & Partner Tools label",
  );
  {
    const prevWin = (globalThis as { window?: unknown }).window;
    const prevDoc = (globalThis as { document?: unknown }).document;
    const prevCustomEvent = (globalThis as { CustomEvent?: unknown }).CustomEvent;
    let lifecycleOk = false;
    try {
      (globalThis as { window?: unknown }).window = window;
      (globalThis as { document?: unknown }).document = window.document;
      (globalThis as { CustomEvent?: unknown }).CustomEvent = window.CustomEvent;
      window.localStorage.clear();
      const observed: string[] = [];
      const unsubscribe = subscribeConsent((state) => {
        observed.push(`${state.status}:${state.settings.analytics}:${state.settings.marketing}:${state.settings.functionality}`);
      });
      // 1. Pre-consent: optional storage write is a no-op and all optional categories are false.
      writeOptionalStorage("ural_lang", "bn");
      const blockedBefore = window.localStorage.getItem("ural_lang") === null && readOptionalStorage("ural_lang") === null;
      // 2. Grant all: zero-arg hasEvisaWidgetConsent() works, optional storage & first-party cookies set.
      writeConsentChoice("accepted");
      const zeroArgOk = hasEvisaWidgetConsent() === true;
      writeOptionalStorage("ural_lang", "bn");
      const storedAfterGrant = readOptionalStorage("ural_lang") === "bn" && window.localStorage.getItem("ural_lang") === "bn";
      window.document.cookie = "_ga=GA1.1.123.456; path=/";
      window.document.cookie = "_ga_2EWKHC1KE1=GS1.1.789; path=/";
      window.document.cookie = "_gcl_au=1.1.999; path=/";
      const mktScript = window.document.createElement("script");
      mktScript.setAttribute("data-ural-consent", "marketing");
      const anaScript = window.document.createElement("script");
      anaScript.setAttribute("data-ural-consent", "analytics");
      window.document.head.appendChild(mktScript);
      window.document.head.appendChild(anaScript);
      // 3. Partial withdraw (analytics kept on, marketing + functionality turned off):
      //    marketing script detaches, _gcl_au expires, analytics script & _ga stay, optional storage purged.
      writeConsentChoice({ analytics: true, marketing: false, functionality: false });
      const partialOk =
        mktScript.parentNode === null &&
        anaScript.parentNode === window.document.head &&
        !window.document.cookie.includes("_gcl_au=") &&
        window.document.cookie.includes("_ga=") &&
        window.localStorage.getItem("ural_lang") === null &&
        hasConsent("analytics") &&
        !hasConsent("marketing") &&
        !hasEvisaWidgetConsent() &&
        !hasConsent("functionality");
      // 4. Full Reject All: analytics script detaches, _ga & _ga_* cookies expire, all optional false.
      writeConsentChoice("declined");
      const declinedOk =
        anaScript.parentNode === null &&
        !window.document.cookie.includes("_ga=") &&
        !window.document.cookie.includes("_ga_2EWKHC1KE1=") &&
        !hasConsent("analytics") &&
        !hasConsent("marketing") &&
        !hasConsent("functionality");
      // 5. Clearing localStorage after an accepted choice must immediately revert to unset (no stale memory leak).
      writeConsentChoice("accepted");
      window.localStorage.clear();
      const clearedOk =
        readConsentState().status === "unset" &&
        !hasConsent("analytics") &&
        !hasConsent("marketing") &&
        !hasEvisaWidgetConsent();
      // 6. Array event payloads fail closed.
      const arraySafe =
        !evisaWidgetConsentFromEvent([]) &&
        !evisaWidgetConsentFromEvent({ settings: [] }) &&
        !evisaWidgetConsentFromEvent({ payload: [] });
      unsubscribe();
      lifecycleOk =
        blockedBefore &&
        zeroArgOk &&
        storedAfterGrant &&
        partialOk &&
        declinedOk &&
        clearedOk &&
        arraySafe &&
        observed.join("|") ===
          "accepted:true:true:true|custom:true:false:false|declined:false:false:false|accepted:true:true:true";
    } finally {
      window.localStorage.clear();
      if (prevWin === undefined) delete (globalThis as { window?: unknown }).window;
      else (globalThis as { window?: unknown }).window = prevWin;
      if (prevDoc === undefined) delete (globalThis as { document?: unknown }).document;
      else (globalThis as { document?: unknown }).document = prevDoc;
      if (prevCustomEvent === undefined) delete (globalThis as { CustomEvent?: unknown }).CustomEvent;
      else (globalThis as { CustomEvent?: unknown }).CustomEvent = prevCustomEvent;
    }
    check(
      lifecycleOk,
      "central consent lifecycle blocks pre-consent storage, broadcasts granular updates, purges optional storage and detaches disallowed scripts on withdrawal",
    );
  }
  for (const lang of ["en", "bn"] as const) {
    const privacy = fs.readFileSync(path.join(dist, lang === "bn" ? "bn" : "", "privacy.html"), "utf8");
    check(privacy.includes(render(React.createElement(EvisaWidgetPrivacyNote, { lang }))), `${lang} privacy page discloses the consent-gated eVisas embed and links the provider's privacy policy`);
  }

  const previousStatus = AFFILIATE_OFFER_REGISTRY.evisas.status;
  try {
    AFFILIATE_OFFER_REGISTRY.evisas.status = "paused";
    const allHidden = cases.every((entry) => entry.render("en") === "" && entry.render("bn") === "") &&
      render(React.createElement(EvisaHomeSection, { lang: "en" })) === "" &&
      Object.keys(EVISAS_BLOG_PLACEMENTS).every((slug) => render(React.createElement(EvisaBlogBanner, { slug, lang: "bn" })) === "") &&
      Object.keys(expectedUrls).filter((key) => key !== "general").every((key) => evisasCampaignUrl(key as EvisaCampaignKey) === "") &&
      evisasPersonalPageUrl() === "" &&
      resolveBlogAffiliateUrl({ provider: "evisas", campaign: "morocco", headline: "", body: "" }) === "";
    check(allHidden, "pausing eVisas removes account/campaign links and their panels across both renderers");
  } finally {
    AFFILIATE_OFFER_REGISTRY.evisas.status = previousStatus;
  }
  check(
    ["nepal-visa", "saudi-arabia-visa", "malaysia-visa", "singapore-visa"].every((visaId) => render(React.createElement(EvisaVisaPanel, { visaId })) === "") &&
      render(React.createElement(EvisaDestinationPlacement, { guideId: "nepal-guide", lang: "en" })) === "",
    "unmapped visa and destination pages do not inherit a generic eVisas offer",
  );

  /*
   * Eligibility guard for every destination guide, not just Thailand.
   *
   * A Bangladeshi reader must never be sent to eVisas for a destination their
   * passport cannot buy from eVisas. Two outcomes are legitimate:
   *   - the country is on the dated Bangladeshi-passport list, or
   *   - the block is declared in EVISAS_QUALIFIED_GUIDES, which means it is
   *     addressed to other-passport readers and names the exclusion. The
   *     Thailand-specific assertions below prove that from the emitted HTML.
   * Anything else fails. The old coverage tested only Thailand, so London
   * shipped an unqualified UK campaign link until 24 December 2026.
   */
  const bdList = EVISAS_BANGLADESH_DESTINATIONS as readonly string[];
  const qualified = EVISAS_QUALIFIED_GUIDES as readonly string[];
  const ineligibleGuides = Object.entries(EVISAS_DESTINATION_CAMPAIGNS)
    .filter(([guideId]) => {
      const country = EVISAS_GUIDE_COUNTRY[guideId];
      return !country || (!bdList.includes(country) && !qualified.includes(guideId));
    })
    .map(([guideId]) => guideId);
  const staleQualifications = qualified.filter((guideId) => !EVISAS_DESTINATION_CAMPAIGNS[guideId]);
  check(
    ineligibleGuides.length === 0 &&
      staleQualifications.length === 0 &&
      EVISAS_GUIDE_COUNTRY["london-guide"] === "United Kingdom" &&
      EVISAS_DESTINATION_CAMPAIGNS["london-guide"] === undefined,
    `no destination guide links Bangladeshi readers to eVisas for an ineligible country [unqualified: ${ineligibleGuides.join(", ")}] [stale exceptions: ${staleQualifications.join(", ")}]`,
  );

  // /visa-assistance
  const vaIssues: string[] = [];
  for (const lang of ["en", "bn"] as const) {
    const file = path.join(dist, lang === "bn" ? "bn" : "", "visa-assistance.html");
    const html = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
    const root = parse(html);
    if (!html) {
      vaIssues.push(`${lang}: missing page`);
      continue;
    }
    const expectedHtml = render(React.createElement(EvisaBanner, { size: "horizontal", lang, placement: "evisas_visa_assistance_banner" }));
    if (active && !html.includes(expectedHtml)) {
      vaIssues.push(`${lang}: missing banner HTML`);
    }
    const bannerContainer = root.querySelector('[data-evisa-banner="horizontal"]');
    if (active && !bannerContainer) {
      vaIssues.push(`${lang}: missing banner element`);
    } else if (active && bannerContainer) {
      const bannerLink = bannerContainer.querySelector('a');
      if (
        !bannerLink ||
        bannerLink.getAttribute("href") !== expectedUrls.general ||
        bannerLink.getAttribute("data-affiliate-placement") !== "evisas_visa_assistance_banner" ||
        bannerLink.getAttribute("target") !== "_blank" ||
        !["noopener", "noreferrer", "sponsored"].every((token) => bannerLink.getAttribute("rel")?.split(/\s+/).includes(token))
      ) {
        vaIssues.push(`${lang}: banner anchor incorrect`);
      }
      const picture = bannerContainer.querySelector("picture");
      if (lang === "en" && !picture) vaIssues.push(`${lang}: missing responsive picture`);
      const adWords = lang === "bn" ? ["বিজ্ঞাপন", "বেসরকারি"] : ["Advertisement", "Private"];
      const caption = bannerContainer.querySelector("figcaption")?.textContent ?? "";
      if (!adWords.every((word) => caption.includes(word))) vaIssues.push(`${lang}: ad not labelled`);
    }
    const primaryApplyLink = root.querySelector('[data-affiliate-placement="evisas_visa_assistance_primary"]');
    const personalPageLinks = root.querySelectorAll('[data-affiliate-placement="evisas_visa_assistance_personal_page"]');
    const personalPageLink = personalPageLinks[0];
    if (active && (
      !primaryApplyLink ||
      primaryApplyLink.getAttribute("href") !== expectedUrls.general ||
      primaryApplyLink.getAttribute("target") !== "_blank" ||
      !["noopener", "noreferrer", "sponsored"].every((token) => primaryApplyLink.getAttribute("rel")?.split(/\s+/).includes(token))
    )) vaIssues.push(`${lang}: primary application anchor incorrect`);
    if (active && (
      personalPageLinks.length !== 1 ||
      !personalPageLink ||
      personalPageLink.getAttribute("href") !== EVISAS_PERSONAL_PAGE_URL ||
      personalPageLink.getAttribute("target") !== "_blank" ||
      !["noopener", "noreferrer", "sponsored"].every((token) => personalPageLink.getAttribute("rel")?.split(/\s+/).includes(token)) ||
      !personalPageLink.textContent.includes(lang === "bn" ? "URAL-এর eVisas পার্টনার পেজ দেখুন" : "Visit URAL’s eVisas partner page")
    )) vaIssues.push(`${lang}: secondary personal-page anchor incorrect`);
    if (!active && (bannerContainer || primaryApplyLink || personalPageLink)) vaIssues.push(`${lang}: eVisas placement present while paused`);
  }
  check(vaIssues.length === 0, `eVisas /visa-assistance placement matches React, keeps exact primary and secondary partner URLs, and shows disclosed ads [${vaIssues.join("; ")}]`);
  const fixture = '<a href="https://evisas.com/?ref=uraltravel&amp;sid=dubai" target="_blank" rel="noopener noreferrer sponsored" data-affiliate-placement="test">UAE visa options</a>';
  check(inspectLinks(fixture, expectedUrls.uae) && !inspectLinks(fixture.replace("sid=dubai", "sid=thailand"), expectedUrls.uae) && !inspectLinks(fixture.replace(" noreferrer sponsored", " noreferrer"), expectedUrls.uae), "eVisas attribution guard rejects a wrong destination campaign and a missing sponsored label (negative controls)");
  window.happyDOM.abort();
}
