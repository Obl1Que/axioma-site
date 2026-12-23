const { chromium } = require("playwright-core");
const URL = "file:///C:/Users/Obl1Que/Desktop/site/index.html";
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForTimeout(700);
  // 1. нет вращения
  const rot = await p.evaluate(() => Array.from(document.querySelectorAll(".bg-sym")).map((w) => { const t = getComputedStyle(w).transform; const m = t.match(/matrix\(([^)]+)\)/); if (!m) return t; const v = m[1].split(",").map(Number); return Math.round(Math.abs(v[1] || 0) + Math.abs(v[2] || 0)); }).reduce((a, c) => a + c, 0));
  console.log("total rotation components (0 = no rotation):", rot);
  // 2. плавание
  const centers = () => p.evaluate(() => Array.from(document.querySelectorAll(".bg-sym")).map((w) => { const r = w.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y)]; }));
  const c0 = await centers();
  await p.waitForTimeout(1500);
  const c1 = await centers();
  const moved = c0.map((v, i) => Math.round(Math.hypot(c1[i][0] - v[0], c1[i][1] - v[1])));
  console.log("floating in 1.5s (px):", JSON.stringify(moved.slice(0, 5)), "min:", Math.min(...moved), "max:", Math.max(...moved));
  // 3. отталкивание без возврата
  const tgt = await p.evaluate(() => { const list = Array.from(document.querySelectorAll(".bg-sym")); for (const w of list) { const r = w.getBoundingClientRect(); if (r.top > 150 && r.bottom < 800 && r.left > 100 && r.right < 1300) return { i: list.indexOf(w), x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2), text: w.textContent }; } return null; });
  console.log("target:", JSON.stringify(tgt));
  const pre = await p.evaluate((i) => { const r = document.querySelectorAll(".bg-sym")[i].getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; }, tgt.i);
  await p.mouse.move(tgt.x, tgt.y);
  await p.waitForTimeout(900);
  const post = await p.evaluate((i) => { const r = document.querySelectorAll(".bg-sym")[i].getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; }, tgt.i);
  await p.mouse.move(5, 5);
  await p.waitForTimeout(1400);
  const after = await p.evaluate((i) => { const r = document.querySelectorAll(".bg-sym")[i].getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; }, tgt.i);
  const d = (a, b) => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]));
  console.log("before hover:", JSON.stringify(pre), "after hover:", JSON.stringify(post), "after leaving:", JSON.stringify(after));
  console.log("displaced by hover:", d(pre, post), "px; stayed displaced after leave (vs start):", d(pre, after), "px; came back? ->", d(pre, after) < 30);
  console.log("errors:", errs.length ? errs : "none");
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });