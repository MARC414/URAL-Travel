const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  for (const [w, h, tag] of [[1440,900,"d"],[390,844,"m"]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    for (const [path, name] of [["/","home"],["/destinations","dest"],["/visa","visa"],["/experiences","exp"],["/blog","blog"]]) {
      await page.goto("https://uraltravel.co.uk" + path, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(2000);
      const d = await page.evaluate(() => {
        const cs = e => getComputedStyle(e);
        const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
        const textEls = [...document.querySelectorAll("h1,h2,h3,h4,h5,p,li,a,button,span,label,td,th,dt,dd,figcaption")].filter(e => vis(e) && (e.innerText || "").trim().length > 0 && e.children.length <= 2);
        const fs = {}; textEls.forEach(e => { const s = cs(e).fontSize; fs[s] = (fs[s] || 0) + 1; });
        const small = textEls.filter(e => parseFloat(cs(e).fontSize) <= 12).length;
        const total = textEls.length;
        // panels: white bordered rounded boxes
        const panels = [...document.querySelectorAll("section, div, article, aside, nav")].filter(e => { const s = cs(e); const r = e.getBoundingClientRect(); return vis(e) && r.height > 120 && parseFloat(s.borderTopWidth) > 0 && (s.backgroundColor === "rgb(255, 255, 255)" || s.backgroundColor.startsWith("oklch(0.98") ); }).length;
        const panelsWide = [...document.querySelectorAll("section, div, article, aside, nav")].filter(e => { const s = cs(e); const r = e.getBoundingClientRect(); return vis(e) && r.height > 120 && r.width > innerWidth * 0.7 && parseFloat(s.borderTopWidth) > 0 && s.backgroundColor === "rgb(255, 255, 255)"; }).length;
        // hero: first main child bottom
        const m = document.querySelector("main");
        const hero = m ? [...m.querySelectorAll("*")].filter(vis).find(e => /hero|min-h-\[/.test(e.className.toString()) && e.getBoundingClientRect().height > 300) : null;
        const heroR = hero ? hero.getBoundingClientRect() : null;
        // images per 1000px content
        const img = [...document.querySelectorAll("main img")].filter(vis).length;
        const docH = document.documentElement.scrollHeight;
        const links = [...document.querySelectorAll("main a")].filter(vis).length;
        // underlined-only inline links in paragraphs
        const pLinks = [...document.querySelectorAll("main p a")].filter(vis);
        const inFold = [...document.querySelectorAll("main h1,h2,p,a,button,label,input,select,li,form")].filter(e => { const r = e.getBoundingClientRect(); return vis(e) && r.top < innerHeight && r.bottom > 0; }).length;
        return { fs, small, total, smallPct: Math.round(100*small/total), panels, panelsWide, heroH: heroR ? Math.round(heroR.height) : null, heroW: heroR ? Math.round(heroR.width) : null, imgs: img, docH, screens: +(docH/innerHeight).toFixed(1), links, pLinks: pLinks.length, inFold };
      });
      console.log(`${tag} ${name}: small<=12px ${d.small}/${d.total} (${d.smallPct}%) | white bordered panels ${d.panels} (wide ${d.panelsWide}) | hero ${d.heroW}x${d.heroH} | imgs ${d.imgs} over ${d.screens} screens | links ${d.links} (in <p> ${d.pLinks}) | fold els ${d.inFold}`);
      if (tag === "d") console.log("   fs:", Object.entries(d.fs).sort((a,b)=>parseFloat(b[0])-parseFloat(a[0])).map(([k,v])=>k+"×"+v).join("  "));
    }
    await ctx.close();
  }
  await browser.close();
})();
