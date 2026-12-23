const { chromium } = require("playwright-core");
const fs = require("fs");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(900);
  const data = await p.evaluate(() => ({
    title: document.title,
    meta: Array.from(document.querySelectorAll("meta[name=description],meta[property^=og]")).map((m) => [m.getAttribute("name") || m.getAttribute("property"), m.content]),
    ld: document.querySelector("script[type=\"application/ld+json\"]").textContent,
    text: document.body.innerText.replace(/\s+/g, " ").trim(),
    counts: { reveal: document.querySelectorAll("[data-reveal]").length, count: document.querySelectorAll("[data-count]").length, stats: document.querySelectorAll(".stat").length, mini: document.querySelectorAll(".mini-stat").length, sys: document.querySelectorAll(".system-card").length, price: document.querySelectorAll(".price-card").length, rev: document.querySelectorAll(".review-card").length, faq: document.querySelectorAll(".faq-item").length, glyph: document.querySelectorAll(".csca-glyphs span").length, opt: document.querySelectorAll("select option").length, chips: document.querySelectorAll(".chip").length },
    heroStats: Array.from(document.querySelectorAll(".hero-stats .stat")).map((e) => e.textContent),
    aboutStats: Array.from(document.querySelectorAll(".about-stats .mini-stat")).map((e) => e.textContent),
    checkList: Array.from(document.querySelectorAll(".check-list li")).map((e) => e.textContent),
    reviewCards: Array.from(document.querySelectorAll(".review-card")).map((e) => e.textContent.replace(/\s+/g," ").trim()),
    faqItems: Array.from(document.querySelectorAll(".faq-item")).map((e) => e.textContent.replace(/\s+/g," ").trim()),
    priceCards: Array.from(document.querySelectorAll(".price-card")).map((e) => e.textContent.replace(/\s+/g," ").trim()),
    subjectCards: Array.from(document.querySelectorAll(".system-card")).map((e) => e.textContent.replace(/\s+/g," ").trim()),
    docRows: Array.from(document.querySelectorAll(".doc-row")).map((e) => e.textContent),
    infoLines: Array.from(document.querySelectorAll(".info-line")).map((e) => e.textContent.replace(/\s+/g," ").trim()),
  }));
  fs.writeFileSync("C:/Users/Obl1Que/Desktop/site/tools/content-baseline.json", JSON.stringify(data, null, 1));
  console.log("baseline saved; text len", data.text.length, "counts", JSON.stringify(data.counts));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });