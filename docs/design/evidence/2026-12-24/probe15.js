const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  // 1) genuine multi-line labels in tab/filter groups
  for (const [w, h, tag] of [[1440,900,"d"],[390,844,"m"]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    for (const [path, name] of [["/","home"],["/blog","blog"],["/experiences","exp"],["/attractions","attractions"]]) {
      await page.goto("https://uraltravel.co.uk" + path, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(2000);
      const d = await page.evaluate(() => {
        const cs = e => getComputedStyle(e);
        const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
        const lineCount = e => {
          const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n; const tops = new Set();
          while ((n = w.nextNode())) { if (n.textContent.trim().length < 2) continue; const rg = document.createRange(); rg.selectNodeContents(n); [...rg.getClientRects()].filter(r => r.width > 1).forEach(r => tops.add(Math.round(r.top / 8))); }
          return tops.size;
        };
        // candidate filter/tab bars: flex rows with >=3 clickable children
        const bars = [...document.querySelectorAll("div, nav, ul")].filter(b => { const s = cs(b); const k = [...b.children].filter(c => c.tagName === "BUTTON" || c.tagName === "A"); return k.length >= 3 && (s.display === "flex" || s.display === "grid") && b.getBoundingClientRect().width > 150; });
        const out = bars.map(b => {
          const kids = [...b.children].filter(c => c.getBoundingClientRect().width > 0);
          const hs = kids.map(c => Math.round(c.getBoundingClientRect().height));
          const ws = kids.map(c => Math.round(c.getBoundingClientRect().width));
          const xs = kids.map(c => Math.round(c.getBoundingClientRect().left + scrollX));
          const ys = kids.map(c => Math.round(c.getBoundingClientRect().top + scrollY));
          const s = cs(b);
          return { cls: b.className.toString().slice(0, 64), n: kids.length, wrap: s.flexWrap, ovX: s.overflowX, clip: b.scrollWidth > b.clientWidth + 2, hidden: Math.max(0, b.scrollWidth - b.clientWidth), fade: s.maskImage !== "none" || s.webkitMaskImage !== "none", rows: new Set(ys).size, maxH: Math.max(...hs), minH: Math.min(...hs), unevenH: new Set(hs).size > 1, multiLine: kids.filter(c => lineCount(c) > 1).length, sample: kids.slice(0, 3).map(c => `«${txt(c).slice(0, 20)}» L${lineCount(c)} ${Math.round(c.getBoundingClientRect().width)}x${Math.round(c.getBoundingClientRect().height)} fs${cs(c).fontSize}`) };
        }).filter(b => b.rows >= 1 && b.n >= 3).slice(0, 8);
        return out;
      });
      console.log(`\n== ${tag} ${name} ==`);
      d.forEach(b => console.log(`  [${b.cls}] n=${b.n} rows=${b.rows} wrap=${b.wrap} ovX=${b.ovX} clip=${b.clip}(${b.hidden}px) fade=${b.fade} unevenH=${b.unevenH} h=${b.minH}-${b.maxH} multiLine=${b.multiLine} :: ${b.sample.join(' | ')}`));
    }
    await ctx.close();
  }
  // 2) cookie banner height on mobile first visit
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p2 = await c2.newPage();
  await p2.goto("https://uraltravel.co.uk/", { waitUntil: "domcontentloaded", timeout: 45000 }); await p2.waitForTimeout(2500);
  const cb = await p2.evaluate(() => { const els = [...document.querySelectorAll("div")].filter(d => getComputedStyle(d).position === "fixed" && /Cookie & Privacy/i.test(d.innerText || "") && d.getBoundingClientRect().height > 40); const e = els.sort((a,b)=>a.getBoundingClientRect().height-b.getBoundingClientRect().height)[0] || els[0]; return e ? { h: Math.round(e.getBoundingClientRect().height), top: Math.round(e.getBoundingClientRect().top), vh: innerHeight, pct: Math.round(100*e.getBoundingClientRect().height/innerHeight) } : null; });
  console.log("\nMOBILE COOKIE BANNER:", JSON.stringify(cb));
  await c2.close();
  await browser.close();
})();
