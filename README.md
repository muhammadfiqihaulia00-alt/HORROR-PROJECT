# LAMPIRAN IV — Rusunawa Cendana Blok B

Playable greybox Tahap 1 dari arsip `lampiran-iv-tahap1.zip`.

## Struktur
- `index.html` — halaman awal, peringatan keamanan, menu, HUD, dan modal.
- `src/style.css` — stylesheet desktop dan kontrol layar sentuh.
- `src/main.js` — pemuat lokal untuk modul gameplay Three.js terkompresi.
- `docs/LAMPIRAN-IV-Produksi.html` — lembar dokumentasi produksi.

## Menjalankan
Buka melalui server HTTPS atau GitHub Pages. Three.js dimuat dari jsDelivr, sedangkan kode gameplay dibuka secara lokal setelah didekompresi di browser. Browser harus mendukung ES modules dan `DecompressionStream`.

Untuk uji lokal, jalankan server statis dari root repository (jangan membuka `index.html` sebagai file langsung).

## Status
Ini adalah **Tahap 1 — Playable Greybox**. Belum merupakan game final dan belum dikemas menjadi APK. Belum ada uji perangkat Android fisik.
