const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await p.goto("https://obl1que.github.io/axioma-site/", { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(1000);
  const d = await p.evaluate(() => ({ hero: Math.round(document.querySelector("#top").getBoundingClientRect().height), group: Math.round(document.querySelector(".group-banner").getBoundingClientRect().height), cscaM: Math.round(document.querySelector(".csca-mascot").getBoundingClientRect().width), faqM: Math.round(document.querySelector(".faq-head .head-mascot").getBoundingClientRect().width), meta: document.querySelector("meta[name=viewport]").content, sw: document.documentElement.scrollWidth }));
  console.log(JSON.stringify(d));
  console.log("errs", JSON.stringify(errs));
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/41-live-mobile-top.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });