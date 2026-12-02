import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Red test for the shared photographic card. It should fail until
// src/components/EditorialCard.tsx exists and meets the contract.

async function main() {
  const { EditorialCard } = await import("../src/components/EditorialCard");

  const base = {
    eyebrow: "Visa & entry rules",
    title: "Check the visa before you book",
    description: "Country-by-country checklists with the official source.",
    ctaLabel: "Open visa guides",
    href: "/visa",
    lang: "en" as const,
    variant: "horizontal" as const,
  };

  // 1. One anchor, no nested interactive elements.
  const withImage = renderToStaticMarkup(
    React.createElement(EditorialCard, {
      ...base,
      image: { src: "/assets/images/about_mid_desk_20261117-1200.webp", alt: "A ticked checklist on a desk." },
    }),
  );
  assert.equal((withImage.match(/<a\b/g) ?? []).length, 1, "exactly one anchor");
  assert.match(withImage, /href="\/visa"/, "single href");
  assert.doesNotMatch(withImage, /<a[^>]*>[\s\S]*<a\b/, "no nested anchor");
  assert.doesNotMatch(withImage, /<button\b/, "no nested button");

  // 2. Content pieces are all present.
  assert.match(withImage, /Visa &amp; entry rules/, "eyebrow rendered");
  assert.match(withImage, /<h3[^>]*>Check the visa before you book<\/h3>/, "title is an h3");
  assert.match(withImage, /Country-by-country checklists with the official source\./, "description rendered");
  assert.match(withImage, /Open visa guides/, "CTA rendered");

  // 3. Variant hook + no layout-thrash / full-width image classes.
  assert.match(withImage, /data-variant="horizontal"/, "variant attribute");
  assert.doesNotMatch(withImage, /transition-all/, "no transition-all");
  assert.doesNotMatch(withImage, /100vw/, "no 100vw");

  // 4. Image branch uses ResponsiveImage contract (picture + img + srcset + lazy).
  assert.match(withImage, /<picture\b/, "ResponsiveImage picture wrapper");
  assert.match(withImage, /<img\b[^>]*loading="lazy"/, "lazy image");
  assert.match(withImage, /srcset=/i, "srcset present");
  assert.match(withImage, /alt="A ticked checklist on a desk\."/, "alt preserved");

  // 5. Placeholder branch: no <img>, role="img", data attribute.
  const placeholder = renderToStaticMarkup(React.createElement(EditorialCard, { ...base }));
  assert.doesNotMatch(placeholder, /<img\b/, "no img in placeholder");
  assert.match(placeholder, /aria-hidden="true"/, "decorative placeholder");
  assert.match(placeholder, /data-editorial-card-placeholder/, "placeholder marker");

  // 6. Bengali eyebrow must not be uppercased or widely tracked.
  const bn = renderToStaticMarkup(
    React.createElement(EditorialCard, { ...base, eyebrow: "ভিসা ও প্রবেশ নিয়ম", lang: "bn" as const }),
  );
  assert.doesNotMatch(bn, /uppercase/, "no uppercase on Bengali eyebrow");
  assert.doesNotMatch(bn, /tracking-wider/, "no wide tracking on Bengali eyebrow");

  console.log("test-editorial-card: all assertions passed");
}

main().catch((err) => {
  console.error("test-editorial-card FAILED");
  console.error(err);
  process.exit(1);
});
