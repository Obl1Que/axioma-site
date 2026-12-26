const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await p.goto("https://obl1que.github.io/axioma-site/", { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(1200);
  const d = await p.evaluate(() => ({
    heroStat: document.querySelector(".hero-stats .stat:last-child b span")?.textContent,
    aboutStats: Array.from(document.querySelectorAll(".about-stats .mini-stat b")).map((e) => e.textContent).join(","),
    reviews: document.querySelectorAll(".review-card").length,
    review1: document.querySelector(".review-card p").textContent.slice(0, 40),
    dotsSubject: document.querySelectorAll(".subject-dots .price-dot").length,
    dotsReviews: document.querySelectorAll(".review-dots .price-dot").length,
    formH: Math.round(document.querySelector(".form-card").getBoundingClientRect().height),
    overflow: document.documentElement.scrollWidth > innerWidth
  }));
  console.log(JSON.stringify(d));
  console.log("errs:", JSON.stringify(errs.slice(0, 5)));
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/34-live-mobile-top.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });