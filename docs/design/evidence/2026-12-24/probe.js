const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
const fs = require("fs");
const pages = [
  ["home","/"],["destinations","/destinations"],["visa","/visa"],["experiences","/experiences"],
  ["blog","/blog"],["flights","/flights"],["hotels","/hotels"],["tools","/tools"],["costs","/costs"],["contact","/contact"]
];
const probe = () => {
  const all = s => [...document.querySelectorAll(s)];
  const cs = e => getComputedStyle(e);
  const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
  const R = e => { const r = e.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
  const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && parseFloat(s.opacity) > 0.05; };
  const lines = e => { const rg = document.createRange(); rg.selectNodeContents(e); const rs = [...rg.getClientRects()].filter(r => r.width > 1); return new Set(rs.map(r => Math.round(r.top))).size; };
  const inFold = e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  const main = document.querySelector("main") || document.body;
  const vh = innerHeight;
  const heads = all("h1,h2").filter(vis);
  const h1 = heads.filter(h => h.tagName === "H1").map(h => ({ t: txt(h).slice(0, 110), fs: cs(h).fontSize, fw: cs(h).fontWeight, ff: cs(h).fontFamily.split(",")[0].replace(/"/g,""), color: cs(h).color, r: R(h) }));
  const h2s = heads.filter(h => h.tagName === "H2").slice(0, 4).map(h => ({ t: txt(h).slice(0, 70), fs: cs(h).fontSize, fw: cs(h).fontWeight, r: R(h) }));
  // sections rhythm
  const secs = all("main section, main > div > section, main > div > div > section").filter(vis).slice(0, 16).map(s => ({ cls: s.className.toString().slice(0, 45), h: Math.round(s.getBoundingClientRect().height), pt: cs(s).paddingTop, pb: cs(s).paddingBottom, bg: cs(s).backgroundColor }));
  // gaps between top-level blocks in main
  const tops = all("main > div > *, main > section, main > *").filter(vis).map(e => Math.round(e.getBoundingClientRect().top + scrollY)).sort((a,b)=>a-b);
  const gaps = []; for (let i = 1; i < tops.length; i++) { const g = tops[i] - tops[i-1]; if (g > 0) gaps.push(g); }
  // tabs / filters
  const tabEls = all("button, a, [role='tab']").filter(vis).filter(e => { const s = cs(e); const p = e.parentElement; const ps = p ? cs(p) : null; const t = txt(e); return t && t.length < 45 && (e.getAttribute("role") === "tab" || e.getAttribute("aria-selected") !== null || (ps && (ps.overflowX === "auto" || ps.overflowX === "scroll") && ps.display === "flex" && e.parentElement.children.length >= 3)); });
  const tabRows = {};
  tabEls.forEach(e => { const p = e.parentElement; const key = p.className.toString().slice(0, 60); if (!tabRows[key]) { const ps = cs(p); const kids = [...p.children].filter(vis); const rs = kids.map(R); tabRows[key] = { n: kids.length, wrap: ps.flexWrap, overflowX: ps.overflowX, scrollW: p.scrollWidth, clientW: p.clientWidth, clipped: p.scrollWidth > p.clientWidth + 2, rowH: Math.round(p.getBoundingClientRect().height), distinctTops: [...new Set(rs.map(r => r.y))].length, maxLines: Math.max(...kids.map(lines)), sample: kids.slice(0, 4).map(k => ({ t: txt(k).slice(0, 22), h: Math.round(k.getBoundingClientRect().height), fs: cs(k).fontSize, br: cs(k).borderRadius, bg: cs(k).backgroundColor })) }; } });
  // buttons / links prominence
  const cta = all("main a, main button").filter(vis).filter(e => { const s = cs(e); return s.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(s.borderTopWidth) > 0; }).slice(0, 25).map(e => ({ t: txt(e).slice(0, 34), tag: e.tagName, h: Math.round(e.getBoundingClientRect().height), fs: cs(e).fontSize, fw: cs(e).fontWeight, bg: cs(e).backgroundColor, color: cs(e).color, br: cs(e).borderRadius, fold: inFold(e) }));
  const inlineLinks = all("main p a").filter(vis).slice(0, 8).map(a => ({ t: txt(a).slice(0, 30), deco: cs(a).textDecorationLine, color: cs(a).color, fw: cs(a).fontWeight, underlineOffset: cs(a).textUnderlineOffset, bg: cs(a).backgroundColor }));
  const imgs = all("main img").filter(vis);
  const imgInfo = { n: imgs.length, lazy: imgs.filter(i => i.loading === "lazy").length, big: imgs.filter(i => i.getBoundingClientRect().width >= 300).length, sample: imgs.slice(0, 5).map(i => ({ alt: (i.alt || "").slice(0, 45), w: Math.round(i.getBoundingClientRect().width), h: Math.round(i.getBoundingClientRect().height), fit: cs(i).objectFit, br: cs(i.parentElement).borderRadius })) };
  const linkCount = all("main a").filter(vis).length;
  const foldText = (main.innerText || "").slice(0, 260).replace(/\n+/g, " | ");
  const bgBody = cs(document.querySelector("#root > div") || document.body).backgroundColor;
  const header = document.querySelector("header, .ural-site-header");
  const hs = header ? R(header) : null;
  const hero = all("main h1").filter(vis)[0];
  const heroParent = hero ? hero.closest("section, div[class*='hero'], div[class*='Hero']") : null;
  return { title: document.title.slice(0, 70), vw: innerWidth, docW: document.documentElement.scrollWidth, docH: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth > innerWidth + 2, bgBody, header: header ? { h: hs.h, pos: cs(header).position, bg: cs(header).backgroundColor } : null, h1, h2s, heroBlockH: heroParent ? Math.round(heroParent.getBoundingClientRect().height) : null, heroImg: heroParent ? !!heroParent.querySelector("img") : null, foldText, secs, gaps: gaps.slice(0, 14), tabRows, cta, inlineLinks, imgInfo, linkCount, mainTextLen: (main.innerText || "").length };
};
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const out = {};
  for (const [vw, vh, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
    const ctx = await browser.newContext({ viewport: { width: vw, height: vh } });
    const page = await ctx.newPage();
    for (const [name, path] of pages) {
      try {
        await page.goto("https://uraltravel.co.uk" + path, { waitUntil: "domcontentloaded", timeout: 45000 });
        await page.waitForTimeout(2200);
        out[name + ":" + tag] = await page.evaluate(probe);
      } catch (e) { out[name + ":" + tag] = { error: String(e).slice(0, 120) }; }
    }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync("C:/Users/HP/AppData/Local/Temp/opencode/ural-audit/probe.json", JSON.stringify(out, null, 1));
  console.log("written");
})();
