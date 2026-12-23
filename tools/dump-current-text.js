const { chromium } = require("playwright-core");
const fs = require("fs");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(1200);
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await p.waitForTimeout(1600);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(400);
  const text = await p.evaluate(() => document.body.innerText.replace(/\s+/g, " ").trim());
  fs.writeFileSync("C:/Users/Obl1Que/Desktop/site/tools/current-text.txt", text);
  console.log("written", text.length);
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });