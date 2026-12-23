const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [1024, 768]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(700);
    await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
    await p.waitForTimeout(900);
    await p.evaluate(() => window.scrollTo({ top: document.querySelector(".csca").getBoundingClientRect().top + scrollY + 80, behavior: "instant" }));
    await p.waitForTimeout(600);
    await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/23-csca-" + w + ".png" });
    const d = await p.evaluate(() => { const q = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), Math.round(r.top + scrollY), Math.round(r.bottom + scrollY)]; }; return { art: q(".csca-art"), mascot: q(".csca-mascot"), doc: q(".china-card.doc"), text: q(".csca-text") }; });
    console.log(w, JSON.stringify(d));
    await p.close();
  }
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".uni-band").getBoundingClientRect().top + scrollY - 80, behavior: "instant" }));
  await p.waitForTimeout(300);
  const before = await p.evaluate(() => getComputedStyle(document.querySelector(".uni-logo")).transform);
  await p.locator(".uni-logo").first().hover();
  await p.waitForTimeout(400);
  const after = await p.evaluate(() => { const el = document.querySelector(".uni-logo"); const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return { tr: cs.transform, w: Math.round(r.width), h: Math.round(r.height), shadow: cs.boxShadow }; });
  console.log("UNI hover before:", before, "after:", JSON.stringify(after));
  // mobile csca-art
  const m = await b.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await m.waitForTimeout(700);
  await m.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await m.evaluate(() => window.scrollTo({ top: document.querySelector(".csca-art").getBoundingClientRect().top + scrollY - 70, behavior: "instant" }));
  await m.waitForTimeout(300);
  await m.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/21m-csca-art.png" });
  console.log("mobile shot saved");
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });