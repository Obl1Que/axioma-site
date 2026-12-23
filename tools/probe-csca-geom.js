const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [1440, 1280, 1024, 980, 768, 561, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(400);
    const d = await p.evaluate(() => {
      const g = (sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
      return { grid: g(".csca-grid"), text: g(".csca-text"), art: g(".csca-art"), doc: g(".china-card.doc"), mascot: g(".csca-mascot"), sw: document.documentElement.scrollWidth };
    });
    console.log(w, JSON.stringify(d));
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });