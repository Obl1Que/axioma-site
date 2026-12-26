const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(400);
  const el = p.locator("#contact");
  await el.scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/33-1440-contact.png" });
  await p.evaluate(() => window.scrollTo({ top: document.querySelector(".contact-side").getBoundingClientRect().top + scrollY - 100, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/33-1440-contact-side.png" });
  console.log("ok");
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });