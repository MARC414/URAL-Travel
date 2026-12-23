const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("https://uraltravel.co.uk/blog", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2200);
  const d = await page.evaluate(() => {
    const cs = e => getComputedStyle(e);
    const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
    // the pickup tab group
    const grp = [...document.querySelectorAll("div")].find(d => { const s = cs(d); return s.overflowX === "auto" && s.display === "flex" && d.children.length === 4 && /pickup/i.test(d.innerText); });
    const tabs = grp ? [...grp.children].map(c => { const range = document.createRange(); range.selectNodeContents(c); const r = c.getBoundingClientRect(); return { t: txt(c), w: Math.round(r.width), h: Math.round(r.height), fs: cs(c).fontSize, lh: cs(c).lineHeight, pad: cs(c).padding, ws: cs(c).whiteSpace, textOverflow: cs(c).textOverflow, tab: c.tabIndex }; }) : [];
    // gradient / effect usage
    const all = [...document.querySelectorAll("body *")];
    const grads = all.filter(e => /gradient/.test(cs(e).backgroundImage) && e.getBoundingClientRect().width > 0).slice(0, 6).map(e => ({ tag: e.tagName, cls: e.className.toString().slice(0, 70), bg: cs(e).backgroundImage.slice(0, 120) }));
    const shadows = all.filter(e => cs(e).boxShadow !== "none" && e.getBoundingClientRect().width > 40).length;
    const radii = {};
    all.filter(e => e.getBoundingClientRect().width > 100).forEach(e => { const r = cs(e).borderRadius; if (r !== "0px") radii[r] = (radii[r] || 0) + 1; });
    const bold = all.filter(e => { const f = cs(e); return ["h1","h2","h3","h4","a","button","span","p"].includes(e.tagName.toLowerCase()) && parseInt(f.fontWeight) >= 700 && e.innerText && e.innerText.trim() && e.getBoundingClientRect().width > 0; }).length;
    const textEls = all.filter(e => ["h1","h2","h3","h4","a","button","span","p"].includes(e.tagName.toLowerCase()) && e.innerText && e.innerText.trim() && e.getBoundingClientRect().width > 0).length;
    const upper = all.filter(e => { const s = cs(e); return s.textTransform === "uppercase" && e.innerText && e.innerText.trim() && e.getBoundingClientRect().width > 0; }).slice(0, 8).map(e => txt(e).slice(0, 30));
    const bodyFonts = [...new Set(all.filter(e => e.innerText && e.innerText.trim() && e.getBoundingClientRect().width > 0).slice(0, 400).map(e => cs(e).fontFamily.split(",")[0].replace(/"/g, "")))];
    return { pickupTabs: tabs, grads, shadows, radii: Object.entries(radii).sort((a,b)=>b[1]-a[1]).slice(0, 8), boldCount: bold, textEls, boldPct: Math.round(100 * bold / textEls), upper, bodyFonts };
  });
  console.log(JSON.stringify(d, null, 1));
  await browser.close();
})();
