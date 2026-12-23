const { chromium } = require("playwright-core");
const URL = "file:///C:/Users/Obl1Que/Desktop/site/index.html";
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => ({
    tracks: Array.from(document.querySelectorAll(".uni-track")).map((t) => { const b = t.getBoundingClientRect(); return { h: Math.round(b.height), y: Math.round(b.y + scrollY), anim: getComputedStyle(t).animationDuration, dir: getComputedStyle(t).animationDirection }; }),
    marquees: Array.from(document.querySelectorAll(".uni-marquee")).map((m) => Math.round(m.getBoundingClientRect().height)),
    band: Math.round(document.querySelector(".uni-band").getBoundingClientRect().height),
    logo: (() => { const l = document.querySelector(".uni-logo").getBoundingClientRect(); return { w: Math.round(l.width), h: Math.round(l.height) }; })(),
    cscaH: Math.round(document.querySelector(".csca").getBoundingClientRect().height)
  }));
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });