const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  const grid = p.locator(".system-grid");
  await grid.scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  await grid.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/29-system-grid.png" });
  console.log(await p.evaluate(() => Array.from(document.querySelectorAll(".system-card")).map((c) => c.textContent.replace(/\s+/g, " ").trim().slice(0, 90))));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });