const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  let captured = [];
  await p.route("**://api.telegram.org/**", (route) => {
    captured.push({ method: route.request().method(), url: route.request().url(), body: route.request().postData() });
    route.fulfill({ contentType: "application/json", body: JSON.stringify({ ok: true, result: {} }) });
  });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(500);
  // enabled=true с тестовым токеном/чатом
  await p.evaluate(() => { window.CONTENT.telegramNotify = { enabled: true, botToken: "123456:TEST", chatId: "111" }; });
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Анна"; f.elements["contact"].value = "@anna"; f.elements["grade"].value = "9 класс"; f.requestSubmit(); });
  await p.waitForTimeout(400);
  console.log("ENABLED captured:", JSON.stringify(captured));
  // disabled: сброс и повторная отправка
  captured = [];
  await p.evaluate(() => { window.CONTENT.telegramNotify = { enabled: false, botToken: "123456:TEST", chatId: "111" }; document.getElementById("form-reset").click(); });
  await p.waitForTimeout(200);
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Боб"; f.elements["contact"].value = "@bob"; f.requestSubmit(); });
  await p.waitForTimeout(400);
  console.log("DISABLED captured:", JSON.stringify(captured));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });