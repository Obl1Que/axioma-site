const { chromium } = require("playwright-core");
const URL = "file:///C:/Users/Obl1Que/Desktop/site/index.html";
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForTimeout(1000);
  const target = await p.evaluate(() => {
    const list = Array.from(document.querySelectorAll(".bg-sym i"));
    for (const g of list) {
      const r = g.getBoundingClientRect();
      if (r.top > 120 && r.bottom < 820 && r.left > 80 && r.right < 1360) return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), n: list.length, text: g.textContent };
    }
    return null;
  });
  console.log("target:", JSON.stringify(target));
  await p.mouse.move(target.x, target.y);
  await p.waitForTimeout(250);
  const moved = await p.evaluate(() => {
    const list = Array.from(document.querySelectorAll(".bg-sym i"));
    const changed = list.filter((g) => g.style.transform && g.style.transform.length > 0);
    return { count: changed.length, sample: changed.slice(0, 2).map((g) => ({ text: g.textContent, tr: g.style.transform.slice(0, 90) })) };
  });
  console.log("after mouse near:", JSON.stringify(moved));
  await p.mouse.move(5, 5);
  await p.waitForTimeout(700);
  const back = await p.evaluate(() => Array.from(document.querySelectorAll(".bg-sym i")).filter((g) => g.style.transform && g.style.transform.length > 0).length);
  console.log("transformed glyphs after moving away:", back);
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });