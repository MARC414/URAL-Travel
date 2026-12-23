const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  for (const [vw, vh, tag] of [[1440,900,"d"],[390,844,"m"]]) {
    const page = await browser.newPage({ viewport: { width: vw, height: vh } });
    await page.goto("https://uraltravel.co.uk/", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(2500);
    const d = await page.evaluate(() => {
      const cs = e => getComputedStyle(e);
      const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ").slice(0, 70);
      const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
      const inFold = e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && vis(e); };
      const header = document.querySelector("header, .ural-site-header");
      const underHeader = document.elementsFromPoint(innerWidth / 2, (header ? header.getBoundingClientRect().bottom : 100) + 6).slice(0, 4).map(e => ({ tag: e.tagName, t: txt(e), cls: e.className.toString().slice(0, 50) }));
      // hero area: from header bottom to first section
      const heroImg = [...document.querySelectorAll("img")].filter(vis).slice(0, 4).map(i => ({ alt: (i.alt || "").slice(0, 50), r: (() => { const r = i.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), y: Math.round(r.top) }; })(), src: i.currentSrc.split("/").slice(-2).join("/") }));
      const els = [...document.querySelectorAll("h1, h2, p, a, button, input, label, select")].filter(inFold).slice(0, 30).map(e => { const r = e.getBoundingClientRect(); return { tag: e.tagName, t: txt(e).slice(0, 50), y: Math.round(r.top), h: Math.round(r.height), fs: cs(e).fontSize, fw: cs(e).fontWeight, bg: cs(e).backgroundColor.slice(0, 28), color: cs(e).color }; });
      // first 900px: how many distinct blocks, image coverage
      const heroRoot = document.querySelector("main > div, #root > div > div");
      const imgCount = [...document.querySelectorAll("img")].filter(vis).length;
      const sectionHeights = [...document.querySelectorAll("main section, main > div > div")].filter(vis).slice(0, 10).map(s => Math.round(s.getBoundingClientRect().height));
      const footer = document.querySelector("footer");
      return { vw: innerWidth, vh: innerHeight, headerH: header ? Math.round(header.getBoundingClientRect().height) : null, underHeader, heroImg, inFoldEls: els, series: document.querySelectorAll("section").length, imgCount, sectionHeights, footerH: footer ? Math.round(footer.getBoundingClientRect().height) : null };
    });
    console.log("==== " + tag + " ====");
    console.log(JSON.stringify(d, null, 1));
    await page.close();
  }
  await browser.close();
})();
