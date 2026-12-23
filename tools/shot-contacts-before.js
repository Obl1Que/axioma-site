const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(700);
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".contact-side").getBoundingClientRect().top + scrollY - 100, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/24-contacts-before.png" });
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".footer").getBoundingClientRect().top + scrollY - 300, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/24-footer-before.png" });
  const counts = await p.evaluate(() => ({ footerSoc: document.querySelectorAll(".footer-social .soc").length, contactIcons: document.querySelectorAll(".contact-row .c-icon").length }));
  console.log(JSON.stringify(counts));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });