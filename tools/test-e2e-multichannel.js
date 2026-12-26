const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("https://obl1que.github.io/axioma-site/", { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Проверка E2E"; f.elements["contact"].value = "@e2e_test"; f.elements["grade"].value = "9 класс"; f.elements["message"].value = "Тест доставки: Telegram + почта + ВК"; f.requestSubmit(); });
  try { const resp = await p.waitForResponse((r) => r.url().includes("axioma-notify"), { timeout: 30000 }); console.log("worker:", resp.status(), await resp.text()); } catch (e) { console.log("no response:", String(e).slice(0, 200)); }
  console.log("success visible:", await p.evaluate(() => !document.getElementById("form-success").hidden));
  console.log("errs:", JSON.stringify(errs));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });