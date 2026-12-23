const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(800);
  const res = await p.evaluate(() => {
    const out = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const t = w.currentNode.nodeValue.replace(/\s+/g, " ").trim();
      if (!t) continue;
      let el = w.currentNode.parentElement;
      let covered = false;
      const coveredSel = "[data-c],[data-c-html],.chip,.hero .logo-text,.footer .logo-text,.nav a,.c-text b,.footer-col,.hero-stats,.about-stats,.check-list,.system-grid,.price-grid,.group-actions,.csca-list,.csca-prices,.csca-glyphs,.doc-fields,.reviews-grid,.faq-list,.info-card,#format-select,select[name=grade],select[name=subject],.footer-bottom,.g-price,.footer .logo-text,.sr-only";
      if (el && (el.closest(coveredSel) || el.matches(coveredSel))) covered = true;
      if (!covered) out.push(t.slice(0, 90));
    }
    return out;
  });
  console.log("UNCOVERED", res.length);
  console.log(JSON.stringify(res, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });