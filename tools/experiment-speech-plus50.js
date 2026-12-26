const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.addStyleTag({ content: "@media (max-width:560px){ .hero-art .speech { translate: calc(-50% + 211px) 0; } }" });
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(400);
  const d = await p.evaluate(() => { const s = document.querySelector(".speech").getBoundingClientRect(); const a = document.querySelector(".hero-art").getBoundingClientRect(); return { speech: [Math.round(s.left), Math.round(s.right)], art: [Math.round(a.left), Math.round(a.right)], sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }; });
  console.log(JSON.stringify(d));
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/45m-speech-plus50.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });