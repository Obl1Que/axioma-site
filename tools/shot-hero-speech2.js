const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(300);
  const m = await p.evaluate(() => { const s = document.querySelector(".speech").getBoundingClientRect(); const i = document.querySelector(".hero-cutout").getBoundingClientRect(); return { speech: [Math.round(s.left), Math.round(s.right), Math.round(s.top), Math.round(s.bottom)], cutout: [Math.round(i.left), Math.round(i.right), Math.round(i.top)] }; });
  console.log("speech/cutout:", JSON.stringify(m));
  await p.evaluate(() => { const el = document.querySelector(".hero-art"); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 30, behavior: "instant" }); });
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/33m-hero-speech2.png" });
  await p.evaluate(() => { const el = document.querySelector(".contact-side"); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 20, behavior: "instant" }); });
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/33m-contact-side2.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });