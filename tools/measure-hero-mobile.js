const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(400);
  const d = await p.evaluate(() => {
    const o = {}; const h = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width) }; };
    for (const s of ["#top", ".hero-grid", ".hero-text", ".hero-text h1", ".hero-sub", ".hero-actions", ".hero-stats", ".hero-art-wrap", ".hero-art", ".hero-cutout", ".speech", ".hero-pill", ".chip-pi", ".chip-sqrt", ".chip-sqr", ".chip-code"]) o[s] = h(s);
    const g = getComputedStyle(document.querySelector(".hero-grid")); o.heroGrid = { display: g.display, gap: g.gap, rows: g.gridTemplateRows };
    const aw = getComputedStyle(document.querySelector(".hero-art-wrap")); o.artWrap = { marginBottom: aw.marginBottom, marginTop: aw.marginTop };
    return o;
  });
  console.log(JSON.stringify(d, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });