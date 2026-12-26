const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(400);
  const d = await p.evaluate(() => {
    const out = {};
    const h = (sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return Math.round(r.height); };
    for (const sel of ["#top", "#about", "#subjects", "#pricing", "#group", "#csca", "#reviews", "#faq", "#contact", ".footer"]) out[sel] = h(sel);
    for (const sel of [".hero-art", ".speech", ".subjects .section-head", ".system-grid", ".system-card", ".pricing .section-head", ".price-carousel", ".group-banner", ".group-art", ".group-mascot", ".csca-text", ".csca-art", ".china-card.doc", ".csca-mascot", ".reviews-grid", ".review-card", ".faq-head", ".faq-head .head-mascot", ".faq-list", ".contact .section-head", ".form-card", ".contact-grid", ".contact-card", ".info-card"]) out[sel] = h(sel);
    // отступы между секциями
    const gaps = {};
    const secs = Array.from(document.querySelectorAll("main > section, main > .marquee"));
    for (let i = 0; i < secs.length - 1; i++) { const a = secs[i].getBoundingClientRect(); const c = secs[i+1].getBoundingClientRect(); gaps[(secs[i].id || secs[i].className) + " -> " + (secs[i+1].id || secs[i+1].className)] = Math.round(c.top - a.bottom); }
    out.gaps = gaps;
    // отступы внутри: последний ребёнок секции до низа
    return out;
  });
  console.log(JSON.stringify(d, null, 1));
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/32m-contact.png", fullPage: false });
  await p.evaluate(() => window.scrollTo({ top: document.querySelector("#contact").getBoundingClientRect().top + scrollY - 20, behavior: "instant" }));
  await p.waitForTimeout(300);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/32m-contact.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });