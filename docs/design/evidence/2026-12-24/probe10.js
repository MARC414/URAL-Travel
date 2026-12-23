const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  for (const w of [1440, 768, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("https://uraltravel.co.uk/", { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(2000);
    const d = await page.evaluate(() => {
      const cs = e => getComputedStyle(e);
      const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
      const grp = [...document.querySelectorAll("div")].find(d => { const s = cs(d); return s.overflowX === "auto" && s.display === "flex" && d.children.length === 4 && /pickup/i.test(d.innerText); });
      if (!grp) return null;
      const out = [...grp.children].map(c => { const rg = document.createRange(); rg.selectNodeContents(c); const rects = [...rg.getClientRects()].filter(r => r.width > 1); const cr = c.getBoundingClientRect(); const tops = [...new Set(rects.map(r => Math.round(r.top)))]; return { t: txt(c), btn: { x: Math.round(cr.x), w: Math.round(cr.width), h: Math.round(cr.height), top: Math.round(cr.top) }, lines: tops.length, textRects: rects.map(r => ({ y: Math.round(r.top), h: Math.round(r.height), w: Math.round(r.width) })), overflowBottom: Math.round(Math.max(...rects.map(r => r.bottom)) - cr.bottom) }; });
      return { grpW: grp.clientWidth, grpScroll: grp.scrollWidth, grpRect: { x: Math.round(grp.getBoundingClientRect().x), w: Math.round(grp.getBoundingClientRect().width) }, out };
    });
    console.log(`\n== ${w}px ==`); console.log(JSON.stringify(d, null, 1));
    await ctx.close();
  }
  await browser.close();
})();
