const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 680, height: 180 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/tools/icons-preview.html", { waitUntil: "load" });
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/tools/icons-preview.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });