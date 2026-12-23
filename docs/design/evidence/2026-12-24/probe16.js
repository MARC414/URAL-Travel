const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  for (const w of [1440, 1280, 1024, 768, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("https://uraltravel.co.uk/blog", { waitUntil: "domcontentloaded", timeout: 45000 }); await page.waitForTimeout(1800);
    const d = await page.evaluate(() => {
      const bars = [...document.querySelectorAll("div")].filter(d => { const s = getComputedStyle(d); return s.overflowX === "auto" && s.display === "flex" && d.querySelectorAll("[role=tab]").length >= 5; });
      const b = bars[0]; if (!b) return null;
      const R = b.getBoundingClientRect();
      return { w: b.clientWidth, sw: b.scrollWidth, tabs: [...b.querySelectorAll("[role=tab]")].map(t => { const r = t.getBoundingClientRect(); return { t: (t.innerText || "").trim().slice(0, 28), fully: r.left >= R.left - 1 && r.right <= R.right + 1, partly: r.left < R.right && r.right > R.left }; }) };
    });
    if (!d) { console.log(w, "none"); continue; }
    console.log(`${w}px: ${d.tabs.filter(t => t.partly).length}/${d.tabs.length} visible, ${d.tabs.filter(t => !t.partly).map(t => `"${t.t}"`).join(" ")} completely off-screen; partly: ${d.tabs.filter(t => t.partly && !t.fully).map(t => `"${t.t}"`).join(" ")}`);
    await ctx.close();
  }
  // mobile cookie banner
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p2 = await c2.newPage();
  await p2.goto("https://uraltravel.co.uk/", { waitUntil: "domcontentloaded", timeout: 45000 }); await p2.waitForTimeout(2500);
  const cb = await p2.evaluate(() => {
    const cands = [...document.querySelectorAll("div, section")].filter(e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return s.position === "fixed" && r.bottom >= innerHeight - 4 && r.height > 60 && /Cookie/i.test(e.innerText || ""); });
    const e = cands.sort((a, b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height)[0];
    return e ? { h: Math.round(e.getBoundingClientRect().height), pct: Math.round(100 * e.getBoundingClientRect().height / innerHeight), txt: (e.innerText || "").slice(0, 80).replace(/\n+/g, " | ") } : null;
  });
  console.log("MOBILE COOKIE:", JSON.stringify(cb));
  await browser.close();
})();
