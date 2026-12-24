// Prologue runtime loader. The chapter bundle is isolated so later chapters can have their own runtime.
const partPaths = [1, 2, 3, 4].map((n) => new URL(`./chapters/prologue/runtime.part-${String(n).padStart(2, "0")}.txt`, import.meta.url));
const HOTFIXES = [
  ["stairDoor.visible = false; playClick(210, 0.16, 0.12);", "stairDoor.visible = false; const doorIndex = interactables.indexOf(stairDoor); if (doorIndex >= 0) interactables.splice(doorIndex, 1); playClick(210, 0.16, 0.12);"],
  ["state.foundKey4 = true; writeSave({ foundKey4: true }); playStaticBurst(0.5);", "state.foundKey4 = true; writeSave({ foundKey4: true }); voidKey.visible = true; playStaticBurst(0.5);"],
  ["buDini.position.set(22.65, 7.2, -16.2); buDini.rotation.y = -0.22; scene.add(buDini);", "buDini.position.set(22.65, 7.2, -16.2); buDini.rotation.y = -0.22; buDini.visible = false; scene.add(buDini);"],
  ["const teaTray = addBox(22.9, 8.05, -16.0, 0.55, 0.035, 0.34, matMetal, { collide: false });", "const teaTray = addBox(22.9, 8.05, -16.0, 0.55, 0.035, 0.34, matMetal, { collide: false }); teaTray.visible = false;"],
  ["teaCup.position.set(22.88, 8.14, -16.0); scene.add(teaCup);", "teaCup.position.set(22.88, 8.14, -16.0); teaCup.visible = false; scene.add(teaCup);"],
  ["voidKey.position.set(12.95, 4.4, -12.55); voidKey.rotation.x = Math.PI / 2; scene.add(voidKey);", "voidKey.position.set(12.95, 4.4, -12.55); voidKey.rotation.x = Math.PI / 2; voidKey.visible = false; scene.add(voidKey);"],
  ["if (x > 16.5 && curY > 5.5) return 7.2;", "if (x > 16.5 && state.inspectedTape && state.foundBastB && state.foundKey4 && state.foundReceipt) return 7.2;"],
  ["if (seq.code === 'C') { buDini.rotation.y =", "if (seq.code === 'C') { buDini.visible = true; teaTray.visible = true; teaCup.visible = true; buDini.rotation.y ="]
];

async function bootPrologue() {
  if (!("DecompressionStream" in window)) throw new Error("Browser WebView belum mendukung pemuatan aset terkompresi.");
  const responses = await Promise.all(partPaths.map((url) => fetch(url)));
  const failed = responses.find((response) => !response.ok);
  if (failed) throw new Error(`Berkas runtime Prologue gagal dimuat (HTTP ${failed.status}).`);
  const packed = (await Promise.all(responses.map((response) => response.text()))).join("").trim();
  const binary = atob(packed);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  let source = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  for (const [before, after] of HOTFIXES) {
    if (!source.includes(before)) throw new Error("Prologue runtime patch mismatch. Build dihentikan agar tidak menjalankan versi yang tidak lengkap.");
    source = source.replace(before, after);
  }
  const runtimeUrl = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
  await import(runtimeUrl);
}

bootPrologue().catch((error) => {
  console.error("[LAMPIRAN IV] Prologue boot failed:", error);
  const panel = document.getElementById("fatal-error");
  const message = document.getElementById("fatal-error-msg");
  if (message) message.textContent = error?.message || "Berkas Prologue tidak dapat dimuat.";
  panel?.classList.remove("hidden");
});
