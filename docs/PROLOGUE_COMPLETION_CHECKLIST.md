# LAMPIRAN IV — Prologue completion boundary

The current release target is **Chapter 0: Prologue only**. Do not start Chapter 1 until this checklist is verified and signed off.

## Prologue content scope

1. Opening cinematic: five camera shots, dialogue, and transition into player control.
2. Act 0: security post, BAST A, guestbook signature, three-key pickup, intercom instruction, stairwell access.
3. Act 1: floor-three corridor and Unit 3-04 inspection, environmental clues, room documents, cassette and pipe/chute interactions.
4. Act 2: the second BAST / receipt loop, breaker and fourth-key evidence, corridor distortion and progression lock.
5. Act 3: floor-four iron table, final decision, confirmation, and one of three endings.
6. Ending A: signature / loop continuation.
7. Ending B: discarded 3B/VOID key / empty clothesline.
8. Ending C: refusal, retained receipt, opened exterior door, morning handover.

## Shared foundation

- src/core/ChapterRegistry.js stores chapter metadata.
- src/core/AudioManager.js provides shared voice playback and master-volume handling.
- src/chapter-bootstrap.js registers Chapter 0 and exposes shared services.
- src/chapters/prologue/chapter.js owns the Prologue manifest and dialogue asset references.
- src/main.js loads the Chapter 0 runtime bundle and applies version-checked hotfixes.
- src/chapters/prologue/runtime.part-01.txt through runtime.part-04.txt are the compressed runtime payload. The loader fails closed if the payload does not match its expected patch points.

## Before Chapter 1 can begin

- Verify the complete Prologue on a real Android device, including mobile controls and WebView rendering.
- Verify all seven supplied Prologue voice recordings are packaged and audible; the manifest alone is not proof that MP3 bytes are present.
- Add and test all required chapter-specific SFX and ambience files.
- Play through Acts 0–3 without debug shortcuts; verify all three ending branches and save persistence.
- Verify pause/resume, continue, reset, accessibility toggles, and the 45-minute break reminder.
- Build and install a fresh APK; test it on device rather than relying only on a successful CI build.

## Adding Chapter 1 later

Create src/chapters/chapter-01/ for its scene, dialogue, events, and assets. Register it in src/chapter-bootstrap.js with a unique ID and order. Keep Chapter 0 files unchanged. Reuse the shared registry and audio manager; do not copy the Prologue's state or asset paths into the shared core.

**Release rule:** Chapter 1 remains out of scope until every item in the Prologue verification checklist above is complete.
