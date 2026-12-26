const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(700);
  const d = await p.evaluate(() => { const e = document.querySelector(".speech"); const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); const range = document.createRange(); range.selectNodeContents(e); const tr = range.getBoundingClientRect(); return { rect: [Math.round(r.width), Math.round(r.height)], cw: e.clientWidth, sw: e.scrollWidth, csW: cs.width, csMinW: cs.minWidth, csDisplay: cs.display, csPos: cs.position, csWs: cs.whiteSpace, textRange: [Math.round(tr.width), Math.round(tr.height)], lh: cs.lineHeight, zoom: cs.zoom, parentZoom: getComputedStyle(e.closest(".hero-art-wrap")).zoom }; });
  console.log(JSON.stringify(d));
  await p.addStyleTag({ content: "@media (max-width:560px){ .hero-art .speech { width: 120px; } }" });
  console.log("after width120:", JSON.stringify(await p.evaluate(() => { const e = document.querySelector(".speech"); return [Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height), e.scrollHeight]; })));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });