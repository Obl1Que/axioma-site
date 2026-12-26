const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(400);
  const d = await p.evaluate(() => {
    const o = {};
    const h = (sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { h: Math.round(r.height), w: Math.round(r.width), top: Math.round(r.top + scrollY) }; };
    for (const sel of [".group-text", ".group-text h2", ".group-text p", ".group-price-line", ".group-actions", ".group-art", ".g-price", ".group-mascot"]) o[sel] = h(sel);
    for (const sel of [".csca-text", ".csca-text h2", ".csca-text p", ".csca-list", ".csca-prices", ".csca-note", ".csca-text .btn", ".csca-art", ".csca-mascot", ".china-card.doc", ".doc-head", ".doc-title", ".doc-lead", ".doc-fields", ".doc-row", ".doc-foot", ".uni-band"]) o[sel] = h(sel);
    for (const sel of [".faq-head", ".faq-head .head-mascot", ".faq-head .section-head", ".faq-head h2", ".faq-head .eyebrow", ".faq-list"]) o[sel] = h(sel);
    for (const sel of [".contact .section-head", ".contact .section-head h2", ".contact .section-sub", ".form-card", ".form-card .field", ".form-card .form-row", ".form-card textarea", ".form-card button", ".form-legal", ".contact-card", ".contact-row", ".info-card", ".info-line"]) o[sel] = h(sel);
    return o;
  });
  console.log(JSON.stringify(d, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });