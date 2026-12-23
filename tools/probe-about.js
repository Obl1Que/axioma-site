const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  const d = await p.evaluate(() => { const q = (sel) => { const el = document.querySelector(sel); const r = el.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width), Math.round(r.height)]; }; return { grid: q(".about-grid"), text: q(".about-text"), photo: q(".about-photo"), cut: q(".about-cutout"), halo: q(".about-halo"), plate: q(".photo-plate") }; });
  console.log(JSON.stringify(d));
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".about-grid").getBoundingClientRect().top + scrollY - 80, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/26-about-before.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });