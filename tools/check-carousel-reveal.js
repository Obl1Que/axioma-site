const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => window.scrollTo({ top: document.querySelector("#pricing").getBoundingClientRect().top + scrollY - 60, behavior: "instant" }));
  await p.waitForTimeout(700);
  const st = () => p.evaluate(() => Array.from(document.querySelectorAll(".price-card")).map((c) => ({ in: c.classList.contains("in"), op: getComputedStyle(c).opacity })));
  console.log("after scroll to pricing:", JSON.stringify(await st()));
  await p.locator(".price-next").click(); await p.waitForTimeout(1200);
  console.log("after next (1):", JSON.stringify(await st()));
  await p.locator(".price-next").click(); await p.waitForTimeout(1200);
  console.log("after next (2):", JSON.stringify(await st()));
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/30-price-carousel-live.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });