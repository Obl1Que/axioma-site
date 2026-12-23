const { chromium } = require("playwright-core");
const URL = "file:///C:/Users/Obl1Que/Desktop/site/index.html";
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForTimeout(900);
  const tgt = await p.evaluate(() => { const list = Array.from(document.querySelectorAll(".bg-sym")); for (let i = 0; i < list.length; i++) { const r = list[i].getBoundingClientRect(); if (r.top > 150 && r.bottom < 800 && r.left > 100 && r.right < 1300) return { i: i, x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2), text: list[i].textContent }; } return null; });
  console.log("target:", JSON.stringify(tgt));
  const pos = (i) => p.evaluate((i) => { const r = document.querySelectorAll(".bg-sym")[i].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, i);
  const start = await pos(tgt.i);
  await p.mouse.move(tgt.x, tgt.y);
  const speeds = [];
  let prev = await pos(tgt.i);
  const t0 = Date.now();
  for (let k = 0; k < 26; k++) {
    await p.waitForTimeout(100);
    const cur = await pos(tgt.i);
    const dt = (Date.now() - t0) / 1000;
    const d = Math.hypot(cur[0] - prev[0], cur[1] - prev[1]);
    speeds.push(Math.round(d / 0.1));
    prev = cur;
  }
  console.log("speed per 100ms (px/s):", JSON.stringify(speeds));
  const peak = Math.max(...speeds);
  const peakIdx = speeds.indexOf(peak);
  console.log("peak:", peak, "at step", peakIdx, "; last 5:", JSON.stringify(speeds.slice(-5)));
  const after = await pos(tgt.i);
  console.log("total displacement:", Math.round(Math.hypot(after[0] - start[0], after[1] - start[1])), "px");
  await p.mouse.move(5, 5);
  await p.waitForTimeout(1200);
  const afterLeave = await pos(tgt.i);
  console.log("after leaving (1.2s):", JSON.stringify(afterLeave.map(Math.round)), "dist from start:", Math.round(Math.hypot(afterLeave[0] - start[0], afterLeave[1] - start[1])));
  console.log("errors:", errs.length ? errs : "none");
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });