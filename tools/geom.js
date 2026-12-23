const { chromium } = require("playwright-core");
const URL = "file:///C:/Users/Obl1Que/Desktop/site/index.html";
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(700);
  const r = await p.evaluate(() => {
    const R = (sel) => { const el = document.querySelector(sel); if (!el) return null; const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y + scrollY), w: Math.round(b.width), h: Math.round(b.height), bottom: Math.round(b.bottom + scrollY), right: Math.round(b.right) }; };
    return {
      hero: R(".hero"), marquee: R(".marquee"), grid: R(".hero-grid"), art: R(".hero-art"),
      cutout: R(".hero-cutout"), halo: R(".hero-halo"), pill: R(".hero-pill"), speech: R(".speech"),
      chipPi: R(".chip-pi"), chipSqrt: R(".chip-sqrt"), chipSqr: R(".chip-sqr"), chipCode: R(".chip-code"),
      aboutPhoto: R(".about-photo"), aboutCutout: R(".about-cutout"), aboutHalo: R(".about-halo"), plate: R(".photo-plate"),
      aboutGrid: R(".about-grid"), aboutText: R(".about-text"),
      docH: document.documentElement.scrollHeight
    };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });