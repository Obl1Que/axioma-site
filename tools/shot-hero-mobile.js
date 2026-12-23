const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(900);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/21-desktop-hero.png" });
  const info = await p.evaluate(() => { const r = document.querySelector(".hero-pill").getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; });
  console.log("pill", JSON.stringify(info));
  await p.close();
  const p2 = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p2.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p2.waitForTimeout(900);
  await p2.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/21-mobile-top.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });