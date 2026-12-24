// LAMPIRAN IV — Prologue voice playback
// Watches the existing subtitle UI and plays the matching recorded line.
const VOICE_ROOT = new URL("../public/audio/vo/", import.meta.url);
const lines = [
  { id: "DLG_PRO_01A", file: "dlg_pro_01a.mp3", match: "Mas Raka, ini Nadia" },
  { id: "DLG_PRO_01B", file: "dlg_pro_01b.mp3", match: "Kalau Mas sempat mampir malam ini" },
  { id: "DLG_PRO_02", file: "dlg_pro_02.mp3", match: "Hujan baru reda" },
  { id: "DLG_PRO_03A", file: "dlg_pro_03a.mp3", match: "Raka? Kamu sudah di depan pagar Blok B" },
  { id: "DLG_PRO_03B", file: "dlg_pro_03b.mp3", match: "Jangan kelamaan di dalam" },
  { id: "DLG_PRO_04A", file: "dlg_pro_04a.mp3", match: "Paraf buku tamu" },
  { id: "DLG_PRO_04B", file: "dlg_pro_04b.mp3", match: "Pulpennya macet lagi" }
];

let currentAudio = null;
let lastLineId = "";
let safeAudio = false;
const safeAudioToggle = document.querySelector("#opt-safe-audio");
safeAudioToggle?.addEventListener("change", () => {
  safeAudio = safeAudioToggle.checked;
  if (safeAudio && currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
});

function normalize(value) {
  return (value || "").replace(/\s+/g, " ").trim().toLocaleLowerCase("id");
}

function playForSubtitle(value) {
  if (!value || safeAudio) return;
  const text = normalize(value);
  const line = lines.find(item => text.includes(normalize(item.match)));
  if (!line || line.id === lastLineId) return;
  lastLineId = line.id;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  const audio = new Audio(new URL(line.file, VOICE_ROOT).href);
  audio.preload = "auto";
  const volume = document.querySelector("#opt-master");
  audio.volume = Math.max(0, Math.min(1, Number(volume?.value ?? 0.75)));
  currentAudio = audio;
  audio.play().catch(error => {
    console.warn("[LAMPIRAN IV] Voice playback unavailable:", line.id, error);
  });
  audio.addEventListener("ended", () => {
    if (currentAudio === audio) currentAudio = null;
  }, { once: true });
}

const subtitle = document.querySelector("#subtitle-box");
if (subtitle) {
  const observer = new MutationObserver(() => {
    playForSubtitle(subtitle.textContent);
  });
  observer.observe(subtitle, { childList: true, subtree: true, characterData: true });
  playForSubtitle(subtitle.textContent);
}
