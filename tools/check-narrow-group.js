const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [360, 375, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 780 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(700);
    await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
    await p.waitForTimeout(300);
    const d = await p.evaluate(() => { const r = (s) => { const x = document.querySelector(s).getBoundingClientRect(); return [Math.round(x.left), Math.round(x.right)]; }; const h2 = document.querySelector(".faq-head h2").getBoundingClientRect(); return { btn1: r(".group-actions .btn:first-child"), mascot: r(".group-mascot"), faqM: r(".faq-head .head-mascot"), faqH2: Math.round(h2.height), sw: document.documentElement.scrollWidth }; });
    console.log(w, JSON.stringify(d));
    if (w === 360) { await p.evaluate(() => window.scrollTo({ top: document.querySelector(".group-banner").getBoundingClientRect().top + scrollY - 10, behavior: "instant" })); await p.waitForTimeout(300); await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/36-360-group2.png" }); }
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });