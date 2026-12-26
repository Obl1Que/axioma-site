const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 360, height: 780 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(300);
  const d = await p.evaluate(() => { const h = (s) => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; }; return { faqHead: h(".faq-head"), mascot: h(".faq-head .head-mascot"), h2: h(".faq-head h2"), head: h(".faq-head .section-head"), sw: document.documentElement.scrollWidth }; });
  console.log(JSON.stringify(d));
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".faq-head").getBoundingClientRect().top + scrollY - 70, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/36-360-faq.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });