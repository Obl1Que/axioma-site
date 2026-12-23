const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Анна"; f.elements["contact"].value = "@anna"; f.requestSubmit(); });
  const t0 = Date.now();
  for (const [ms, name] of [[1200, "1-full"], [3000, "2-fading"], [3900, "3-ghost"]]) {
    await p.waitForTimeout(Math.max(0, ms - (Date.now() - t0)));
    await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/25-confetti-" + name + ".png" });
    console.log("shot", name, "at", Date.now() - t0, "ms");
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });