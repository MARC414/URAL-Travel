const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  for (const [w, h, tag] of [[1440,900,"d"],[390,844,"m"]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    await page.goto("https://uraltravel.co.uk/", { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(2800);
    const els = await page.evaluate(() => {
      const cs = e => getComputedStyle(e);
      const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
      const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
      const inFold = e => { const r = e.getBoundingClientRect(); return vis(e) && r.top < innerHeight && r.bottom > 0; };
      const list = [...document.querySelectorAll("h1, h2, p, a, button, label, input, select, li, form")].filter(inFold);
      return list.map(e => { const r = e.getBoundingClientRect(); const t = txt(e); return { tag: e.tagName, y: Math.round(r.top), t: t.slice(0, 70), cls: e.className.toString().slice(0, 46) }; }).filter(x => x.y > 110);
    });
    console.log(`\n===== ${tag} first fold after header (${w}x${h}) ===== (${els.length})`);
    els.forEach(e => console.log(`  ${e.tag}@${e.y} «${e.t}» [${e.cls}]`));
    await ctx.close();
  }
  await browser.close();
})();
