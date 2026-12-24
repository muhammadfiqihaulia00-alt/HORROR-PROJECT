// Single registration point for all chapter modules and shared systems.
import { chapterRegistry } from "./core/ChapterRegistry.js";
import { audioManager } from "./core/AudioManager.js";
import { SaveManager } from "./core/SaveManager.js";
import { DialogueQueue } from "./core/DialogueQueue.js";
import { prologueChapter } from "./chapters/prologue/chapter.js";

chapterRegistry.register(prologueChapter);
const save = new SaveManager("lampiran4_save_v3", {});

window.LAMPIRAN_IV = Object.freeze({
  chapters: chapterRegistry,
  audio: audioManager,
  save,
  DialogueQueue,
  initialChapterId: "prologue"
});
