/**
 * `whatsapp_purpose` — the vocabulary GTM/GA4 will report on.
 *
 * Why this suite exists. The measurement runbook asks the owner to create a GTM
 * Data Layer Variable and a GA4 event parameter for `whatsapp_purpose`. If the
 * site emits a different key, or a different set of values than the runbook
 * documents, the owner's dashboard work is wasted and the failure is silent: an
 * unfilled GTM variable looks identical to a page nobody clicked. So the key and
 * the value vocabulary are pinned here, and the runbook is read back as a file
 * to prove the documentation still names them.
 *
 * `whatsapp_purpose` is a placement label ("which button, on which kind of
 * page"). It is not reader data: no number, no message text, no route typed by
 * the reader.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolveWhatsAppPurpose } from "../src/utils/analytics";

let assertions = 0;
function test(name: string, run: () => void) {
  run();
  assertions++;
  console.log(`PASS ${name}`);
}

const WA = "https://wa.me/8801784385335?text=hello";
const RUNBOOK = readFileSync(
  new URL("../docs/01-technical-seo-aeo/MEASUREMENT-RUNBOOK.md", import.meta.url),
  "utf8"
);
const ANALYTICS_SOURCE = readFileSync(new URL("../src/utils/analytics.ts", import.meta.url), "utf8");

const anchor = (href: string, dataset: Record<string, string> = {}) => ({ href, dataset });

test("an explicit data-whatsapp-purpose always wins", () => {
  assert.equal(resolveWhatsAppPurpose(anchor(WA, { whatsappPurpose: "floating_launcher" }), "/"), "floating_launcher");
  // Even on a route that maps to something else: the author's label is the answer.
  assert.equal(resolveWhatsAppPurpose(anchor(WA, { whatsappPurpose: "header_phone_link" }), "/contact"), "header_phone_link");
});

test("an existing affiliate placement is reused before guessing from the route", () => {
  assert.equal(
    resolveWhatsAppPurpose(anchor(WA, { affiliatePlacement: "blog_visa_cta" }), "/blog/kenya-visa"),
    "blog_visa_cta"
  );
});

test("route-derived purposes cover the entry points the runbook lists", () => {
  const cases: Array<[string, string]> = [
    ["/contact", "contact_page"],
    ["/bn/contact", "contact_page"],
    ["/umrah", "umrah_page"],
    ["/bn/umrah", "umrah_page"],
    ["/about", "about_page"],
    ["/partners", "partners_page"],
    ["/experiences/europe", "passes_page"],
    ["/attractions/burj-khalifa", "passes_page"],
    ["/visa/dubai-visa", "visa_page"],
    ["/blog/umrah-dubai-10-day-combo-trip-dhaka-multi-city-guide", "blog_post"],
    ["/costs/dubai-costs", "costs_page"],
    ["/flights/dhaka-dubai", "flights_page"],
    ["/some/other/page", "site_wide_launcher"],
  ];
  const wrong = cases
    .map(([pathname, expected]) => [pathname, expected, resolveWhatsAppPurpose(anchor(WA), pathname)] as const)
    .filter(([, expected, actual]) => expected !== actual)
    .map(([pathname, expected, actual]) => `${pathname}: expected ${expected}, got ${actual}`);
  assert.deepEqual(wrong, [], wrong.join("\n"));
});

test("sharing an article is not an enquiry", () => {
  // The share button is `wa.me/?text=` with no phone number. Counting it as an
  // enquiry would inflate the one number the answer desk is judged on.
  assert.equal(
    resolveWhatsAppPurpose(anchor("https://wa.me/?text=Read%20this"), "/blog/some-guide"),
    "share_article"
  );
  // A numbered link on the same page is still an enquiry.
  assert.equal(resolveWhatsAppPurpose(anchor(WA), "/blog/some-guide"), "blog_post");
});

test("the dataLayer payload carries the key and nothing identifying", () => {
  // The click handler must emit `whatsapp_purpose` on `whatsapp_click`, and the
  // payload must stay an explicit allowlist: no message text, no phone number.
  assert.match(ANALYTICS_SOURCE, /pushDataLayerEvent\("whatsapp_click",\s*\{[^}]*whatsapp_purpose:/s);
  assert.match(ANALYTICS_SOURCE, /pushDataLayerEvent\("whatsapp_inquiry",\s*\{[^}]*whatsapp_purpose:/s);
  const clickPayload = /pushDataLayerEvent\("whatsapp_click",\s*\{([^}]*)\}/s.exec(ANALYTICS_SOURCE)?.[1] ?? "";
  for (const forbidden of ["text:", "message", "email", "phone"]) {
    assert.ok(!clickPayload.includes(forbidden), `whatsapp_click payload carries ${forbidden}`);
  }
});

test("the runbook names the same key and the same values this file tests", () => {
  // The owner configures GTM from the runbook, not from this suite. If the two
  // drift, the container work silently produces empty parameters.
  assert.ok(RUNBOOK.includes("whatsapp_purpose"), "the runbook never names whatsapp_purpose");
  assert.ok(
    RUNBOOK.includes("DLV - whatsapp_purpose"),
    "the runbook is missing the GTM Data Layer Variable the owner must create"
  );
  for (const value of [
    "floating_launcher",
    "site_wide_launcher",
    "contact_page",
    "share_article",
    "tool_quote_handoff",
    "price_alert",
  ]) {
    assert.ok(RUNBOOK.includes(value), `the runbook does not document the value ${value}`);
  }
  assert.ok(
    RUNBOOK.includes("G-2EWKHC1KE1") && RUNBOOK.includes("GTM-TMPVL82B"),
    "the runbook must name the GA4 property and the container the task applies to"
  );
});

console.log(`\n${assertions} checks passed for whatsapp_purpose.`);
