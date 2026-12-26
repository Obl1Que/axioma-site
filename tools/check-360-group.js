const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 360, height: 780 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(300);
  const d = await p.evaluate(() => { const r = (s) => { const x = document.querySelector(s).getBoundingClientRect(); return [Math.round(x.left), Math.round(x.right), Math.round(x.top + scrollY), Math.round(x.bottom + scrollY)]; }; return { btn1: r(".group-actions .btn:first-child"), btn2: r(".group-actions .btn:last-child"), mascot: r(".group-mascot"), banner: r(".group-banner"), price: r(".group-price-line") }; });
  console.log(JSON.stringify(d));
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".group-banner").getBoundingClientRect().top + scrollY - 10, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/36-360-group.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });