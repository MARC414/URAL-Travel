const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const pages = [["/blog","blog"],["/experiences","exp"],["/visa","visa"],["/destinations","dest"]];
  for (const w of [768, 1024, 1280]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    for (const [path, name] of pages) {
      await page.goto("https://uraltravel.co.uk" + path, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(1800);
      const d = await page.evaluate(() => {
        const cs = e => getComputedStyle(e);
        const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ").slice(0, 30);
        const bars = [...document.querySelectorAll("div")].filter(d => { const s = cs(d); return (s.overflowX === "auto" || s.overflowX === "scroll") && s.display === "flex" && d.children.length >= 2; }).map(d => ({ cls: d.className.toString().slice(0, 58), clientW: d.clientWidth, scrollW: d.scrollWidth, clipped: d.scrollWidth > d.clientWidth + 2, hiddenPx: Math.max(0, d.scrollWidth - d.clientWidth), items: d.children.length, visItems: [...d.children].filter(c => { const r = c.getBoundingClientRect(); return r.right <= d.getBoundingClientRect().right + 2 && r.width > 0; }).length, multiline: [...d.children].filter(c => { const rg = document.createRange(); rg.selectNodeContents(c); return new Set([...rg.getClientRects()].filter(r => r.width > 1).map(r => Math.round(r.top))).size > 1; }).length, h: Math.round(d.getBoundingClientRect().height) }));
        return { title: document.title.slice(0, 40), bars };
      });
      console.log(`\n== ${w}px ${name} ==`);
      d.bars.forEach(b => console.log(`  clip=${b.clipped} hidden=${b.hiddenPx}px items=${b.visItems}/${b.items} multiline=${b.multiline} h=${b.h} | ${b.cls}`));
    }
    await ctx.close();
  }
  await browser.close();
})();
