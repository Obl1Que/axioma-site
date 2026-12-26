const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(300);
  const out = await p.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const res = [];
    document.querySelectorAll("body *").forEach((e) => {
      const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden") return;
      const r = e.getBoundingClientRect();
      if (r.width && (r.right > vw + 1 || r.left < -1)) res.push({ tag: e.tagName, cls: (e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className || "").toString().slice(0, 50), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) });
    });
    return { vw, sw: document.documentElement.scrollWidth, bodySW: document.body.scrollWidth, count: res.length, top: res.slice(0, 30) };
  });
  console.log(JSON.stringify(out, null, 1).slice(0, 3000));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });