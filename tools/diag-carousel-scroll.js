const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage();
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  const m = await p.evaluate(() => { const r = {}; for (const [k, sel] of [["price", "#price-track"], ["subject", "#subject-track"], ["review", "#review-track"]]) { const e = document.querySelector(sel); const cs = getComputedStyle(e); r[k] = { ch: e.clientHeight, sh: e.scrollHeight, cw: e.clientWidth, sw: e.scrollWidth, top: e.scrollTop, ovY: cs.overflowY, pad: cs.padding }; } return r; });
  console.log("metrics:", JSON.stringify(m));
  const cdp = await ctx.newCDPSession(p);
  await p.evaluate(() => { window.scrollTo(0, document.querySelector("#price-track").getBoundingClientRect().top + scrollY - 300); });
  await p.waitForTimeout(300);
  const rect = await p.evaluate(() => { const r = document.querySelector("#price-track").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
  console.log("rect:", JSON.stringify(rect));
  const x = Math.round(rect.x + rect.w * 0.6); let y = Math.round(rect.y + rect.h * 0.5);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  for (let i = 1; i <= 8; i++) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x - i * 12, y: y - i * 4 }] }); await p.waitForTimeout(20); }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await p.waitForTimeout(800);
  const after = await p.evaluate(() => { const e = document.querySelector("#price-track"); return { top: e.scrollTop, left: Math.round(e.scrollLeft), pageY: Math.round(scrollY) }; });
  console.log("after diagonal swipe:", JSON.stringify(after));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });