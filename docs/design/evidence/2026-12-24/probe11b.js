const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("https://uraltravel.co.uk/", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForTimeout(2800);
  const r = await page.evaluate(() => {
    const cs = e => getComputedStyle(e);
    const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
    const inFold = e => { const r = e.getBoundingClientRect(); return vis(e) && r.top < innerHeight && r.bottom > 0; };
    const all = [...document.querySelectorAll("h1, h2, p, a, button, label, input, select, li, form")];
    return { main: !!document.querySelector("main"), total: all.length, inFold: all.filter(inFold).length };
  });
  console.log(JSON.stringify(r));
  await browser.close();
})();
