const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Анна"; f.elements["contact"].value = "@anna"; f.requestSubmit(); });
  const t0 = Date.now();
  const samples = [];
  for (let i = 0; i < 32; i++) {
    await p.waitForTimeout(200);
    const s = await p.evaluate(() => { const c = document.getElementById("confetti-canvas"); const ctx = c.getContext("2d"); const d = ctx.getImageData(0, 0, c.width, c.height).data; let cnt = 0, sum = 0; for (let i = 3; i < d.length; i += 4) { if (d[i]) { cnt++; sum += d[i]; } } return { cnt, avg: cnt ? Math.round(sum / cnt) : 0 }; });
    samples.push({ ms: Date.now() - t0, cnt: s.cnt, avg: s.avg });
  }
  console.log(JSON.stringify(samples));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });