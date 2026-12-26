const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await p.goto("https://obl1que.github.io/axioma-site/", { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(1000);
  const d = await p.evaluate(() => { const t = Array.from(document.querySelectorAll("#price-track, #subject-track, #review-track")).map((e) => ({ ch: e.clientHeight, sh: e.scrollHeight, oy: getComputedStyle(e).overflowY })); return { t, footPB: getComputedStyle(document.querySelector(".footer")).paddingBottom, chipFont: getComputedStyle(document.querySelector(".chip-pi")).fontSize, sw: document.documentElement.scrollWidth }; });
  console.log(JSON.stringify(d));
  console.log("errs", JSON.stringify(errs));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });