const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 200, height: 170 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/tools/icons-preview-max.html", { waitUntil: "load" });
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/tools/icons-preview-max.png" });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });