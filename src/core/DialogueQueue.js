// Reusable, chapter-agnostic subtitle/audio sequence queue.
export class DialogueQueue {
  constructor({ onLine = () => {}, onComplete = () => {} } = {}) {
    this.onLine = onLine; this.onComplete = onComplete; this.items = []; this.current = null; this.remaining = 0;
  }
  enqueue(lines, { replace = true } = {}) {
    if (replace) this.clear(false);
    this.items.push(...(Array.isArray(lines) ? lines : []));
    if (!this.current) this.advance();
  }
  advance() {
    this.current = this.items.shift() || null;
    if (!this.current) { this.remaining = 0; this.onComplete(); return; }
    this.remaining = Math.max(0.1, Number(this.current.duration) || 4.4);
    this.onLine(this.current);
  }
  update(deltaSeconds) {
    if (!this.current) return;
    this.remaining -= Math.max(0, Number(deltaSeconds) || 0);
    if (this.remaining <= 0) this.advance();
  }
  clear(notify = true) { this.items.length = 0; this.current = null; this.remaining = 0; if (notify) this.onComplete(); }
  get active() { return !!this.current || this.items.length > 0; }
}
