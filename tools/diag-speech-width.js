const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  console.log("before:", JSON.stringify(await p.evaluate(() => { const e = document.querySelector(".speech"); const cs = getComputedStyle(e); return { w: Math.round(e.getBoundingClientRect().width), fs: cs.fontSize, mw: cs.maxWidth, pad: cs.padding, transform: cs.translate }; })));
  await p.addStyleTag({ content: "@media (max-width:560px){ .hero-art .speech { max-width: 62%; } }" });
  console.log("after mw62:", JSON.stringify(await p.evaluate(() => { const e = document.querySelector(".speech"); const cs = getComputedStyle(e); return { w: Math.round(e.getBoundingClientRect().width), fs: cs.fontSize, mw: cs.maxWidth, pad: cs.padding }; })));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });