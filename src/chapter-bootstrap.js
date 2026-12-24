// Central entry point for chapter registration. Future chapters are added here only.
import { chapterRegistry } from "./core/ChapterRegistry.js";
import { audioManager } from "./core/AudioManager.js";
import { prologueChapter } from "./chapters/prologue/chapter.js";

chapterRegistry.register(prologueChapter);

// Stable integration surface for the game shell and future chapter selector.
window.LAMPIRAN_IV = Object.freeze({
  chapters: chapterRegistry,
  audio: audioManager,
  initialChapterId: "prologue"
});
