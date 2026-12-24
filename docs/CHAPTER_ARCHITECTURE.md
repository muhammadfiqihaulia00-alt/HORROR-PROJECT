# LAMPIRAN IV — Chapter Architecture

The game shell is shared; story content is chapter-scoped. The current playable slice is Chapter 0 (Prologue).

## Current structure

- `src/core/ChapterRegistry.js`: shared registry for chapter metadata.
- `src/core/AudioManager.js`: shared voice playback and master-volume control.
- `src/core/SaveManager.js`: namespaced save/load/reset shared across chapters.
- `src/core/DialogueQueue.js`: timed dialogue/subtitle queue shared across chapters.
- `src/chapter-bootstrap.js`: single registration point for chapter modules and shared services.
- `src/chapters/prologue/chapter.js`: Prologue metadata and its dialogue-to-subtitle map.
- `src/dialogue-audio.js`: adapter between the existing subtitle HUD and the shared audio manager.
- `public/audio/vo/`: voice files and Prologue voice manifest.

## Adding a future chapter

1. Create `src/chapters/chapter-01/chapter.js` with a unique `id`, `order`, `title`, status, and chapter-local asset references.
2. Keep its dialogue, cutscene, scene and event data inside that chapter folder (and its audio/images under a matching public asset folder).
3. Import the new chapter in `src/chapter-bootstrap.js` and call `chapterRegistry.register(chapter01)`.
4. Add the chapter to the chapter-selection/transition flow when its content is ready. Do not rewrite the Prologue module or shared core for chapter-specific content.
5. Reuse `audioManager` for voice playback and master volume; do not create a separate global audio controller per chapter.

## Compatibility rules

- Keep chapter IDs stable once save data references them.
- Do not put chapter-specific filenames or dialogue matching rules in shared core modules.
- Shared core must not import a specific chapter; only the bootstrap imports chapter modules.
- Chapter 0 remains independently testable while later chapters are added.
- A chapter can be marked `locked` or `coming-soon` in its metadata without changing the game shell.

## Current scope

This is an extensibility foundation, not a claim that Chapter 1 or the full chapter selector has been implemented. The existing game scene and progression remain the current Prologue slice until later chapter source material is integrated.
