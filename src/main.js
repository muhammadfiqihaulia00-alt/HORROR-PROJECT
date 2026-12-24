// Chapter runtime loader. Chapter content stays bundled inside its own module folder.
const partPaths = [1, 2, 3, 4].map((n) => new URL(`./chapters/prologue/runtime.part-${String(n).padStart(2, "0")}.txt`, import.meta.url));

async function bootPrologue() {
  if (!("DecompressionStream" in window)) throw new Error("Browser WebView belum mendukung pemuatan aset terkompresi.");
  const responses = await Promise.all(partPaths.map((url) => fetch(url)));
  const failed = responses.find((response) => !response.ok);
  if (failed) throw new Error(`Berkas runtime Prologue gagal dimuat (HTTP ${failed.status}).`);
  const packed = (await Promise.all(responses.map((response) => response.text()))).join("").trim();
  const binary = atob(packed);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const source = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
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
