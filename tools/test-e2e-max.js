const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto("https://obl1que.github.io/axioma-site/", { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(800);
  const waitResp = p.waitForResponse((r) => r.url().includes("axioma-notify"), { timeout: 60000 }).catch((e) => null);
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Финальный тест 4 канала"; f.elements["contact"].value = "@final_test"; f.requestSubmit(); });
  const resp = await waitResp;
  if (resp) console.log("worker:", resp.status(), await resp.text()); else console.log("no response captured");
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });