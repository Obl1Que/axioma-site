const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  const before = await p.evaluate(() => { const o = {}; for (const [k, sel] of [["price", "#price-track"], ["subject", "#subject-track"], ["review", "#review-track"]]) { const e = document.querySelector(sel); o[k] = { ch: e.clientHeight, sh: e.scrollHeight, oy: getComputedStyle(e).overflowY }; } return o; });
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(900);
  const after = await p.evaluate(() => { const o = {}; for (const [k, sel] of [["price", "#price-track"], ["subject", "#subject-track"], ["review", "#review-track"]]) { const e = document.querySelector(sel); o[k] = { ch: e.clientHeight, sh: e.scrollHeight }; } o.footPB = getComputedStyle(document.querySelector(".footer")).paddingBottom; o.footH = Math.round(document.querySelector(".footer").getBoundingClientRect().height); o.scrollH = document.documentElement.scrollHeight; return o; });
  console.log("before:", JSON.stringify(before));
  console.log("after:", JSON.stringify(after));
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/43m-hero-after-chips.png" });
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p.waitForTimeout(400);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/43m-bottom-after.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });