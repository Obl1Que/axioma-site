const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  const st = await p.evaluate(() => ({ sl: Math.round(document.getElementById("price-track").scrollLeft), dots: document.querySelectorAll(".price-dot").length, first: document.querySelector(".price-card h3").textContent, active: Array.from(document.querySelectorAll(".price-dot")).findIndex((d) => d.classList.contains("is-active")) }));
  console.log("fresh 390:", JSON.stringify(st));
  await p.evaluate(() => window.scrollTo({ top: document.querySelector("#pricing").getBoundingClientRect().top + scrollY - 20, behavior: "instant" }));
  await p.waitForTimeout(400);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/30m-price-fresh.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });