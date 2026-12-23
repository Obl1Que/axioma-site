const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(500);
  await p.evaluate(() => { const el = document.querySelector(".about-grid"); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 70); });
  await p.waitForTimeout(400);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/21-about.png" });
  // hover тест кнопки CSCA
  const btn = p.locator(".csca-text .btn-yellow");
  await btn.scrollIntoViewIfNeeded();
  await p.waitForTimeout(500);
  const before = await btn.evaluate((el) => { const cs = getComputedStyle(el); return { transform: cs.transform, shadow: cs.boxShadow, transition: cs.transition }; });
  await btn.hover();
  await p.waitForTimeout(400);
  const after = await btn.evaluate((el) => { const cs = getComputedStyle(el); return { transform: cs.transform, shadow: cs.boxShadow }; });
  console.log("BEFORE", JSON.stringify(before));
  console.log("AFTER ", JSON.stringify(after));
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/21-csca-hover.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });