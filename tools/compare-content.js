const { chromium } = require("playwright-core");
const fs = require("fs");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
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
  const orig = JSON.parse(fs.readFileSync("C:/Users/Obl1Que/Desktop/site/tools/content-baseline-orig.json", "utf8"));
  const keys = ["title","meta","ld","text","counts","heroStats","aboutStats","checkList","reviewCards","faqItems","priceCards","subjectCards","docRows","infoLines"];
  let diffs = 0;
  for (const k of keys) {
    const a = JSON.stringify(orig[k]); const c = JSON.stringify(data[k]);
    if (a !== c) { diffs++; console.log("DIFF", k); console.log(" orig:", a.slice(0, 400)); console.log(" new :", c.slice(0, 400)); }
  }
  console.log("diffs:", diffs, "errs:", JSON.stringify(errs.slice(0, 5)));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });