const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  const el = p.locator(".china-card.doc");
  await el.scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  await el.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/21-csca-doc.png" });
  console.log("doc shot saved");
  // полный блок CSCA (art + текст)
  await p.evaluate(() => window.scrollTo(0, document.querySelector(".csca-grid").getBoundingClientRect().top + scrollY - 20));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/21-csca-section.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });