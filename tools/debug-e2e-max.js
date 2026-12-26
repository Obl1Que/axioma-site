const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const t0 = Date.now();
  p.on("request", (r) => { if (r.url().includes("axioma-notify")) console.log("REQ", Date.now()-t0, r.method(), r.url().slice(0,60)); });
  p.on("response", async (r) => { if (r.url().includes("axioma-notify")) console.log("RESP", Date.now()-t0, r.status(), (await r.text()).slice(0,200)); });
  p.on("requestfailed", (r) => { if (r.url().includes("axioma-notify")) console.log("FAILED", Date.now()-t0, r.failure() && r.failure().errorText); });
  p.on("console", (m) => { if (m.type() === "warning" || m.type() === "error") console.log("CONSOLE", m.text().slice(0,200)); });
  await p.goto("https://obl1que.github.io/axioma-site/", { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Финальный тест 4 канала"; f.elements["contact"].value = "@final_test"; f.requestSubmit(); });
  await p.waitForTimeout(25000);
  console.log("done waiting", Date.now()-t0);
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });