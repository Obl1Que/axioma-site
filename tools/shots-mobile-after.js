const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(400);
  const shots = [["subjects-nav", ".system-grid", 200], ["csca-art2", ".csca-art", -60], ["contact-top", "#contact", 40], ["contact-form-bottom", "#booking-form", 300], ["hero-speech", ".hero-art", -40]];
  for (const [name, sel, off] of shots) {
    await p.evaluate(([sel, off]) => { const el = document.querySelector(sel); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: "instant" }); }, [sel, off]);
    await p.waitForTimeout(300);
    await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/33m-" + name + ".png" });
  }
  console.log("ok");
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });