const { chromium } = require("E:/AI/Cache/npm/_npx/e41f203b7505f1fb/node_modules/playwright");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("https://uraltravel.co.uk/blog/halal-london-city-guide", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2500);
  const d = await page.evaluate(() => {
    const cs = e => getComputedStyle(e);
    const art = document.querySelector("article") || document.querySelector("main");
    const bodyPs = [...art.querySelectorAll("p")].filter(p => (p.innerText||"").length > 120).map(p => ({ fs: cs(p).fontSize, lh: cs(p).lineHeight, color: cs(p).color, w: Math.round(p.getBoundingClientRect().width), font: cs(p).fontFamily.split(",")[0].replace(/"/g,"") }));
    const bodyLinks = [...art.querySelectorAll("p a, li a")].filter(a => a.closest("aside, nav") === null).slice(0, 20).map(a => ({ t: (a.innerText||"").trim().slice(0, 36), href: (a.getAttribute("href")||"").slice(0, 60), deco: cs(a).textDecorationLine, color: cs(a).color, fw: cs(a).fontWeight, bbw: cs(a).borderBottomWidth, bg: cs(a).backgroundColor }));
    const allLinksInBody = [...art.querySelectorAll("a")].filter(a => !a.closest("aside, nav, footer, header"));
    const tocBlock = [...document.querySelectorAll("aside a")].slice(0, 14).map(a => ({ t: (a.innerText||"").trim().slice(0, 40), fs: cs(a).fontSize, fw: cs(a).fontWeight, color: cs(a).color, h: Math.round(a.getBoundingClientRect().height), pad: cs(a).padding }));
    const asideBoxes = [...document.querySelectorAll("aside")].map(a => ({ cls: a.className.toString().slice(0, 50), r: (() => { const r = a.getBoundingClientRect(); return { x: Math.round(r.x), w: Math.round(r.width), y: Math.round(r.y + scrollY) }; })(), bg: cs(a).backgroundColor, br: cs(a).borderRadius, border: cs(a).borderTopWidth + " " + cs(a).borderTopColor }));
    const checklists = [...art.querySelectorAll("li")].slice(0, 4).map(l => ({ t: (l.innerText||"").slice(0, 40), fs: cs(l).fontSize, lh: cs(l).lineHeight, color: cs(l).color }));
    return { bodyPs: bodyPs.slice(0, 6), bodyLinkCount: bodyLinks.length, bodyLinks: bodyLinks.slice(0, 10), allBodyLinks: allLinksInBody.length, tocBlock, asideBoxes, checklists };
  });
  console.log(JSON.stringify(d, null, 1));
  await browser.close();
})();
