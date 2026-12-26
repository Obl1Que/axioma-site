const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(300);
  const out = await p.evaluate(() => {
    const before = { sw: document.documentElement.scrollWidth, bsw: document.body.scrollWidth };
    document.body.style.overflowX = "visible";
    const after = { sw: document.documentElement.scrollWidth, bsw: document.body.scrollWidth };
    let offenders = [];
    if (after.sw > 390) {
      document.querySelectorAll("body *").forEach((e) => {
        const r = e.getBoundingClientRect();
        if (r.width && r.right > 391) {
          // check if clipped by ancestor
          let clipped = false, a = e.parentElement;
          while (a && a !== document.body) { const cs = getComputedStyle(a); if (cs.overflowX !== "visible") { clipped = true; break; } a = a.parentElement; }
          if (!clipped) offenders.push({ tag: e.tagName, cls: (e.className || "").toString().slice(0, 60), l: Math.round(r.left), r: Math.round(r.right), pos: getComputedStyle(e).position });
        }
      });
    }
    return { before, after, offenders: offenders.slice(0, 20) };
  });
  console.log(JSON.stringify(out, null, 1).slice(0, 3000));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });