const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  const grid = p.locator(".price-grid");
  await grid.scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  await grid.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/29-price-grid.png" });
  const info = await p.evaluate(() => ({ n: document.querySelectorAll(".price-card").length, texts: Array.from(document.querySelectorAll(".price-card h3")).map((h) => h.textContent), heights: Array.from(document.querySelectorAll(".price-card")).map((c) => Math.round(c.getBoundingClientRect().height)), widths: Array.from(document.querySelectorAll(".price-card")).map((c) => Math.round(c.getBoundingClientRect().width)) }));
  console.log(JSON.stringify(info));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });