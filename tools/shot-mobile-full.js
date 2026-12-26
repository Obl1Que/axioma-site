const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/33m-full.png", fullPage: true });
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  console.log("full height:", h);
  await p.locator(".subject-next").click(); await p.waitForTimeout(800);
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".system-grid").getBoundingClientRect().top + scrollY - 20, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/33m-subjects-slide2.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });