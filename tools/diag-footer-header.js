const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in")));
  await p.waitForTimeout(300);
  const d = await p.evaluate(() => {
    const de = document.documentElement; const body = document.body; const f = document.querySelector(".footer"); const fr = f.getBoundingClientRect();
    const all = Array.from(body.children).map((c) => c.tagName + "." + (c.className || "") + " " + Math.round(c.getBoundingClientRect().bottom + scrollY));
    return { scrollHeight: de.scrollHeight, bodyHeight: body.scrollHeight, innerHeight: innerHeight, footerBottomAbs: Math.round(fr.bottom + scrollY), footerH: Math.round(fr.height), bodyChildren: all.slice(-8) };
  });
  console.log(JSON.stringify(d, null, 1));
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p.waitForTimeout(500);
  await p.screenshot({ path: "C:/Users/Obl1Que/Desktop/site/screenshots/35m-bottom.png" });
  const hdr = await p.evaluate(() => { const r = document.getElementById("header").getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), scrollY: Math.round(scrollY), pos: getComputedStyle(document.getElementById("header")).position }; });
  console.log("header at bottom:", JSON.stringify(hdr));
  await p.evaluate(() => window.scrollTo(0, 4000)); await p.waitForTimeout(400);
  const hdr2 = await p.evaluate(() => { const r = document.getElementById("header").getBoundingClientRect(); return { top: Math.round(r.top), scrollY: Math.round(scrollY) }; });
  console.log("header at 4000:", JSON.stringify(hdr2));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });