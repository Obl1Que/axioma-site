const { chromium } = require("playwright-core");
const fs = require("fs");
(async () => {
  const b = await chromium.launch({ channel: "msedge" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  await p.goto("file:///C:/Users/Obl1Que/Desktop/site/index.html", { waitUntil: "load" });
  await p.waitForTimeout(2500);
  const text = await p.evaluate(() => document.body.innerText.replace(/\s+/g, " ").trim());
  const orig = JSON.parse(fs.readFileSync("C:/Users/Obl1Que/Desktop/site/tools/content-baseline-orig.json", "utf8")).text;
  console.log("errs:", JSON.stringify(errs));
  console.log("same:", text === orig, "len:", orig.length, "->", text.length);
  const a = orig.split(/(?<=[.!?»])\s+/); const c = text.split(/(?<=[.!?»])\s+/);
  // char-level diff for accuracy
  let i = 0; while (i < orig.length && i < text.length && orig[i] === text[i]) i++;
  let j = 0; while (j < orig.length - i && j < text.length - i && orig[orig.length-1-j] === text[text.length-1-j]) j++;
  console.log("common prefix", i, "common suffix", j);
  console.log("ORIG mid:", JSON.stringify(orig.slice(i, orig.length-j)));
  console.log("NEW  mid:", JSON.stringify(text.slice(i, text.length-j)));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });