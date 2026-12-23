const { chromium } = require("playwright-core");
const URL = "file:///C:/Users/Obl1Que/Desktop/site/index.html";
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelector(".uni-band").scrollIntoView({ block: "center", behavior: "instant" }));
  await p.waitForTimeout(600);
  const info = await p.evaluate(() => {
    const logos = Array.from(document.querySelectorAll(".uni-track-1 .uni-logo"));
    const m = document.querySelector(".uni-marquee").getBoundingClientRect();
    const target = logos.find((el) => { const r = el.getBoundingClientRect(); return r.left > 350 && r.right < 1050; });
    const r = target.getBoundingClientRect();
    return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), mtop: Math.round(m.top), mbottom: Math.round(m.bottom), logoH: Math.round(r.height), logoW: Math.round(r.width) };
  });
  console.log("before hover:", JSON.stringify(info));
  await p.mouse.move(info.x, info.y);
  await p.waitForTimeout(600);
  const after = await p.evaluate((pt) => {
    const el = document.elementFromPoint(pt.x, pt.y);
    const logo = el && el.closest(".uni-logo");
    if (!logo) return { found: false, tag: el && el.tagName };
    const r = logo.getBoundingClientRect();
    const m = logo.closest(".uni-marquee").getBoundingClientRect();
    return { found: true, transform: getComputedStyle(logo).transform, top: Math.round(r.top), bottom: Math.round(r.bottom), marqueeTop: Math.round(m.top), marqueeBottom: Math.round(m.bottom), fitsTop: r.top >= m.top, fitsBottom: r.bottom <= m.bottom, w: Math.round(r.width), h: Math.round(r.height) };
  }, info);
  console.log("after hover:", JSON.stringify(after));
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });