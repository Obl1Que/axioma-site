const fs = require("fs");
const p = "C:/Users/Obl1Que/Desktop/site/content.js";
let s = fs.readFileSync(p, "utf8");
const eol = s.includes("\r\n") ? "\r\n" : "\n";
console.log("eol:", JSON.stringify(eol));

// 1) 1200 -> 1300
const before1200 = (s.match(/1200/g) || []).length;
s = s.split("1200").join("1300");
console.log("replaced 1200->1300:", before1200);

// 2) перенос блока «Пробное занятие» на первое место
const startMark = "      {" + eol + "        tag: \"Старт\",";
const i0 = s.indexOf(startMark);
console.log("trial start idx:", i0);
const endMark = "        button: { label: \"Записаться на пробное\", href: \"#contact\", format: \"trial\" }" + eol + "      }," + eol;
const i1 = s.indexOf(endMark, i0);
console.log("trial end idx:", i1);
if (i0 < 0 || i1 < 0) { console.error("trial block not found"); process.exit(1); }
const trial = s.slice(i0, i1 + endMark.length);
s = s.slice(0, i0) + s.slice(i1 + endMark.length);

const anchor = "    cards: [" + eol + "      {" + eol + "        tag: \"Хит выбора\",";
const ia = s.indexOf(anchor);
console.log("anchor idx:", ia);
if (ia < 0) { console.error("anchor not found"); process.exit(1); }
s = s.slice(0, ia + ("    cards: [" + eol).length) + trial + s.slice(ia + ("    cards: [" + eol).length);

fs.writeFileSync(p, s, "utf8");
console.log("written; 1300 count:", (s.match(/1300/g) || []).length);
const order = [...s.matchAll(/title: "([^"]+)",\s*\n\s*price:/g)].map((m) => m[1]);
console.log("price card order:", JSON.stringify(order));