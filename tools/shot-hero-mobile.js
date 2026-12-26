const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/32m-hero.png" });
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".hero-art").getBoundingClientRect().top + scrollY - 70, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/32m-hero-art.png" });
  const m = await p.evaluate(() => { const s = document.querySelector(".speech").getBoundingClientRect(); const i = document.querySelector(".hero-cutout").getBoundingClientRect(); return { speech: { x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.width), h: Math.round(s.height) }, cutout: { x: Math.round(i.x), y: Math.round(i.y), w: Math.round(i.width), h: Math.round(i.height) } }; });
  console.log(JSON.stringify(m));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });