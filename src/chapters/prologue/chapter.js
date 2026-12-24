// Chapter 0: Prologue. Story modules and assets remain isolated from future chapters.
export const prologueChapter = Object.freeze({
  id: "prologue",
  order: 0,
  chapterNumber: 0,
  title: "Prologue",
  status: "active",
  runtime: "./src/main.js",
  sections: ["opening-cinematic", "act-0-lobby-stairwell", "act-1-floor-3-unit-304", "act-2-bast-loop-2", "act-3-floor-4", "ending-a", "ending-b", "ending-c"],
  endings: ["A", "B", "C"],
  assetRoots: { voice: "public/audio/vo/", sfx: "public/audio/sfx/", models: "public/models/prologue/" },
  dialogue: [
    { id: "DLG_PRO_01A", speaker: "Nadia", file: "dlg_pro_01a.mp3", match: "Mas Raka, ini Nadia" },
    { id: "DLG_PRO_01B", speaker: "Nadia", file: "dlg_pro_01b.mp3", match: "Kalau Mas sempat mampir malam ini" },
    { id: "DLG_PRO_02", speaker: "Raka", file: "dlg_pro_02.mp3", match: "Hujan baru reda" },
    { id: "DLG_PRO_03A", speaker: "Pak Hendra", file: "dlg_pro_03a.mp3", match: "Raka? Kamu sudah di depan pagar Blok B?" },
    { id: "DLG_PRO_03B", speaker: "Pak Hendra", file: "dlg_pro_03b.mp3", match: "Jangan kelamaan di dalam" },
    { id: "DLG_PRO_04A", speaker: "Raka", file: "dlg_pro_04a.mp3", match: "Paraf buku tamu" },
    { id: "DLG_PRO_04B", speaker: "Raka", file: "dlg_pro_04b.mp3", match: "Pulpennya macet lagi" }
  ]
});
