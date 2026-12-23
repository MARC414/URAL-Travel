const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
const fs = require("fs");
const probe = () => {
  const all = s => [...document.querySelectorAll(s)];
  const cs = e => getComputedStyle(e);
  const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
  const R = e => { const r = e.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
  const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
  const art = document.querySelector("article") || document.querySelector("main");
  const ps = [...art.querySelectorAll("p")].filter(vis);
  const widths = {}; ps.forEach(p => { const w = Math.round(p.getBoundingClientRect().width); widths[w] = (widths[w] || 0) + 1; });
  const a = [...art.querySelectorAll("p a, li a")].filter(vis);
  const links = a.slice(0, 15).map(x => ({ t: txt(x).slice(0, 34), deco: cs(x).textDecorationLine, color: cs(x).color, fw: cs(x).fontWeight, bg: cs(x).backgroundColor, bb: cs(x).borderBottomWidth + " " + cs(x).borderBottomColor, href: (x.getAttribute("href") || "").slice(0, 50) }));
  const hs = [...art.querySelectorAll("h1,h2,h3")].filter(vis).slice(0, 14).map(h => ({ tag: h.tagName, t: txt(h).slice(0, 60), fs: cs(h).fontSize, fw: cs(h).fontWeight, ff: cs(h).fontFamily.split(",")[0].replace(/"/g, ""), mb: cs(h).marginBottom, mt: cs(h).marginTop, r: R(h) }));
  const toc = all("nav, aside, [class*='toc'], [class*='Toc'], [class*='jump']").filter(vis).slice(0, 6).map(n => ({ tag: n.tagName, cls: n.className.toString().slice(0, 60), r: R(n), links: n.querySelectorAll("a").length }));
  const ctaBlocks = all("main a").filter(vis).filter(x => { const s = cs(x); return parseFloat(s.borderTopWidth) > 0 || s.backgroundColor !== "rgba(0, 0, 0, 0)"; }).slice(0, 10).map(x => ({ t: txt(x).slice(0, 40), bg: cs(x).backgroundColor, color: cs(x).color, h: Math.round(x.getBoundingClientRect().height), fs: cs(x).fontSize, br: cs(x).borderRadius }));
  const imgs = [...art.querySelectorAll("img")].filter(vis).slice(0, 6).map(i => ({ alt: (i.alt || "").slice(0, 50), r: R(i), fit: cs(i).objectFit }));
  const reveals = all("[class*='reveal'], [class*='fade'], [class*='animate']").filter(vis).length;
  const longP = ps.filter(p => p.getBoundingClientRect().width > 700 && (p.innerText || "").length > 300).length;
  return { title: document.title.slice(0, 70), url: location.href, vw: innerWidth, vh: innerHeight, docH: document.documentElement.scrollHeight, headerH: (document.querySelector("header, .ural-site-header") || {}).getBoundingClientRect ? Math.round(document.querySelector("header, .ural-site-header").getBoundingClientRect().height) : null, artW: Math.round(art.getBoundingClientRect().width), pWidths: widths, pCount: ps.length, pFs: ps[0] ? cs(ps[0]).fontSize : null, pLh: ps[0] ? cs(ps[0]).lineHeight : null, pColor: ps[0] ? cs(ps[0]).color : null, links, inlineLinkCount: a.length, hs, toc, ctaBlocks, imgs, longP, revealEls: reveals };
};
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const out = {};
  for (const [vw, vh, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
    const ctx = await browser.newContext({ viewport: { width: vw, height: vh } });
    const page = await ctx.newPage();
    await page.goto("https://uraltravel.co.uk/blog", { waitUntil: "domcontentloaded", timeout: 45000 }); await page.waitForTimeout(2200);
    const href = await page.evaluate(() => { const a = [...document.querySelectorAll("main a")].find(a => a.getBoundingClientRect().height > 150); return a ? a.getAttribute("href") : null; });
    out["postHref:" + tag] = href;
    try { await page.goto(href.startsWith("http") ? href : "https://uraltravel.co.uk" + href, { waitUntil: "domcontentloaded", timeout: 45000 }); await page.waitForTimeout(2500); out["post:" + tag] = await page.evaluate(probe); } catch (e) { out["post:" + tag] = { error: String(e).slice(0, 120) }; }
    try { await page.goto("https://uraltravel.co.uk/bn/", { waitUntil: "domcontentloaded", timeout: 45000 }); await page.waitForTimeout(2200); out["bn:" + tag] = await page.evaluate(probe); } catch (e) { out["bn:" + tag] = { error: String(e).slice(0, 120) }; }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync("C:/Users/HP/AppData/Local/Temp/opencode/ural-audit/probe3.json", JSON.stringify(out, null, 1));
  console.log("ok");
})();
