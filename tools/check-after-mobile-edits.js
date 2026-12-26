const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [390, 1440]) {
    const p = await b.newPage({ viewport: { width: w, height: 844 } });
    const errs = []; p.on("pageerror", (e) => errs.push(e.message));
    p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(800);
    await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
    await p.waitForTimeout(400);
    const d = await p.evaluate(() => {
      const out = {};
      const h = (sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return Math.round(r.height); };
      for (const sel of ["#top", "#about", "#subjects", "#pricing", "#group", "#csca", "#reviews", "#faq", "#contact", ".footer"]) out[sel] = h(sel);
      for (const sel of [".group-banner", ".csca-art", ".faq-head", ".form-card", ".contact-card", ".system-grid", ".reviews-grid", ".price-grid"]) out[sel] = h(sel);
      out.dotsPrice = document.querySelectorAll(".price-carousel .price-dot").length;
      out.dotsSubject = document.querySelectorAll(".subject-dots .price-dot").length;
      out.dotsReviews = document.querySelectorAll(".review-dots .price-dot").length;
      out.systemDisplay = getComputedStyle(document.querySelector(".system-grid")).display;
      out.docH = h(".csca-art .china-card.doc"); out.docW = (() => { const r = document.querySelector(".csca-art .china-card.doc").getBoundingClientRect(); return Math.round(r.width); })();
      out.reviewCards = document.querySelectorAll(".review-card").length;
      out.formTop = Math.round(document.querySelector(".form-card").getBoundingClientRect().top);
      out.contactTop = Math.round(document.querySelector(".contact .section-head").getBoundingClientRect().top);
      out.formBottom = Math.round(document.querySelector(".form-card").getBoundingClientRect().bottom);
      return out;
    });
    console.log(w + " => " + JSON.stringify(d));
    console.log(w + " errs: " + JSON.stringify(errs.slice(0, 6)));
    await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/33-" + w + "-view.png" });
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });