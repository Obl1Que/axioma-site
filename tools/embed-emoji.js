const fs = require("fs");
const path = require("path");

const SITE = "C:/Users/Obl1Que/Desktop/site";
const cssPath = path.join(SITE, "css/style.css");
const woff = fs.readFileSync(path.join(SITE, "fonts/emoji-subset.woff2"));
const b64 = woff.toString("base64");
let css = fs.readFileSync(cssPath, "utf8");

const face = [
  "@font-face {",
  "  font-family: \"Twemoji\";",
  "  font-style: normal;",
  "  font-weight: 400;",
  "  font-display: swap;",
  "  src: url(\"data:font/woff2;base64," + b64 + "\") format(\"woff2\");",
  "}"
].join("\n");

css = css.replace("/* ---------- Переменные ---------- */", face + "\n/* ---------- Переменные ---------- */");
css = css.replace("font-family: \"Nunito\", \"Segoe UI\", system-ui, sans-serif;", "font-family: \"Nunito\", \"Apple Color Emoji\", \"Twemoji\", \"Segoe UI Emoji\", \"Noto Color Emoji\", \"Segoe UI\", system-ui, sans-serif;");
css = css.replace("padding: 6px 0; transition: color 0.2s ease; }", "padding: 9px 0; transition: color 0.2s ease; }");
css = css.replace(".header-actions .btn { padding: 9px 14px; font-size: 14px; }", ".header-actions .btn { padding: 10px 16px; font-size: 14px; }");
fs.writeFileSync(cssPath, css);
console.log("embed done, css size:", fs.statSync(cssPath).size);
console.log("has twemoji face:", css.indexOf("Twemoji") > 0);
console.log("has apple stack:", css.indexOf("Apple Color Emoji") > 0);