const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(400);
  const shots = [["gap-pricing", ".subjects .system-card:last-child", -150], ["gap-contact", ".faq-list", 300], ["group-bottom", ".group-banner", 600], ["csca-art", ".csca-art", -120], ["contact-lower", "#booking-form", 420], ["contact-side", ".contact-side", -40]];
  for (const [name, sel, off] of shots) {
    await p.evaluate(([sel, off]) => { const el = document.querySelector(sel); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: "instant" }); }, [sel, off]);
    await p.waitForTimeout(300);
    await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/32m-" + name + ".png" });
    console.log("saved", name);
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });