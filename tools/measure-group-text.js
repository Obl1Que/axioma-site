const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(300);
  const d = await p.evaluate(() => {
    const el = document.querySelector(".group-price-line"); const r = el.getBoundingClientRect();
    const range = document.createRange(); range.selectNodeContents(el); const tr = range.getBoundingClientRect();
    const m = document.querySelector(".group-mascot").getBoundingClientRect();
    return { block: [Math.round(r.top), Math.round(r.bottom)], text: [Math.round(tr.top), Math.round(tr.bottom)], masc: [Math.round(m.top), Math.round(m.bottom)], font: getComputedStyle(el).fontSize };
  });
  console.log(JSON.stringify(d));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });