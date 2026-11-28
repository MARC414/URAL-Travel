import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

// RED test for the homepage editorial card section. It must fail until the
// section exists and the old button-only panel is removed from App.tsx.

async function main() {
  const { HomeEditorialCardsSection } = await import("../src/components/HomeEditorialCardsSection");

  const en = renderToStaticMarkup(React.createElement(HomeEditorialCardsSection, { lang: "en" }));
  const bn = renderToStaticMarkup(React.createElement(HomeEditorialCardsSection, { lang: "bn" }));

  // One section, one H2, four cards in each locale.
  for (const [markup, label] of [[en, "en"], [bn, "bn"]] as const) {
    assert.equal((markup.match(/data-home-editorial-cards/g) ?? []).length, 1, `${label}: one section`);
    assert.equal((markup.match(/<h2\b/g) ?? []).length, 1, `${label}: one h2`);
    assert.equal((markup.match(/<h3\b/g) ?? []).length, 4, `${label}: four h3`);
    assert.equal((markup.match(/data-editorial-card=""/g) ?? []).length, 4, `${label}: four cards`);
    assert.equal((markup.match(/<a\b/g) ?? []).length, 4, `${label}: four anchors`);
    assert.doesNotMatch(markup, /<button\b/, `${label}: no buttons`);
    assert.doesNotMatch(markup, /https?:\/\//, `${label}: no third-party hrefs`);
    assert.doesNotMatch(markup, /transition-all|100vw/, `${label}: no layout-thrash classes`);
  }

  assert.match(en, /Before you book: visa, costs and flights/, "EN H2");
  assert.match(bn, /বুকিংয়ের আগে: ভিসা, খরচ ও ফ্লাইট/, "BN H2");
  assert.match(en, /Start here/, "EN eyebrow");
  assert.match(bn, /এখান থেকে শুরু করুন/, "BN eyebrow");

  for (const href of ["/visa", "/visa-assistance", "/costs", "/flights"]) {
    assert.ok(en.includes(`href="${href}"`), `EN link ${href}`);
  }
  for (const href of ["/bn/visa", "/bn/visa-assistance", "/bn/costs", "/bn/flights"]) {
    assert.ok(bn.includes(`href="${href}"`), `BN link ${href}`);
  }

  // No placeholder is allowed to ship as a broken image.
  assert.doesNotMatch(en, /src=""/, "no empty src");
  assert.doesNotMatch(bn, /src=""/, "no empty src");

  // The old button-only panel is gone from the homepage source.
  const app = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert.ok(app.includes("<HomeEditorialCardsSection"), "section wired into App.tsx");
  assert.doesNotMatch(app, /Everything You Need Before You Book/, "old EN panel heading removed");
  assert.doesNotMatch(app, /বুকিং করার আগে যা যা জানা প্রয়োজন/, "old BN panel heading removed");

  console.log("test-home-editorial-section: all assertions passed");
}

main().catch((err) => {
  console.error("test-home-editorial-section FAILED");
  console.error(err);
  process.exit(1);
});
