import { readFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { spawnSync } from "node:child_process";
import { runtimePatches } from "../src/chapters/prologue/runtime-patches.js";

const loader = readFileSync("src/main.js", "utf8");
for (let i = 1; i <= 4; i++) {
  if (!loader.includes(`runtime.part-${String(i).padStart(2, "0")}.js`)) {
    throw new Error(`Prologue runtime loader is missing segment ${i}/4`);
  }
}
if (!loader.includes("runtimePatches")) throw new Error("Prologue runtime patch module is not connected.");

const parts = [];
for (let i = 1; i <= 4; i++) {
  const path = `src/chapters/prologue/runtime.part-${String(i).padStart(2, "0")}.js`;
  if (!existsSync(path)) throw new Error("Missing Prologue runtime segment: " + path);
  const source = readFileSync(path, "utf8");
  const match = source.match(/export default "([A-Za-z0-9+/=]+)";/);
  if (!match) throw new Error("Invalid compressed Prologue runtime segment: " + path);
  parts.push(match[1]);
}
let gameplay = gunzipSync(Buffer.from(parts.join(""), "base64")).toString("utf8");
if (!Array.isArray(runtimePatches)) throw new Error("runtimePatches export is not an array: " + typeof runtimePatches);\nfor (let patchIndex = 0; patchIndex < runtimePatches.length; patchIndex++) {\n  const pair = runtimePatches[patchIndex];\n  if (!Array.isArray(pair) || pair.length !== 2) throw new Error("Invalid Prologue patch pair at index " + patchIndex);\n  const [before, after] = pair;
  if (!gameplay.includes(before)) throw new Error("A Prologue patch point no longer matches: " + before.slice(0, 90));
  gameplay = gameplay.replace(before, after);
}

const syntax = spawnSync(process.execPath, ["--check", "--input-type=module"], {
  input: gameplay,
  encoding: "utf8",
});
if (syntax.status !== 0) {
  process.stderr.write(syntax.stderr || syntax.stdout);
  process.exit(syntax.status || 1);
}

for (const path of ["index.html", "src/style.css", "docs/LAMPIRAN-IV-Produksi.html", "docs/PROLOGUE_COMPLETION_CHECKLIST.md", "src/core/ChapterRegistry.js", "src/core/AudioManager.js", "src/core/SaveManager.js", "src/core/DialogueQueue.js"]) {
  if (!existsSync(path)) throw new Error("Missing required project file: " + path);
}

const html = readFileSync("index.html", "utf8");
const ids = new Set([...html.matchAll(/\\bid=["']([^"']+)["']/g)].map((m) => m[1]));
const referenced = new Set([...gameplay.matchAll(/getElementById\\(['"]([^'"]+)['"]\\)/g)].map((m) => m[1]));
const missing = [...referenced].filter((id) => !ids.has(id));
if (missing.length) throw new Error("Gameplay references missing HTML IDs: " + missing.join(", "));

console.log("PASS: Prologue runtime bundle decompresses, all chapter patches apply, and gameplay parses as an ES module.");
console.log("PASS: required project files and " + referenced.size + " HTML element references are present.");
