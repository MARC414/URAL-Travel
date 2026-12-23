const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
const pages = [["/","home"],["/destinations","destinations"],["/visa","visa"],["/experiences","experiences"],["/blog","blog"],["/flights","flights"],["/hotels","hotels"],["/tools","tools"],["/costs","costs"],["/uk","uk"],["/umrah","umrah"],["/banking","banking"],["/attractions","attractions"],["/visa-free-countries","visa-free"],["/partners","partners"],["/about","about"]];
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const [path, name] of pages) {
    try {
      const resp = await page.goto("https://uraltravel.co.uk" + path, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(1800);
      const d = await page.evaluate(() => {
        const cs = e => getComputedStyle(e);
        const txt = e => (e.innerText || e.textContent || "").trim().replace(/\s+/g, " ");
        const vis = e => { const r = e.getBoundingClientRect(); const s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
        // horizontal clipped rows (scroll containers) top 4
        const rows = [...document.querySelectorAll("*")].filter(e => { const s = cs(e); return (s.overflowX === "auto" || s.overflowX === "scroll") && e.scrollWidth > e.clientWidth + 4 && e.children.length >= 3 && e.getBoundingClientRect().width > 100; }).map(e => ({ cls: e.className.toString().slice(0, 55), hidden: e.scrollWidth - e.clientWidth, n: e.children.length, fade: cs(e).maskImage !== "none" || cs(e).webkitMaskImage !== "none", items: txt(e).slice(0, 70) })).slice(0, 4);
        // tab-like buttons with multi-line text (text nodes only)
        const tabs = [...document.querySelectorAll("button, a, [role='tab']")].filter(vis).filter(e => e.getAttribute("role") === "tab" || /rounded-(lg|xl|full|md)/.test(e.className.toString()));
        const multi = tabs.filter(e => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, tops = new Set(); while ((n = w.nextNode())) { if (n.textContent.trim().length < 2) continue; const rg = document.createRange(); rg.selectNodeContents(n); [...rg.getClientRects()].filter(r => r.width > 1).forEach(r => tops.add(Math.round(r.top / 6))); } return tops.size > 1; }).map(e => ({ t: txt(e).slice(0, 34), lines: (() => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, tops = new Set(); while ((n = w.nextNode())) { const rg = document.createRange(); rg.selectNodeContents(n); [...rg.getClientRects()].filter(r => r.width > 1).forEach(r => tops.add(Math.round(r.top / 6))); } return tops.size; })(), ws: cs(e).whiteSpace, h: Math.round(e.getBoundingClientRect().height) })).slice(0, 5);
        const txtEls = [...document.querySelectorAll("h1,h2,h3,h4,p,li,a,button,span,label,td,th")].filter(e => vis(e) && (e.innerText || "").trim().length > 0 && e.children.length <= 2);
        const small = txtEls.filter(e => parseFloat(cs(e).fontSize) <= 12).length;
        const imgs = [...document.querySelectorAll("main img")].filter(vis).length;
        const docH = document.documentElement.scrollHeight;
        return { title: document.title.slice(0, 48), docH, screens: +(docH / innerHeight).toFixed(1), smallPct: Math.round(100 * small / Math.max(1, txtEls.length)), small, total: txtEls.length, imgs, links: [...document.querySelectorAll("main a")].filter(vis).length, rows, multiTabs: multi.length, multi };
      });
      console.log(`\n${name.padEnd(14)} ${String(resp.status()).padEnd(4)} screens=${String(d.screens).padEnd(5)} smallText=${d.smallPct}% (${d.small}/${d.total}) imgs=${d.imgs} links=${d.links} multiLineTabs=${d.multiTabs}`);
      d.rows.forEach(r => console.log(`   CLIPPED hidden=${r.hidden}px n=${r.n} fade=${r.fade} | ${r.cls} | ${r.items}`));
      d.multi.forEach(t => console.log(`   MULTILINE «${t.t}» L${t.lines} ws=${t.ws} h=${t.h}`));
    } catch (e) { console.log(name, "ERR", String(e).slice(0, 80)); }
  }
  await browser.close();
})();
