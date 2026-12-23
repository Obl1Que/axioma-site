const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(600);
  await p.evaluate(() => window.scrollTo({ top: document.querySelector("#pricing").getBoundingClientRect().top + scrollY - 60, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/30-pricing-section.png" });
  const car = p.locator(".price-carousel");
  await car.scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  await car.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/30-price-carousel.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });