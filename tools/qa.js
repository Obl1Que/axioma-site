const { chromium } = require("playwright-core");

const SITE = "C:/Users/Obl1Que/Desktop/site";
const URL = "file:///" + SITE + "/index.html";

(async () => {
  const browser = await chromium.launch({ channel: "msedge" });
  const report = [];
  for (const w of [1440, 1024, 768, 390, 360]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    const errs = [];
    page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
    page.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()); });
    await page.goto(URL, { waitUntil: "load" });
    await page.waitForTimeout(900);
    const r = await page.evaluate(() => {
      const box = (sel) => { const el = document.querySelector(sel); if (!el) return null; const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
      return {
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        hOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        fontLoaded: document.fonts.check("16px Nunito"),
        h1Font: getComputedStyle(document.querySelector("h1")).fontFamily.slice(0, 40),
        photo: box(".hero-art .hero-cutout"),
        photoLoaded: (() => { const el = document.querySelector(".hero-cutout"); return el ? el.naturalWidth : 0; })(),
        aboutCutout: (() => { const el = document.querySelector(".about-cutout"); return el ? { w: el.naturalWidth, h: el.naturalHeight } : null; })(),
        cscaGlyphs: document.querySelectorAll(".csca-glyphs span").length,
        systemCards: document.querySelectorAll(".system-card").length,
        uniLogos: document.querySelectorAll(".uni-logo").length,
        uniGroups: Array.from(document.querySelectorAll(".uni-group")).map((g) => Math.round(g.getBoundingClientRect().width)),
        uniTrackAnim: getComputedStyle(document.querySelector(".uni-track")).animationName,
        bgSymbols: document.querySelectorAll(".bg-sym").length,
        art: box(".hero-art"),
        speech: box(".speech"),
        chips: Array.from(document.querySelectorAll(".chip")).map((c) => { const b = c.getBoundingClientRect(); return { t: c.textContent, x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; }),
        navPos: getComputedStyle(document.querySelector(".nav")).position,
        burgerDisplay: getComputedStyle(document.getElementById("burger")).display,
        priceHeights: Array.from(document.querySelectorAll(".price-card")).map((c) => Math.round(c.getBoundingClientRect().height)),
        plate: box(".photo-plate"),
        revealsHiddenAboveFold: Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => { const b = el.getBoundingClientRect(); return b.top < window.innerHeight && getComputedStyle(el).opacity === "0"; }).length,
        revealBelowFoldHidden: Array.from(document.querySelectorAll(".reveal")).filter((el) => { const b = el.getBoundingClientRect(); return b.top > window.innerHeight && getComputedStyle(el).opacity === "0"; }).length,
        smallTargets: Array.from(document.querySelectorAll("a, button, summary")).filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && (b.width < 40 || b.height < 40); }).map((el) => (el.textContent || el.tagName).trim().slice(0, 20)).slice(0, 10),
        marqueeAnim: getComputedStyle(document.querySelector(".marquee-track")).animationName,
        marqueeGroups: (() => { const gs = Array.from(document.querySelectorAll(".marquee-group")); return { count: gs.length, widths: gs.map((g) => Math.round(g.getBoundingClientRect().width)) }; })(),
        chipAnim: getComputedStyle(document.querySelector(".chip")).animationName
      };
    });
    report.push({ width: w, errors: errs, r });
    await page.close();
  }
  console.log("REPORT=" + JSON.stringify(report));

  const func = {};
  try {
    const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await m.goto(URL, { waitUntil: "load" });
    await m.waitForTimeout(700);
    await m.click("#burger");
    await m.waitForTimeout(450);
    func.menuOpens = await m.evaluate(() => document.getElementById("nav").classList.contains("open"));
    func.menuCoversScreen = await m.evaluate(() => { const r = document.getElementById("nav").getBoundingClientRect(); return r.width >= window.innerWidth * 0.9 && r.height >= window.innerHeight * 0.9; });
    await m.click("#burger");
    await m.waitForTimeout(450);
    func.menuCloses = await m.evaluate(() => !document.getElementById("nav").classList.contains("open"));
    await m.evaluate(() => document.querySelector("[data-format=group]").click());
    func.formatPreset = await m.evaluate(() => document.getElementById("format-select").value === "group");
    await m.evaluate(() => document.getElementById("booking-form").requestSubmit());
    func.emptySubmitErrors = await m.evaluate(() => document.querySelectorAll(".field.error").length === 2);
    await m.evaluate(() => {
      const f = document.getElementById("booking-form");
      f.elements["name"].value = "Анна";
      f.elements["contact"].value = "@anna";
      f.requestSubmit();
    });
    await m.waitForTimeout(500);
    func.successShown = await m.evaluate(() => !document.getElementById("form-success").hidden);
    func.leadSaved = await m.evaluate(() => JSON.parse(localStorage.getItem("axioma-leads") || "[]").length > 0);
    func.contactsFilled = await m.evaluate(() => Array.from(document.querySelectorAll("[data-contact]")).every((a) => a.href.length > 10));
    func.sendTg = await m.evaluate(() => document.getElementById("send-tg").href.indexOf("t.me") > 0);
    await m.close();
  } catch (err) {
    func.funcError = err.message.slice(0, 300);
  }
  console.log("FUNC=" + JSON.stringify(func));
  await browser.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });
