const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  const opts = await p.evaluate(() => Array.from(document.querySelectorAll("#format-select option")).map((o) => o.value + " | " + o.textContent));
  console.log("FORMAT OPTIONS:", JSON.stringify(opts));
  await p.evaluate(() => document.querySelector("[data-format=trial]").click());
  const v1 = await p.evaluate(() => document.getElementById("format-select").value);
  await p.evaluate(() => document.querySelector("[data-format=pack]").click());
  const v2 = await p.evaluate(() => document.getElementById("format-select").value);
  console.log("preset trial ->", v1, "| pack ->", v2);
  const chk = await p.evaluate(() => ({ checklist: Array.from(document.querySelectorAll(".check-list li")).map((l) => l.textContent), sub: document.querySelector(".subjects .section-sub").textContent.slice(0, 120) }));
  console.log(JSON.stringify(chk));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });