const { chromium } = require("playwright-core");
const URL = "file:///C:/Users/Obl1Que/Desktop/site/index.html";
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [1440, 768, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto(URL, { waitUntil: "load" });
    await p.waitForTimeout(1000);
    const r = await p.evaluate(() => {
      const R = (sel) => { const el = document.querySelector(sel); if (!el) return null; const b = el.getBoundingClientRect(); return { y: Math.round(b.y + scrollY), bottom: Math.round(b.bottom + scrollY), x: Math.round(b.x), h: Math.round(b.height), w: Math.round(b.width) }; };
      return {
        heroBottom: R(".hero").bottom, marqueeTop: R(".marquee").y, cutoutBottom: R(".hero-cutout").bottom,
        speech: R(".speech"),
        systemCardH: Array.from(document.querySelectorAll(".system-card")).map((c) => Math.round(c.getBoundingClientRect().height)),
        systemGridH: R(".system-grid").h,
        chinaCard: R(".china-card"), csca: R(".csca"), uniBand: R(".uni-band"), uniMarquee: R(".uni-marquee"),
        uniLogosRendered: Array.from(document.querySelectorAll(".uni-group:first-child .uni-logo")).filter((i) => i.complete && i.naturalWidth > 0).length,
        cscaGrid: R(".csca-grid")
      };
    });
    console.log(w, JSON.stringify(r));
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });