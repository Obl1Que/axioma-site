const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  const before = await p.evaluate(() => { const e = document.querySelector("#price-track"); return { ch: e.clientHeight, sh: e.scrollHeight }; });
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(800);
  const after = await p.evaluate(() => { const out = {}; for (const [k, sel] of [["price", "#price-track"], ["subject", "#subject-track"], ["review", "#review-track"]]) { const e = document.querySelector(sel); out[k] = { ch: e.clientHeight, sh: e.scrollHeight }; } return out; });
  console.log("before:", JSON.stringify(before), "after in:", JSON.stringify(after));
  const ext = await p.evaluate(() => {
    const e = document.querySelector("#price-track"); const er = e.getBoundingClientRect(); const pb = er.bottom - parseFloat(getComputedStyle(e).paddingBottom);
    const arr = []; e.querySelectorAll("*").forEach((c) => { const r = c.getBoundingClientRect(); if (r.bottom > er.bottom + 0.5 || r.top < er.top - 0.5) arr.push([c.className || c.tagName, Math.round(r.top - er.top), Math.round(r.bottom - er.top)]); });
    return { ch: e.clientHeight, sh: e.scrollHeight, box: [Math.round(er.top), Math.round(er.bottom)], over: arr.slice(0, 15) };
  });
  console.log("price overflowing children:", JSON.stringify(ext));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });