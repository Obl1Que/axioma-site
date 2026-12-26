const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  const d = await p.evaluate(() => {
    const base = document.querySelector(".hero-art").getBoundingClientRect();
    const rr = (sel) => { const e = document.querySelector(sel); const r = e.getBoundingClientRect(); return { x: Math.round(r.left - base.left), y: Math.round(r.top - base.top), w: Math.round(r.width), h: Math.round(r.height), fs: getComputedStyle(e).fontSize }; };
    const o = { base: { w: Math.round(base.width), h: Math.round(base.height) } };
    for (const s of [".hero-cutout", ".speech", ".chip-pi", ".chip-sqrt", ".chip-sqr", ".chip-code", ".hero-pill"]) o[s] = rr(s);
    return o;
  });
  console.log(JSON.stringify(d, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });