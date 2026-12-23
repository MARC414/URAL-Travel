const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const pages = [["/","home"],["/blog","blog"],["/experiences","exp"],["/visa","visa"],["/destinations","dest"],["/tools","tools"],["/flights","flights"],["/hotels","hotels"],["/costs","costs"]];
  for (const [w, h, tag] of [[1440,900,"d"],[390,844,"m"]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    for (const [path, name] of pages) {
      await page.goto("https://uraltravel.co.uk" + path, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(1800);
      const d = await page.evaluate(() => {
        const cs = e => getComputedStyle(e);
        const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
        const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
        // true text wrapping: measure text nodes only
        const wrap = e => {
          const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim().length > 1 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
          let n, tops = new Set();
          while ((n = walker.nextNode())) { const rg = document.createRange(); rg.selectNodeContents(n); [...rg.getClientRects()].filter(r => r.width > 1).forEach(r => tops.add(Math.round(r.top))); }
          return tops.size;
        };
        const els = [...document.querySelectorAll("a, button, [role='tab'], li, span, h1, h2, h3, h4, p, label, td, th")].filter(vis);
        const wrapped = els.filter(e => wrap(e) > 1 && txt(e).length > 2 && !e.querySelector("p, div, ul, li, h1, h2, h3, h4, table, img")).map(e => ({ tag: e.tagName, t: txt(e).slice(0, 46), lines: wrap(e), h: Math.round(e.getBoundingClientRect().height), fs: cs(e).fontSize, lh: cs(e).lineHeight, ws: cs(e).whiteSpace, cls: e.className.toString().slice(0, 54) })).slice(0, 14);
        // clipped text (overflow hidden & scrollHeight > clientHeight)
        const clipped = els.filter(e => { const s = cs(e); return (s.overflow === "hidden" || s.overflowY === "hidden") && e.scrollHeight > e.clientHeight + 2 && txt(e); }).slice(0, 5).map(e => ({ t: txt(e).slice(0, 40), sh: e.scrollHeight, ch: e.clientHeight }));
        const fold = { h: innerHeight, h1Bottom: (() => { const q = document.querySelector("h1"); if (!q) return null; const r = q.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), visible: r.top < innerHeight && r.bottom > 0 }; })(), ctaBelow: (() => { const q = [...document.querySelectorAll("main a, main button")].filter(vis).find(a => a.getBoundingClientRect().top > 100); return q ? { t: txt(q).slice(0, 30), bottom: Math.round(q.getBoundingClientRect().bottom), inFold: q.getBoundingClientRect().bottom <= innerHeight } : null; })(), firstSectionTop: (() => { const m = document.querySelector("main"); const k = m ? [...m.children].filter(vis)[0] : null; return k ? Math.round(k.getBoundingClientRect().top) : null; })() };
        const screens = +(document.documentElement.scrollHeight / innerHeight).toFixed(1);
        return { wrapped, clipped, fold, screens, docH: document.documentElement.scrollHeight };
      });
      console.log(`\n== ${tag} ${name} (docH ${d.docH}, ${d.screens} screens) fold=${JSON.stringify(d.fold)} ==`);
      d.wrapped.forEach(x => console.log(`  WRAP L${x.lines} [${x.tag}] «${x.t}» h${x.h} fs${x.fs} lh${x.lh} ws=${x.ws} | ${x.cls}`));
      d.clipped.forEach(x => console.log(`  CLIP «${x.t}» ${x.sh}>${x.ch}`));
    }
    await ctx.close();
  }
  await browser.close();
})();
