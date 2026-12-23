const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
const pages = ["/", "/attractions", "/experiences", "/blog", "/visa", "/destinations", "/umrah", "/banking", "/tools", "/uk"];
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const re = /[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2708}\u{2B50}]/u;
  for (const p of pages) {
    await page.goto("https://uraltravel.co.uk" + p, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1800);
    const d = await page.evaluate((reSrc) => {
      const re = new RegExp(reSrc, "u");
      const cs = e => getComputedStyle(e);
      const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
      const els = [...document.querySelectorAll("body *")].filter(e => vis(e) && e.children.length === 0 && re.test(e.textContent || ""));
      // de-dup by parent
      const seen = new Set(); const hits = [];
      els.forEach(e => { const key = (e.parentElement ? e.parentElement.textContent : e.textContent).trim().slice(0, 40); if (seen.has(key)) return; seen.add(key); hits.push({ t: (e.textContent || "").trim().slice(0, 44), cls: e.className.toString().slice(0, 40), tag: e.tagName }); });
      // sticky/fixed overlays
      const fixed = [...document.querySelectorAll("body > div, body > a, body > button, [class*='fixed']")].filter(e => vis(e) && (cs(e).position === "fixed") && e.getBoundingClientRect().width > 30 && !/header/i.test(e.className.toString())).map(e => ({ cls: e.className.toString().slice(0, 50), r: (() => { const r = e.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}@${Math.round(r.right)}`; })(), z: cs(e).zIndex, t: (e.innerText || "").trim().slice(0, 30) })).slice(0, 6);
      // header height and if sticky header + utility bar eats fold
      const header = document.querySelector("header, .ural-site-header");
      const hh = header ? Math.round(header.getBoundingClientRect().height) : 0;
      const h1 = document.querySelector("h1");
      const h1r = h1 ? h1.getBoundingClientRect() : null;
      return { emojiHits: hits.slice(0, 10), nEmoji: hits.length, fixed, headerH: hh, h1Top: h1r ? Math.round(h1r.top) : null, h1Fs: h1 ? cs(h1).fontSize : null, h1Fw: h1 ? cs(h1).fontWeight : null, h1Ff: h1 ? cs(h1).fontFamily.split(",")[0].replace(/"/g, "") : null };
    }, re.source);
    console.log(`\n${p}  header=${d.headerH}px  h1 top=${d.h1Top} fs=${d.h1Fs} fw=${d.h1Fw} ${d.h1Ff}  emojiGroups=${d.nEmoji}`);
    d.emojiHits.slice(0, 6).forEach(h => console.log(`   ${h.tag} «${h.t}»`));
    d.fixed.forEach(f => console.log(`   FIXED ${f.r} z${f.z} «${f.t}» ${f.cls}`));
  }
  await browser.close();
})();
