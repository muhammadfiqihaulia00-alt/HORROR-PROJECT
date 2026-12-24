// Prologue runtime loader. The chapter bundle is isolated so later chapters can have their own runtime.
import part01 from "./chapters/prologue/runtime.part-01.js";
import part02 from "./chapters/prologue/runtime.part-02.js";
import part03 from "./chapters/prologue/runtime.part-03.js";
import part04 from "./chapters/prologue/runtime.part-04.js";
import { runtimePatches } from "./chapters/prologue/runtime-patches.js";
const packedParts = [part01, part02, part03, part04];


async function bootPrologue() {
  if (!("DecompressionStream" in window)) throw new Error("Browser WebView belum mendukung pemuatan aset terkompresi.");
  const packed = packedParts.join("").trim();
  const binary = atob(packed);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  let source = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  for (const [before, after] of runtimePatches) {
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
