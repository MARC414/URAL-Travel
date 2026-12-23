const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("https://uraltravel.co.uk/blog", { waitUntil: "domcontentloaded", timeout: 45000 }); await page.waitForTimeout(1800);
  const d = await page.evaluate(() => {
    const bar = [...document.querySelectorAll("div")].find(d => getComputedStyle(d).overflowX === "auto" && d.querySelectorAll("[role=tab]").length >= 5);
    const s = getComputedStyle(bar);
    const r = bar.getBoundingClientRect();
    // find scrollbar height by comparing clientHeight/offsetHeight and by probing element at bottom edge
    const probe = bar.getBoundingClientRect();
    let sb = null;
    const inner = bar.querySelector("[role=tab]").getBoundingClientRect();
    return { rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, offsetH: bar.offsetHeight, clientH: bar.clientHeight, offsetW: bar.offsetWidth, clientW: bar.clientWidth, scrollH: bar.scrollHeight, scrollW: bar.scrollWidth, pad: s.padding, padB: s.paddingBottom, scrollbarW: s.scrollbarWidth, scrollbarColor: s.scrollbarColor, firstTabTop: Math.round(inner.top - r.top), firstTabBottom: Math.round(inner.bottom - r.top), barBottomGap: Math.round(r.bottom - inner.bottom), mask: s.maskImage };
  });
  console.log(JSON.stringify(d, null, 1));
  await browser.close();
})();
