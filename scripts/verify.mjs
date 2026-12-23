import { readFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { spawnSync } from "node:child_process";

const loader = readFileSync("src/main.js", "utf8");
const match = loader.match(/const packed = "([A-Za-z0-9+/=]+)";/);
if (!match) throw new Error("Compressed gameplay payload is missing from src/main.js");

const gameplay = gunzipSync(Buffer.from(match[1], "base64")).toString("utf8");
const syntax = spawnSync(process.execPath, ["--check", "--input-type=module"], {
  input: gameplay,
  encoding: "utf8",
});
if (syntax.status !== 0) {
  process.stderr.write(syntax.stderr || syntax.stdout);
  process.exit(syntax.status || 1);
}

for (const path of ["index.html", "src/style.css", "docs/LAMPIRAN-IV-Produksi.html"]) {
  if (!existsSync(path)) throw new Error("Missing required project file: " + path);
}

const html = readFileSync("index.html", "utf8");
const ids = new Set([...html.matchAll(/\\bid=["']([^"']+)["']/g)].map((m) => m[1]));
const referenced = new Set([...gameplay.matchAll(/getElementById\\(['"]([^'"]+)['"]\\)/g)].map((m) => m[1]));
const missing = [...referenced].filter((id) => !ids.has(id));
if (missing.length) throw new Error("Gameplay references missing HTML IDs: " + missing.join(", "));

console.log("PASS: gameplay decompresses and parses as an ES module.");
console.log("PASS: required project files and " + referenced.size + " HTML element references are present.");
