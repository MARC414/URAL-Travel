const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  for (const [vw, vh, tag] of [[1440,900,"d"],[390,844,"m"]]) {
    const page = await browser.newPage({ viewport: { width: vw, height: vh } });
    await page.goto("https://uraltravel.co.uk/blog", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(2500);
    const d = await page.evaluate(() => {
      const cs = e => getComputedStyle(e);
      const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
      const R = e => { const r = e.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
      const nav = document.querySelector("header nav, .ural-primary-nav, header");
      const navLinks = [...document.querySelectorAll("header a, header button")].filter(e => e.getBoundingClientRect().width > 0).map(a => ({ t: txt(a).slice(0, 26), fs: cs(a).fontSize, fw: cs(a).fontWeight, color: cs(a).color, bg: cs(a).backgroundColor, h: Math.round(a.getBoundingClientRect().height), pad: cs(a).padding, br: cs(a).borderRadius })).slice(0, 16);
      const tabBars = [...document.querySelectorAll("div")].filter(d => { const s = cs(d); return (s.overflowX === "auto" || s.overflowX === "scroll") && s.display === "flex"; }).map(d => {
        const kids = [...d.children].filter(k => k.getBoundingClientRect().width > 0);
        const over = kids.map(k => ({ t: txt(k).slice(0, 24), h: Math.round(k.getBoundingClientRect().height), sh: k.scrollHeight, ch: k.clientHeight, overflows: k.scrollHeight > k.clientHeight + 1, lh: cs(k).lineHeight, py: cs(k).paddingTop }));
        const s = cs(d);
        return { cls: d.className.toString().slice(0, 80), fade: s.maskImage !== "none" || s.webkitMaskImage !== "none", scrollbar: s.scrollbarWidth, clientW: d.clientWidth, scrollW: d.scrollWidth, over };
      });
      // first blog card internal structure
      const card = [...document.querySelectorAll("main a")].find(a => a.getBoundingClientRect().height > 150);
      const cardParts = card ? [...card.querySelectorAll("img, h2, h3, p, span, time")].slice(0, 10).map(e => ({ tag: e.tagName, t: txt(e).slice(0, 44), fs: cs(e).fontSize, fw: cs(e).fontWeight, color: cs(e).color, r: R(e) })) : [];
      // only content above the fold
      const fold = { h1: (() => { const h = document.querySelector("h1"); return h ? { fs: cs(h).fontSize, r: R(h) } : null; })(), h1Visible: (() => { const h = document.querySelector("h1"); if (!h) return false; const r = h.getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; })() };
      return { vw: innerWidth, navLinks, tabBars, cardParts, fold };
    });
    console.log("==== " + tag + " ====");
    console.log(JSON.stringify(d, null, 1));
    await page.close();
  }
  await browser.close();
})();
