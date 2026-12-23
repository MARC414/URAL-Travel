const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
const fs = require("fs");
const probe = () => {
  const all = s => [...document.querySelectorAll(s)];
  const cs = e => getComputedStyle(e);
  const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
  const R = e => { const r = e.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
  const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
  const header = document.querySelector("header, .ural-site-header");
  const headerKids = header ? [...header.querySelectorAll(":scope > *, :scope > div > *")].filter(vis).slice(0, 10).map(e => ({ tag: e.tagName, cls: e.className.toString().slice(0, 60), r: R(e), bg: cs(e).backgroundColor })) : [];
  const firstBlocks = all("main > div > *, main > section, main > *").filter(vis).slice(0, 8).map(e => ({ tag: e.tagName, cls: e.className.toString().slice(0, 70), r: R(e), bg: cs(e).backgroundColor, hasImg: !!e.querySelector("img"), imgBg: cs(e).backgroundImage.slice(0, 90) }));
  // cards in a row: find anchors with h > 150 and group by top
  const cards = all("main a").filter(vis).filter(a => a.getBoundingClientRect().height > 150);
  const rowsByTop = {};
  cards.forEach(a => { const r = a.getBoundingClientRect(); const k = Math.round(r.top + scrollY); if (!rowsByTop[k]) rowsByTop[k] = []; rowsByTop[k].push({ h: Math.round(r.height), w: Math.round(r.width), t: txt(a).slice(0, 40), br: cs(a).borderRadius, shadow: cs(a).boxShadow.slice(0, 40) }); });
  const cardRows = Object.entries(rowsByTop).slice(0, 6).map(([k, arr]) => ({ top: +k, n: arr.length, heights: arr.map(x => x.h), sameH: new Set(arr.map(x => x.h)).size === 1, sample: arr[0] }));
  // tab rows with per-tab line count
  const lines = e => { const rg = document.createRange(); rg.selectNodeContents(e); const rs = [...rg.getClientRects()].filter(r => r.width > 1); return new Set(rs.map(r => Math.round(r.top))).size; };
  const tabParents = all("div").filter(vis).filter(d => { const s = cs(d); return (s.overflowX === "auto" || s.overflowX === "scroll") && s.display === "flex"; });
  const tabRows = tabParents.map(d => ({ cls: d.className.toString().slice(0, 70), clientW: d.clientWidth, scrollW: d.scrollWidth, clipped: d.scrollWidth > d.clientWidth + 2, h: Math.round(d.getBoundingClientRect().height), tabs: [...d.children].filter(vis).map(c => ({ t: txt(c).slice(0, 26), w: Math.round(c.getBoundingClientRect().width), h: Math.round(c.getBoundingClientRect().height), lines: lines(c), fs: cs(c).fontSize, br: cs(c).borderRadius, pad: cs(c).padding })) }));
  // text block measure: p widths
  const ps = all("main p").filter(vis).slice(0, 820);
  const widths = ps.map(p => Math.round(p.getBoundingClientRect().width));
  const len = ps.map(p => (p.innerText || "").length);
  return { url: location.href, vw: innerWidth, vh: innerHeight, header: header ? { r: R(header), pos: cs(header).position, kids: headerKids } : null, firstBlocks, cardRows, tabRows, pCount: ps.length, pWidths: [...new Set(widths)].slice(0, 12), pCharsMax: Math.max(...len, 0), pLong: ps.filter(p => (p.innerText||"").length > 260).slice(0, 3).map(p => ({ w: Math.round(p.getBoundingClientRect().width), fs: cs(p).fontSize, lh: cs(p).lineHeight, chars: (p.innerText||"").length })) };
};
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const out = {};
  for (const [vw, vh, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
    const ctx = await browser.newContext({ viewport: { width: vw, height: vh } });
    const page = await ctx.newPage();
    for (const [name, path] of [["home","/"],["destinations","/destinations"],["visa","/visa"],["blog","/blog"],["experiences","/experiences"]]) {
      try { await page.goto("https://uraltravel.co.uk" + path, { waitUntil: "domcontentloaded", timeout: 45000 }); await page.waitForTimeout(2200); out[name + ":" + tag] = await page.evaluate(probe); }
      catch (e) { out[name + ":" + tag] = { error: String(e).slice(0, 100) }; }
    }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync("C:/Users/HP/AppData/Local/Temp/opencode/ural-audit/probe2.json", JSON.stringify(out, null, 1));
  console.log("ok");
})();
