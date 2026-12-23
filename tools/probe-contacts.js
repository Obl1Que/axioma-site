const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  const links = await p.evaluate(() => ({
    soc: Array.from(document.querySelectorAll(".footer-social .soc")).map((a) => [a.getAttribute("aria-label"), a.getAttribute("href")]),
    contact: Array.from(document.querySelectorAll(".contact-row")).map((a) => [a.getAttribute("href"), a.getAttribute("data-contact")]),
    svgSizes: Array.from(document.querySelectorAll(".footer-social .soc svg, .contact-row .c-icon svg")).map((s) => Math.round(s.getBoundingClientRect().width)),
    dupIds: (() => { const ids = Array.from(document.querySelectorAll("[id]")).map((e) => e.id); return ids.filter((v, i) => ids.indexOf(v) !== i); })(),
  }));
  console.log(JSON.stringify(links));
  await p.close();
  const m = await b.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await m.waitForTimeout(700);
  await m.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await m.waitForTimeout(500);
  await m.evaluate(() => window.scrollTo({ top: document.querySelector(".contact-side").getBoundingClientRect().top + scrollY - 90, behavior: "instant" }));
  await m.waitForTimeout(300);
  await m.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/24m-contacts.png" });
  await m.evaluate(() => window.scrollTo({ top: document.querySelector(".footer").getBoundingClientRect().top + scrollY - 100, behavior: "instant" }));
  await m.waitForTimeout(300);
  await m.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/24m-footer.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });