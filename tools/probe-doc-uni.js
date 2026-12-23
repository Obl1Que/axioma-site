const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [1440, 1024, 768, 561]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(500);
    const d = await p.evaluate(() => {
      const doc = document.querySelector(".china-card.doc");
      const r = doc.getBoundingClientRect();
      return { docW: Math.round(r.width), clientH: doc.clientHeight, scrollH: doc.scrollHeight, overflow: doc.scrollHeight > doc.clientHeight + 1, sw: document.documentElement.scrollWidth };
    });
    console.log(w, JSON.stringify(d));
    await p.close();
  }
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(500);
  await p.addStyleTag({ content: ".uni-track { animation-play-state: paused !important; }" });
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".uni-band").getBoundingClientRect().top + scrollY - 80, behavior: "instant" }));
  await p.waitForTimeout(300);
  const before = await p.evaluate(() => { const el = document.querySelector(".uni-logo"); const r = el.getBoundingClientRect(); return { t: getComputedStyle(el).transform, w: Math.round(r.width) }; });
  await p.locator(".uni-logo").first().hover();
  await p.waitForTimeout(400);
  const after = await p.evaluate(() => { const el = document.querySelector(".uni-logo"); const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return { t: cs.transform, w: Math.round(r.width), shadow: cs.boxShadow.slice(0, 60) }; });
  console.log("UNI before", JSON.stringify(before), "after", JSON.stringify(after));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });