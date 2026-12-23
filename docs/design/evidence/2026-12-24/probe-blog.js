const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("https://uraltravel.co.uk/blog", { waitUntil: "networkidle", timeout: 60000 }).catch(()=>{});
  await page.waitForTimeout(2500);
  const data = await page.evaluate(() => {
    const all = s => [...document.querySelectorAll(s)];
    const cs = e => getComputedStyle(e);
    const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
    const rect = e => { const r = e.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && cs(e).visibility !== "hidden" && cs(e).display !== "none"; };
    const lineCount = e => {
      const range = document.createRange(); range.selectNodeContents(e);
      const rects = [...range.getClientRects()].filter(r => r.width > 1);
      const tops = [...new Set(rects.map(r => Math.round(r.top)))];
      return tops.length;
    };
    const tabs = all("button, a[role='tab'], [role='tab']").filter(vis).filter(e => {
      const r = rect(e); const t = txt(e);
      return t && t.length < 40 && r.y > 200 && r.y < 2200 && (e.getAttribute("role") === "tab" || /rounded-full|rounded-lg|rounded-xl|rounded-md|whitespace-nowrap/.test(e.className.toString()));
    }).slice(0, 40).map(e => {
      const r = e.getBoundingClientRect();
      const cs2 = cs(e); const p = e.parentElement; const pc = cs(p);
      return { t: txt(e), cls: e.className.toString().slice(0, 90), h: Math.round(r.height), w: Math.round(r.width), fs: cs2.fontSize, fw: cs2.fontWeight, color: cs2.color, bg: cs2.backgroundColor, br: cs2.borderRadius, border: cs2.borderWidth + " " + cs2.borderColor, lines: lineCount(e), whiteSpace: cs2.whiteSpace, lineHeight: cs2.lineHeight, ariaSelected: e.getAttribute("aria-selected"), ariaPressed: e.getAttribute("aria-pressed"), parent: { cls: p.className.toString().slice(0, 70), display: pc.display, flexWrap: pc.flexWrap, overflowX: pc.overflowX, gap: pc.gap, h: Math.round(p.getBoundingClientRect().height) } };
    });
    const h1 = all("h1").filter(vis).map(h => ({ t: txt(h).slice(0, 120), fs: cs(h).fontSize, fw: cs(h).fontWeight, ff: cs(h).fontFamily.split(",")[0], color: cs(h).color, rect: rect(h) }));
    const h2 = all("h2").filter(vis).slice(0, 12).map(h => ({ t: txt(h).slice(0, 90), fs: cs(h).fontSize, fw: cs(h).fontWeight, ff: cs(h).fontFamily.split(",")[0], color: cs(h).color, rect: rect(h) }));
    const cards = all("main a").filter(vis).filter(a => rect(a).h > 120).slice(0, 6).map(a => ({ t: txt(a).slice(0, 60), rect: rect(a), br: cs(a).borderRadius, bg: cs(a).backgroundColor, border: cs(a).borderWidth + " " + cs(a).borderColor, pad: cs(a).padding, img: a.querySelector("img") ? rect(a.querySelector("img")) : null }));
    const links = all("main a").filter(vis).slice(0, 30).map(a => ({ t: txt(a).slice(0, 40), fs: cs(a).fontSize, fw: cs(a).fontWeight, color: cs(a).color, deco: cs(a).textDecorationLine, rect: rect(a) }));
    const imgs = all("main img").filter(vis).slice(0, 12).map(i => ({ alt: (i.alt || "").slice(0, 60), rect: rect(i), fit: cs(i).objectFit }));
    return { title: document.title, url: location.href, vw: innerWidth, docW: document.documentElement.scrollWidth, docH: document.documentElement.scrollHeight, h1, h2, tabs, cards, links, imgs, imgCount: all("main img").filter(vis).length, textCount: (document.querySelector("main")?.innerText || "").length };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
