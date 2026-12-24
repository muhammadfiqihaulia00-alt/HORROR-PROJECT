// Prologue subtitle-to-voice adapter. Shared playback lives in AudioManager.
import { audioManager } from "./core/AudioManager.js";
import { prologueChapter } from "./chapters/prologue/chapter.js";

const voiceRoot = new URL("../public/audio/vo/", import.meta.url);
const subtitle = document.querySelector("#subtitle-box");
const masterVolume = document.querySelector("#opt-master");
let lastLineId = "";

function normalize(value) {
  return (value || "").replace(/\\s+/g, " ").trim().toLocaleLowerCase("id");
}

function playForSubtitle(value) {
  const text = normalize(value);
  if (!text) {
    lastLineId = "";
    audioManager.stopVoice();
    return;
  }
  const line = prologueChapter.dialogue.find(item => text.includes(normalize(item.match)));
  if (!line) {
    audioManager.stopVoice();
    lastLineId = "";
    return;
  }
  if (line.id === lastLineId) return;
  lastLineId = line.id;
  audioManager.playVoice(new URL(line.file, voiceRoot).href);
}

masterVolume?.addEventListener("input", () => audioManager.setMasterVolume(masterVolume.value));
audioManager.setMasterVolume(masterVolume?.value ?? 0.75);

if (subtitle) {
  const observer = new MutationObserver(() => playForSubtitle(subtitle.textContent));
  observer.observe(subtitle, { childList: true, subtree: true, characterData: true });
  playForSubtitle(subtitle.textContent);
}
