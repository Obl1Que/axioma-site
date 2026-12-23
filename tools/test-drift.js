const { chromium } = require("playwright-core");
const URL = "file:///C:/Users/Obl1Que/Desktop/site/index.html";
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(URL, { waitUntil: "load" });
  await p.waitForTimeout(800);
  const s1 = await p.evaluate(() => {
    const w = document.querySelector(".bg-sym");
    const cs = getComputedStyle(w);
    return { animName: cs.animationName, dur: cs.animationDuration, delay: cs.animationDelay, transform: cs.transform, dx: w.style.getPropertyValue("--dx"), durVar: w.style.getPropertyValue("--dur"), rect: JSON.stringify(w.getBoundingClientRect()) };
  });
  console.log("t0:", JSON.stringify(s1));
  await p.waitForTimeout(1500);
  const s2 = await p.evaluate(() => { const w = document.querySelector(".bg-sym"); return { transform: getComputedStyle(w).transform, rect: JSON.stringify(w.getBoundingClientRect()) }; });
  console.log("t+1.5s:", JSON.stringify(s2));
  await p.waitForTimeout(3000);
  const s3 = await p.evaluate(() => { const w = document.querySelector(".bg-sym"); return { transform: getComputedStyle(w).transform, rect: JSON.stringify(w.getBoundingClientRect()) }; });
  console.log("t+4.5s:", JSON.stringify(s3));
  await b.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });