const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [390, 768, 1024]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(700);
    await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
    await p.waitForTimeout(500);
    await p.evaluate(() => window.scrollTo({ top: document.querySelector(".about-grid").getBoundingClientRect().top + scrollY - 70, behavior: "instant" }));
    await p.waitForTimeout(300);
    await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/26-about-" + w + ".png" });
    const d = await p.evaluate(() => { const q = (sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }; return { cut: q(".about-cutout"), plate: q(".photo-plate") }; });
    console.log(w, JSON.stringify(d));
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });