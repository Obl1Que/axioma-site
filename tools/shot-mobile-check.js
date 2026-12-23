const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  for (const [name, sel, off] of [["csca-art", ".csca-art", 70], ["hero-bottom", ".hero-pill", 250], ["faq", ".faq-head", 60], ["pricing-head", ".pricing-head", 60]]) {
    await p.evaluate(([sel, off]) => { const el = document.querySelector(sel); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: "instant" }); }, [sel, off]);
    await p.waitForTimeout(300);
    await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/21m-" + name + ".png" });
    console.log("saved", name);
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });