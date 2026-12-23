const { chromium } = require("playwright-core");
const fs = require("fs");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(3000);
  const d = await p.evaluate(() => ({
    text: document.body.innerText.replace(/\s+/g, " ").trim(),
    heroStats: Array.from(document.querySelectorAll(".hero-stats .stat")).map((e) => e.textContent),
    reviewCards: Array.from(document.querySelectorAll(".review-card")).map((e) => e.textContent.replace(/\s+/g," ").trim()),
    ld: JSON.parse(document.querySelector("script[type=\"application/ld+json\"]").textContent),
  }));
  const orig = JSON.parse(fs.readFileSync("C:/Users/Obl1Que/Desktop/site/tools/content-baseline-orig.json", "utf8"));
  console.log("heroStats:", JSON.stringify(d.heroStats), "orig:", JSON.stringify(orig.heroStats));
  for (let i=0;i<Math.max(d.reviewCards.length, orig.reviewCards.length);i++) if (d.reviewCards[i] !== orig.reviewCards[i]) { console.log("REV DIFF", i); console.log("orig:", JSON.stringify(orig.reviewCards[i])); console.log("new :", JSON.stringify(d.reviewCards[i])); }
  const ot = orig.text, nt = d.text;
  let k = 0; while (k < Math.min(ot.length, nt.length) && ot[k] === nt[k]) k++;
  console.log("first text diff at", k, "orig:", JSON.stringify(ot.slice(k-60, k+80)), "new:", JSON.stringify(nt.slice(k-60, k+80)));
  console.log("text equal:", ot === nt);
  const o = JSON.parse(orig.ld);
  console.log("ld semantic equal:", JSON.stringify(o) === JSON.stringify(d.ld), JSON.stringify(o.knowsAbout), JSON.stringify(d.ld.knowsAbout));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });