const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [1440, 1024, 768, 561, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(500);
    const d = await p.evaluate(() => {
      const doc = document.querySelector(".china-card.doc");
      const i = doc.querySelector(".doc-sign i");
      const ir = i.getBoundingClientRect(); const dr = doc.getBoundingClientRect();
      return { docW: Math.round(dr.width), h: doc.clientHeight, sh: doc.scrollHeight, signFont: getComputedStyle(i).fontSize, signLines: Math.round(ir.height), signRight: Math.round(ir.right), docRight: Math.round(dr.right), sw: document.documentElement.scrollWidth };
    });
    console.log(w, JSON.stringify(d));
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });