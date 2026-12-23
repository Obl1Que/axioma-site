const { chromium } = require("playwright-core");
const path = require("path");
const fs = require("fs");

const SITE = "C:/Users/Obl1Que/Desktop/site";
const URL = "file:///" + SITE + "/index.html";
const OUT = path.join(SITE, "screenshots");
const PREFIX = process.argv[2] || "";

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: "msedge" });
  const problems = [];
  const snap = (page, name, opts) => page.screenshot(Object.assign({ path: path.join(OUT, PREFIX + name) }, opts || {}))
    .then(() => console.log("saved: " + PREFIX + name));
  const revealAll = (page) => page.evaluate(() => {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
    window.scrollTo(0, 0);
  });

  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  desktop.on("pageerror", (e) => problems.push("pageerror: " + e.message));
  desktop.on("console", (m) => { if (m.type() === "error") problems.push("console: " + m.text()); });
  await desktop.goto(URL, { waitUntil: "load" });
  await desktop.waitForTimeout(1400);
  await revealAll(desktop);
  await desktop.waitForTimeout(900);
  await snap(desktop, "desktop-hero.png");
  await snap(desktop, "desktop-full.png", { fullPage: true });

  await desktop.evaluate(() => {
    const f = document.getElementById("booking-form");
    f.elements["name"].value = "Анна";
    f.elements["contact"].value = "@anna_test";
    f.elements["format"].value = "group";
    f.requestSubmit();
  });
  await desktop.waitForTimeout(900);
  await desktop.evaluate(() => document.getElementById("form-success").scrollIntoView({ block: "center" }));
  await desktop.waitForTimeout(500);
  await snap(desktop, "form-success.png");

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  mobile.on("pageerror", (e) => problems.push("mobile pageerror: " + e.message));
  await mobile.goto(URL, { waitUntil: "load" });
  await mobile.waitForTimeout(1200);
  await revealAll(mobile);
  await mobile.waitForTimeout(800);
  await snap(mobile, "mobile-top.png");
  await snap(mobile, "mobile-full.png", { fullPage: true });
  await mobile.click("#burger");
  await mobile.waitForTimeout(600);
  await snap(mobile, "mobile-menu.png");

  const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  await og.goto(URL, { waitUntil: "load" });
  await og.waitForTimeout(1200);
  await revealAll(og);
  await og.waitForTimeout(700);
  await og.screenshot({ path: path.join(OUT, "og-preview.png") });
  console.log("saved: og-preview.png");

  console.log("PROBLEMS:" + (problems.length ? String.fromCharCode(10) + problems.join(String.fromCharCode(10)) : " none"));
  await browser.close();
})().catch((e) => { console.error("FATAL", e); process.exit(1); });