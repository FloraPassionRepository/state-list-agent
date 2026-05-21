const fs = require("fs");

const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]);

scripts.forEach((script) => {
  new Function(script);
});

console.log(`inline scripts parse ok: ${scripts.length}`);
