// Namespaced local save storage shared by every chapter.
export class SaveManager {
  constructor(namespace = "lampiran_iv_save", defaults = {}) { this.namespace = namespace; this.defaults = { ...defaults }; }
  load() {
    try { return { ...this.defaults, ...JSON.parse(localStorage.getItem(this.namespace) || "{}") }; }
    catch { return { ...this.defaults }; }
  }
  write(patch = {}) {
    const next = { ...this.load(), ...patch };
    try { localStorage.setItem(this.namespace, JSON.stringify(next)); } catch (error) { console.warn("[LAMPIRAN IV] Save unavailable", error); }
    return next;
  }
  reset() { try { localStorage.removeItem(this.namespace); } catch {} return { ...this.defaults }; }
}
