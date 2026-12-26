const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.addStyleTag({ content: "@media (max-width:560px){ .hero-art .speech { translate: calc(-50% + 130px) 0; } }" });
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  const d = await p.evaluate(() => { const s = document.querySelector(".speech").getBoundingClientRect(); const c = document.querySelector(".hero-cutout").getBoundingClientRect(); const a = document.querySelector(".hero-art").getBoundingClientRect(); return { speech: [Math.round(s.left), Math.round(s.right), Math.round(s.top), Math.round(s.bottom)], cutout: [Math.round(c.left), Math.round(c.right)], art: [Math.round(a.left), Math.round(a.right)], sw: document.documentElement.scrollWidth }; });
  console.log(JSON.stringify(d));
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/44m-speech-right.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });