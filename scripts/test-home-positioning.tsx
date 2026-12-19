import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Window } from "happy-dom";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Language } from "../src/translations";

// Catches exclusive first-paint/hydrated copy, missing BN FAQs and a schema
// describing answers that the reader cannot see. Render the real App, not a mock.
const win = new Window({ url: "https://uraltravel.co.uk/" });
const scope = globalThis as unknown as Record<string, unknown>;
scope.window = win; scope.document = win.document;
const { default: App } = await import("../src/App");
const subtitle = {
  en: "Source-backed travel guides, global flight search and practical next steps for your passport and departure.",
  bn: "নির্ভরযোগ্য সূত্রভিত্তিক ভ্রমণ গাইড, বিশ্বজুড়ে ফ্লাইট খোঁজা এবং আপনার পাসপোর্ট ও যাত্রার স্থান অনুযায়ী পরবর্তী ধাপের ব্যবহারিক নির্দেশনা।",
};
const headlines = {
  en: "Plan Your Trip From Anywhere",
  bn: "যেকোনো স্থান থেকে ভ্রমণ পরিকল্পনা করুন স্মার্টভাবে",
};
const text = (element: Element | null) => element?.textContent?.replace(/\s+/g, " ").trim() ?? "";
function parse(html: string) { const doc = win.document.implementation.createHTMLDocument(); doc.documentElement.innerHTML = html; return doc; }
function assertHomeHero(doc: Document, lang: Language, version: "mounted" | "saved" | "source") {
  const context = `${lang} ${version}`;
  const hero = doc.querySelector(".hero-bg");
  assert.ok(hero, `${context}: the original hero remains`);
  const h1 = hero.querySelector("h1");
  assert.equal(doc.querySelectorAll("h1").length, 1, `${context}: one homepage H1`);
  assert.equal([h1?.firstChild?.textContent?.trim(), text(h1?.querySelector("span") ?? null)].join(" "), headlines[lang], `${context}: keep the approved headline`);
  assert.equal(text(h1?.nextElementSibling ?? null), subtitle[lang], `${context}: keep the approved subtitle`);
  const prefix = lang === "bn" ? "/bn" : "";
  assert.deepEqual(
    [...hero.querySelectorAll("a")].map(link => link.getAttribute("href")),
    version === "mounted" ? ["#live-flight-search", "#global-hotel-search"] : [`${prefix}/flights`, `${prefix}/hotels`],
    `${context}: keep both search actions without the plain Bangladesh link`,
  );
  assert.doesNotMatch(
    text(hero).replace(subtitle[lang], ""),
    /Source-backed guides|Global flight search|Display currency choice|Bangladesh departure expertise|সূত্রভিত্তিক গাইড|বিশ্বজুড়ে ফ্লাইট খোঁজা|দেখার মুদ্রা|বাংলাদেশ থেকে যাত্রার বিশেষ গাইড/i,
    `${context}: no repeated capability pills in the hero`,
  );
  if (version === "source") return;
  const strip = hero.nextElementSibling;
  assert.equal(strip?.tagName, "NAV", `${context}: replace the existing post-hero strip in place with navigation`);
  assert.ok(strip?.getAttribute("aria-label"), `${context}: name the navigation landmark`);
  const links = [...strip!.querySelectorAll("a")];
  const nativeLinks = links.filter(link => !link.getAttribute("target"));
  assert.deepEqual(nativeLinks.map(link => link.getAttribute("href")), ["/uk", `${prefix}/bangladesh`, `${prefix}/tools`], `${context}: three native links, UK first, with actual locale paths`);
  assert.deepEqual(nativeLinks.map(text), lang === "en"
    ? ["UK travel guides", "Bangladesh guides", "Planning tools"]
    : ["যুক্তরাজ্য থেকে ভ্রমণের গাইড ইংরেজিতে", "বাংলাদেশ থেকে ভ্রমণের গাইড", "ভ্রমণ পরিকল্পনার টুল"], `${context}: clear link names and visible English-only disclosure in Bengali`);
  if (lang === "bn") assert.equal(nativeLinks[0].getAttribute("hreflang"), "en", `${context}: the UK destination is in English`);
  const visaLink = links.find(link => link.getAttribute("target") === "_blank");
  assert.ok(visaLink, `${context}: visa assistance opens eVisas in a new tab`);
  assert.equal(visaLink.getAttribute("rel"), "noopener noreferrer sponsored", `${context}: visa assistance affiliate attributes`);
  assert.match(visaLink.getAttribute("href") ?? "", /^https:\/\/evisas\.com\//, `${context}: visa assistance uses the eVisas partner URL`);
  assert.match(text(visaLink), lang === "en" ? /Visa assistance/ : /ভিসা সহায়তা/, `${context}: clear visa assistance label`);
  assert.match(text(strip!), lang === "en" ? /URAL may earn a commission/ : /কমিশন পেতে পারে/, `${context}: visible affiliate disclosure`);
}
function pairs(doc: Document) {
  const section = doc.querySelector('[aria-labelledby="home-faqs"]');
  return Array.from(section?.querySelectorAll("h3") ?? []).map(heading => ({ question: text(heading), answer: text(heading.nextElementSibling) }));
}
const rendered: Partial<Record<Language, Document>> = {};
try {
  for (const lang of ["en", "bn"] as const) {
    win.location.href = `https://uraltravel.co.uk/${lang === "bn" ? "bn/" : ""}`;
    const doc = parse(renderToStaticMarkup(React.createElement(App))) as unknown as Document;
    rendered[lang] = doc;
    assertHomeHero(doc, lang, "mounted");
    assert.equal(pairs(doc).length, 4, `${lang}: four visible orientation FAQs`);
    for (const id of ["live-flight-search", "global-hotel-search"]) {
      assert.ok(doc.getElementById(id), `${lang}: mounted shortcut #${id} has a real target`);
    }
  }
  const { getHomeFaqs, getHomeFaqHeading } = await import("../src/data/homeFaqs");
  const { getHomePositioning } = await import("../src/data/homePositioning");
  const { generateFAQSchema } = await import("../src/hooks/useSeoMeta");
  assert.deepEqual(getHomePositioning("en").h1Lines, ["Plan Your Trip", "From Anywhere"]);
  // The source shell is also served by SPA-only builds, before prerendering.
  const shell = parse(readFileSync(new URL("../index.html", import.meta.url), "utf8")) as unknown as Document;
  assertHomeHero(shell, "en", "source");
  assert.equal(shell.title, getHomePositioning("en").title, "First-paint source title must make the same international promise");
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    assert.equal(shell.querySelector(selector)?.getAttribute("content"), getHomePositioning("en").title);
  }
  for (const lang of ["en", "bn"] as const) {
    const faqs = getHomeFaqs(lang);
    const copy = getHomePositioning(lang);
    assert.equal(copy.subtitle, subtitle[lang]);
    assert.deepEqual(pairs(rendered[lang]!), faqs, `${lang}: visible questions/answers equal the localized records`);
    assert.equal(text(rendered[lang]!.querySelector("#home-faqs")), getHomeFaqHeading(lang));
    assert.ok(!/\d/.test(faqs.map(faq => faq.answer).join(" ")), "Orientation FAQs carry no inherited price/quota estimates");
    const schema = generateFAQSchema(faqs) as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    assert.deepEqual(schema.mainEntity.map(item => ({ question: item.name, answer: item.acceptedAnswer.text })), pairs(rendered[lang]!));
    if (process.argv.includes("--built")) {
      const saved = parse(readFileSync(new URL(lang === "bn" ? "../dist/bn/index.html" : "../dist/index.html", import.meta.url), "utf8")) as unknown as Document;
      assertHomeHero(saved, lang, "saved");
      assert.deepEqual(pairs(saved), faqs, `${lang}: saved FAQ matches React`);
      assert.equal(saved.title, copy.title);
      assert.equal(saved.querySelector('meta[name="description"]')?.getAttribute("content"), copy.description);
      const nodes = Array.from(saved.querySelectorAll('script[type="application/ld+json"]')).flatMap(script => { const node = JSON.parse(script.textContent ?? "{}"); return node["@graph"] ?? [node]; });
      const faqNodes = nodes.filter(node => node["@type"] === "FAQPage");
      assert.equal(faqNodes.length, 1, `${lang}: exactly one saved FAQPage`);
      assert.deepEqual(faqNodes[0].mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => ({ question: item.name, answer: item.acceptedAnswer.text })), pairs(saved));
      for (const path of ["/flights", "/hotels", "/visa", "/destinations", "/umrah", "/tools", "/blog"]) {
        assert.ok(saved.querySelector(`a[href="${lang === "bn" ? "/bn" : ""}${path}"]`), `${lang}: saved action ${path} retained`);
      }
    }
  }
  console.log(`PASS home_hero_is_simplified_and_guides_are_linked_in_order; home_faqs_are_bilingual_and_schema_matches_visible_answers${process.argv.includes("--built") ? "; saved EN/BN parity" : ""}`);
} finally { await win.happyDOM.abort(); }
