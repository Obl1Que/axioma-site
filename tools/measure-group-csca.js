const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(300);
  const d = await p.evaluate(() => {
    const rel = (sel, base) => { const e = document.querySelector(sel); const bs = document.querySelector(base); if (!e || !bs) return null; const r = e.getBoundingClientRect(); const p = bs.getBoundingClientRect(); return { x: Math.round(r.left - p.left), y: Math.round(r.top - p.top), w: Math.round(r.width), h: Math.round(r.height), bot: Math.round(r.bottom - p.top) }; };
    const gb = ".group-banner"; const ca = ".csca-art";
    return { gb: rel(".group-banner", ".group-banner"), gt: rel(".group-text", gb), gactions: rel(".group-actions", gb), btn1: rel(".group-actions .btn:first-child", gb), btn2: rel(".group-actions .btn:last-child", gb), garg: rel(".group-art", gb), gprice: rel(".group-price-line", gb), tpar: rel(".group-text p", gb),
      cscaArt: rel(".csca-art", ca), cdoc: rel(".csca-art .china-card.doc", ca), cmascot: rel(".csca-mascot", ca), cscaText: rel(".csca-text", ".csca"), faqM: rel(".faq-head .head-mascot", ".faq-head"), faqHead: rel(".faq-head .section-head", ".faq-head") };
  });
  console.log(JSON.stringify(d));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });