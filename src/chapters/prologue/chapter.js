// Chapter 0: Prologue. Keep its dialogue and assets isolated from later chapters.
export const prologueChapter = Object.freeze({
  id: "prologue",
  order: 0,
  chapterNumber: 0,
  title: "Prologue",
  status: "active",
  assetRoot: "public/audio/vo/",
  dialogue: [
    { id: "DLG_PRO_01A", speaker: "Nadia", file: "dlg_pro_01a.mp3", match: "Mas Raka, ini Nadia" },
    { id: "DLG_PRO_01B", speaker: "Nadia", file: "dlg_pro_01b.mp3", match: "Kalau Mas sempat mampir malam ini" },
    { id: "DLG_PRO_02", speaker: "Raka", file: "dlg_pro_02.mp3", match: "Hujan baru reda" },
    { id: "DLG_PRO_03A", speaker: "Pak Hendra", file: "dlg_pro_03a.mp3", match: "Raka? Kamu sudah di depan pagar Blok B" },
    { id: "DLG_PRO_03B", speaker: "Pak Hendra", file: "dlg_pro_03b.mp3", match: "Jangan kelamaan di dalam" },
    { id: "DLG_PRO_04A", speaker: "Raka", file: "dlg_pro_04a.mp3", match: "Paraf buku tamu" },
    { id: "DLG_PRO_04B", speaker: "Raka", file: "dlg_pro_04b.mp3", match: "Pulpennya macet lagi" }
  ]
});
