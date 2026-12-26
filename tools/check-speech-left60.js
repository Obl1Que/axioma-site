const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [390, 375, 360]) {
    const p = await b.newPage({ viewport: { width: w, height: 844 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(700);
    await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
    await p.waitForTimeout(300);
    const d = await p.evaluate(() => { const s = document.querySelector(".speech").getBoundingClientRect(); return { speech: [Math.round(s.left), Math.round(s.right)], vw: innerWidth, sw: document.documentElement.scrollWidth }; });
    console.log(w, JSON.stringify(d));
    if (w === 390) await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/46m-speech-left60.png" });
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });