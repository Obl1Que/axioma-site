const { chromium } = require("playwright-core");
const fs = require("fs");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [390, 375, 360]) {
    const p = await b.newPage({ viewport: { width: w, height: 844 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(700);
    await p.addStyleTag({ content: fs.readFileSync("C:/Users/Obl1Que/Desktop/site/tools/experiment-speech2.css", "utf8") });
    await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
    await p.waitForTimeout(400);
    const d = await p.evaluate(() => { const s = document.querySelector(".speech").getBoundingClientRect(); return { speech: [Math.round(s.left), Math.round(s.right), Math.round(s.width)], vw: innerWidth, sw: document.documentElement.scrollWidth }; });
    console.log(w, JSON.stringify(d));
    if (w === 390) await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/45m-speech-plus50b.png" });
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });