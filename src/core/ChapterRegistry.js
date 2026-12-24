// Shared chapter registry. Add future chapters by importing and registering their module.
export class ChapterRegistry {
  #chapters = new Map();

  register(chapter) {
    if (!chapter?.id || !chapter?.title) throw new Error("Chapter requires id and title");
    if (this.#chapters.has(chapter.id)) throw new Error(`Duplicate chapter id: ${chapter.id}`);
    this.#chapters.set(chapter.id, Object.freeze({ ...chapter }));
    return this.#chapters.get(chapter.id);
  }

  get(id) { return this.#chapters.get(id) ?? null; }
  list() { return [...this.#chapters.values()].sort((a,b) => a.order - b.order); }
  has(id) { return this.#chapters.has(id); }
}

export const chapterRegistry = new ChapterRegistry();
