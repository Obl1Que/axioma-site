const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  const before = await p.evaluate(() => {
    const e = document.querySelector("#price-track"); const er = e.getBoundingClientRect();
    const arr = []; e.querySelectorAll("*").forEach((c) => { const r = c.getBoundingClientRect(); if (r.bottom > er.bottom + 0.5) arr.push([String(c.className).slice(0, 30), Math.round(r.bottom - er.bottom)]); });
    return { sh: e.scrollHeight, ch: e.clientHeight, maxOver: Math.max(0, ...arr.map(a => a[1])), sample: arr.slice(0, 8) };
  });
  console.log("before in:", JSON.stringify(before));
  // simulate: user got scrollTop during reveal, then reveal done
  const r = await p.evaluate(() => { const e = document.querySelector("#price-track"); e.scrollTop = 6; const was = e.scrollTop; document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")); return { setTo: was }; });
  await p.waitForTimeout(900);
  const after = await p.evaluate(() => { const e = document.querySelector("#price-track"); return { top: e.scrollTop, ch: e.clientHeight, sh: e.scrollHeight }; });
  console.log("after set 6 then in:", JSON.stringify(after));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });