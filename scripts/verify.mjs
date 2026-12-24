import { readFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { spawnSync } from "node:child_process";

const loader = readFileSync("src/main.js", "utf8");
for (let i = 1; i <= 4; i++) {
  if (!loader.includes(`runtime.part-${String(i).padStart(2, "0")}.js`)) {
    throw new Error(`Prologue runtime loader is missing segment ${i}/4`);
  }
}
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

const hotfixes = [
  ["stairDoor.visible = false; playClick(210, 0.16, 0.12);", "stairDoor.visible = false; const doorIndex = interactables.indexOf(stairDoor); if (doorIndex >= 0) interactables.splice(doorIndex, 1); playClick(210, 0.16, 0.12);"],
  ["state.foundKey4 = true; writeSave({ foundKey4: true }); playStaticBurst(0.5);", "state.foundKey4 = true; writeSave({ foundKey4: true }); voidKey.visible = true; playStaticBurst(0.5);"],
  ["buDini.position.set(22.65, 7.2, -16.2); buDini.rotation.y = -0.22; scene.add(buDini);", "buDini.position.set(22.65, 7.2, -16.2); buDini.rotation.y = -0.22; buDini.visible = false; scene.add(buDini);"],
  ["const teaTray = addBox(22.9, 8.05, -16.0, 0.55, 0.035, 0.34, matMetal, { collide: false });", "const teaTray = addBox(22.9, 8.05, -16.0, 0.55, 0.035, 0.34, matMetal, { collide: false }); teaTray.visible = false;"],
  ["teaCup.position.set(22.88, 8.14, -16.0); scene.add(teaCup);", "teaCup.position.set(22.88, 8.14, -16.0); teaCup.visible = false; scene.add(teaCup);"],
  ["voidKey.position.set(12.95, 4.4, -12.55); voidKey.rotation.x = Math.PI / 2; scene.add(voidKey);", "voidKey.position.set(12.95, 4.4, -12.55); voidKey.rotation.x = Math.PI / 2; voidKey.visible = false; scene.add(voidKey);"],
  ["if (x > 16.5 && curY > 5.5) return 7.2;", "if (x > 16.5 && state.inspectedTape && state.foundBastB && state.foundKey4 && state.foundReceipt) return 7.2;"],
  ["if (seq.code === 'C') { buDini.rotation.y =", "if (seq.code === 'C') { buDini.visible = true; teaTray.visible = true; teaCup.visible = true; buDini.rotation.y ="]
];
for (const [before, after] of hotfixes) {
  if (!gameplay.includes(before)) throw new Error("A required Prologue runtime hotfix no longer matches the source.");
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

for (const path of ["index.html", "src/style.css", "docs/LAMPIRAN-IV-Produksi.html", "docs/PROLOGUE_COMPLETION_CHECKLIST.md", "src/core/ChapterRegistry.js", "src/core/AudioManager.js"]) {
  if (!existsSync(path)) throw new Error("Missing required project file: " + path);
}

const html = readFileSync("index.html", "utf8");
const ids = new Set([...html.matchAll(/\\bid=["']([^"']+)["']/g)].map((m) => m[1]));
const referenced = new Set([...gameplay.matchAll(/getElementById\\(['"]([^'"]+)['"]\\)/g)].map((m) => m[1]));
const missing = [...referenced].filter((id) => !ids.has(id));
if (missing.length) throw new Error("Gameplay references missing HTML IDs: " + missing.join(", "));

console.log("PASS: Prologue bundle segments decompress and parse as an ES module.");
console.log("PASS: required project files and " + referenced.size + " HTML element references are present.");
