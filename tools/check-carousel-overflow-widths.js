const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  for (const w of [1440, 768, 360]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
    await p.waitForTimeout(700);
    const before = await p.evaluate(() => Array.from(document.querySelectorAll("#price-track, #subject-track, #review-track")).map((e) => e.scrollHeight - e.clientHeight));
    await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
    await p.waitForTimeout(800);
    const after = await p.evaluate(() => Array.from(document.querySelectorAll("#price-track, #subject-track, #review-track")).map((e) => e.scrollHeight - e.clientHeight));
    console.log(w, "overflow before:", JSON.stringify(before), "after:", JSON.stringify(after));
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });