const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  let captured = null;
  await p.route("**://api.telegram.org/**", (route) => {
    captured = route.request().postData();
    route.fulfill({ contentType: "application/json", body: JSON.stringify({ ok: true, result: {} }) });
  });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(500);
  await p.evaluate(() => { const f = document.getElementById("booking-form"); f.elements["name"].value = "Анна"; f.elements["contact"].value = "@anna"; f.requestSubmit(); });
  await p.waitForTimeout(500);
  const text = decodeURIComponent((captured.match(/text=([^&]+)/) || [])[1] || "");
  console.log("TG MESSAGE:");
  console.log(text);
  console.log("has greeting:", text.includes("Здравствуйте"));
  const href = await p.evaluate(() => decodeURIComponent(document.getElementById("send-tg").href));
  console.log("share link has greeting:", href.includes("Здравствуйте"));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });