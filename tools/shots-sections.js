const { chromium } = require("playwright-core");
const path = require("path");
const SITE = "C:/Users/Obl1Que/Desktop/site";
const URL = "file:///" + SITE + "/index.html";
const OUT = path.join(SITE, "screenshots");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const [w, h, tag] of [[1440, 900, "18"], [390, 844, "18m"]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto(URL, { waitUntil: "load" });
    await p.waitForTimeout(900);
    await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
    await p.waitForTimeout(600);
    for (const id of ["subjects", "pricing", "group", "csca", "reviews", "faq"]) {
      await p.evaluate((id) => { const el = document.getElementById(id); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 60, behavior: "instant" }); }, id);
      await p.waitForTimeout(300);
      await p.screenshot({ path: path.join(OUT, tag + "-section-" + id + ".png") });
      console.log("saved", tag, id);
    }
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });