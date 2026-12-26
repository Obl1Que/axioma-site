const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on("request", (r) => { if (r.url().includes("axioma-notify") || r.url().includes("api.telegram")) console.log("REQ:", r.method(), r.url().slice(0, 80)); });
  p.on("response", (r) => { if (r.url().includes("axioma-notify")) console.log("RESP:", r.status(), r.url().slice(0, 80)); });
  p.on("requestfailed", (r) => { if (r.url().includes("axioma-notify")) console.log("FAILED:", r.failure() && r.failure().errorText); });
  p.on("console", (m) => console.log("CONSOLE:", m.type(), m.text().slice(0, 200)));
  await p.goto("https://obl1que.github.io/axioma-site/", { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Проверка E2E"; f.elements["contact"].value = "@e2e_test"; f.requestSubmit(); });
  await p.waitForTimeout(10000);
  console.log("success visible:", await p.evaluate(() => !document.getElementById("form-success").hidden));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });