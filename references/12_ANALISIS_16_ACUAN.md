# 12 · Analisis 16 video acuan (v2.2)

Data mentah: `analisis_16_acuan/acuan_16.csv` dan `acuan_16.json`. Alat: `code/src/engine/tools/measure_reference.py`
(`npm run measure -- video.mp4`). Ini **aturan yang dipelajari**, bukan salinan. Cerita, karakter, dan dunia video baru tetap dibuat sendiri
(checklist orisinalitas ada di `10_MODE_INDONESIA.md` dan `11_WORKFLOW_TEMA_BARU.md`).

## 1. Yang dianalisis

17 file diunggah. Video SPBU ada dua kali (480P dan 720P), jadi yang dianalisis **16 video unik** (SPBU memakai versi 720P).
Lima file bernama `videoplayback*` tidak punya judul dan **tidak punya audio**; isinya saya kenali dari frame dan caption
(bukan dari judul asli), jadi label v00–v04 di bawah adalah tebakan terbaik.

| id | isi | bahasa | keluarga* | durasi | resolusi | cut (batas atas) | shot rata-rata | LUFS |
|---|---|---|---|---|---|---|---|---|
| v00 | Kolam bambu / pelet ikan, warung Mbok Darmi | ID | B | 63,4 s | 720×1280 | 25 | 2,4 s | – |
| v01 | Railroads: celah rel | EN | A | 65,2 s | 720×1280 | 1 | 32,6 s | – |
| v02 | Sawah berpagar plastik, tikus | ID | A | 58,7 s | 720×1280 | 6 | 8,4 s | – |
| v03 | Tukang cukur | EN | A | 59,1 s | 720×1280 | 2 | 19,7 s | – |
| v04 | Tangga istana yang miring | EN | B | 59,5 s | 720×1280 | 23 | 2,5 s | – |
| padi | Padi ratun | ID | A | 56,7 s | 480×854 | 8 | 6,3 s | −18,5 |
| town_field | Satu kota menggali ladang | EN | B | 47,7 s | 480×854 | 19 | 2,4 s | −14,1 |
| pink_cell | Sel penjara pink | EN | B | 76,9 s | 720×1280 | 16 | 4,5 s | −14,0 |
| cannonballs | Tingkatan bola meriam | EN | A | 63,5 s | 480×854 | 0 | 63,5 s | −14,2 |
| bulb_ship | Bulb di haluan kapal | EN | A | 64,0 s | 720×1280 | 5 | 10,7 s | −15,7 |
| nepa | Gubuk Nepa | EN | A | 72,1 s | 720×1280 | 3 | 18,0 s | −14,1 |
| spbu | Pengawas SPBU | ID | B | 68,8 s | 720×1280 | 38 | 1,8 s | −14,0 |
| parkir | Bayar parkir tanpa motor | ID | B | 116,5 s | 720×1280 | 30 | 3,8 s | −14,6 |
| zebra | Kapal perang bercat zebra | EN | B | 64,8 s | 720×1280 | 20 | 3,1 s | −13,9 |
| jar | Guci kuno | EN | A | 64,8 s | 480×854 | 1 | 32,4 s | −14,1 |
| salting | Mine salting | EN | B | 61,1 s | 720×1280 | 15 | 3,8 s | −14,1 |

\* Keluarga A = take panjang (0–8 cut), B = cut rapat (15–38 cut). Pembagian ini dari angka cut, lihat bagian 3.

**Tidak ada satu pun acuan 1080p.** Semua 480×854 (4 video) atau 720×1280 (12 video), 30 fps, h264, bitrate 0,9–1,8 Mbps.
Syarat 1080×1920 milik Anda lebih ketat daripada acuannya, jadi tidak bisa "disalin" dari acuan: harus dijaga sendiri
dengan `check_output.py` (lihat `11_WORKFLOW_TEMA_BARU.md`, aspek 1, 17, 19).

## 2. Ringkasan angka (min / median / maks, n = 16 kecuali disebut)

| ukuran | min / median / maks | catatan |
|---|---|---|
| durasi | 47,7 / 63,8 / 116,5 s | 15 dari 16 antara 47 dan 77 s; hanya parkir (116,5 s) jauh di atas |
| loudness (n = 11) | −18,5 / −14,1 / −13,9 LUFS | 9 dari 11 antara −13,9 dan −14,6; padi −18,5 dan bulb_ship −15,7 menyimpang |
| jeda suara > 0,2 s pada −35 dB (n = 11) | 0 pada 8 dari 11 video | SPBU: 2 jeda (maks 0,25 s); parkir: 1 jeda (0,46 s); padi: 18 jeda (maks 1,22 s) |
| kamera bergerak (> 10 %/s) | 20 / 63 / 92 % | |
| kamera melayang (> 2 %/s) | 59 / 95 / 100 % | hampir tidak pernah diam |
| gerakan cepat (> 60 %/s) | 0 / 4 / 23 % | v01, v02, padi, zebra paling sering |
| arah zoom saat bergerak | zoom-in 27–92 %, median 73 % | push-in dominan di 14 dari 16 |
| kecerahan V | 0,41 / 0,58 / 0,64 | |
| saturasi S | 0,31 / 0,49 / 0,61 | |
| gelap (persentil 5) | 14 / 36 / 50 | hanya v04 (malam di istana) di bawah 20 |
| terang (persentil 95) | 182 / 201 / 223 | |
| caption: pusat vertikal | 0,67 / 0,70 / 0,73 | semua 16 video |
| caption: tinggi | 2,3 / 3,0 / 3,4 % tinggi layar | |
| caption tampil | 90–100 % frame | |
| caption berwarna kuning | v00 35 %, v02 43 %, padi 26 %, SPBU 8 %, parkir 2 % | 11 video Inggris ≤ 5 % (sisa dari benda kuning) |
| perubahan caption per detik (proksi kata/detik) | 2,1 / 2,9 / 6,4 | memperkirakan terlalu tinggi |

## 3. Dua keluarga gaya

| | A · take panjang | B · cut rapat |
|---|---|---|
| video | v01, v02, v03, padi, cannonballs, jar, bulb_ship, nepa | v00, v04, town_field, pink_cell, SPBU, parkir, zebra, salting |
| cut keras (batas atas) | 0–8, median 2,5 | 15–38, median 21,5 |
| panjang shot rata-rata | 6–64 s (median 19 s) | 1,8–4,5 s (median 2,8 s) |
| kamera bergerak | median 67 % | median 52 % |
| zoom-in dari gerakan | median 61 % | median 81 % |
| bagaimana "berganti adegan" | dissolve pendek, gerak kamera menyeberang antar subjek | cut ke insert benda, close-up wajah |

Gaya A cocok untuk sebab-akibat di satu tempat (sawah, ruang cukur, rel). Gaya B cocok untuk cerita multi-lokasi atau investigasi (SPBU, parkir).
Keluarga B memakai cut hampir tiap kata penting; SPBU paling rapat (10 shot < 1 s dari 39).

## 4. Temuan yang berbeda dari kit lama

1. **Caption tidak seragam.** Kit lama menulis "kata penting tidak diberi warna lain" (dari satu video SPBU). Tiga acuan Indonesia lain (v00, v02, padi)
   memakai **kuning untuk kata penting** pada 26–43 % piksel caption. Jadi gaya caption adalah keputusan per video (white-only atau white + kuning).
   Engine saat ini hanya bisa putih (lihat daftar pekerjaan engine di dokumen 11).
2. **Posisi caption justru sangat seragam**: pusat 0,67–0,73 tinggi layar pada semua 16, tinggi sekitar 3 %. Kode caption kit (0,703; 74 px @1080) sudah tepat.
3. **Dissolve tidak terukur di sini.** Detektor `scene > 0,3` menghitung gerak kamera cepat sebagai cut dan melewatkan dissolve 3–6 frame.
   Jadi "0–2 cut" di keluarga A bukan berarti tanpa penyuntingan; dokumen 03 mencatat 11–17 dissolve per video untuk kelompok itu.
4. **Kecepatan narasi tidak bisa diukur dengan andal di sini** (OCR hanya punya bahasa Inggris, dan lima video tanpa audio).
   Proksi "perubahan caption per detik" kemungkinan terlalu tinggi (untuk SPBU memberi 3,2, sedangkan OCR di dokumen 09 memberi 2,0–2,6 kata/detik).
   Pakai 2,0–2,6 kata/detik untuk Indonesia (dokumen 10) dan ukur ulang dengan Whisper di suara Anda sendiri.
5. **Video 116 detik (parkir) menunjukkan Shorts/Reels bisa lebih panjang dari 65 detik**, tetapi 15 dari 16 acuan tetap 47–77 detik. Pertahankan 45–65 detik kecuali cerita memaksa lain.

## 5. Batasan yang jujur

- Cut dan dissolve: angka cut adalah **batas atas** (gerak cepat ikut terhitung); dissolve tidak dihitung. Belum ada cek mata per cut.
- Kecepatan kamera dari optical flow ikut terpengaruh gerak dunia (kereta, mobil); tinjau angka %/s sebagai pembanding antar video, bukan nilai mutlak.
  Metode ini berbeda dari pengukuran dokumen 03, jadi pangsa push-in (73 % median) tidak bisa dibandingkan langsung dengan 53 % di sana.
- Warna: rata-rata seluruh frame, termasuk langit dan latar.
- Ketajaman (varians Laplacian pada lebar 480 px) bergantung isi gambar: rentang 264–1.784, median 865. Hanya v03 (264) yang jelas lebih lembut.
  Jangan pakai satu angka sebagai batas mutlak; bandingkan terhadap render Anda sendiri.
- Detektor upscale (`hf_ratio`): video 720p asli 0,23; hasil upscale ke 1080p 0,04–0,07 (satu video, 20 detik). Pada still native 1080×1920 dari engine kit: 0,31 (bawaan) dan 0,28 (mode tajam).
  Ambang 0,12 berada di antara keduanya; masih satu frame dari satu adegan, jadi tetap **usulan**. Grain menaikkan angka ini.
- Tidak diukur oleh kode: ekspresi, aksi, komposisi subjek, efek khusus, isi SFX/musik. Bagian itu dari melihat contact sheet dan frame (didokumentasikan di dokumen 11 sebagai "teramati").
- Tabel isi v00–v04 adalah tebakan dari gambar (tanpa judul dan tanpa audio).

## 6. Mengulang pengukuran

```
cd code
python3 src/engine/tools/measure_reference.py ../path/video.mp4 out.json     # atau: npm run measure -- ../path/video.mp4
```
Perlu ffmpeg, ffprobe, python3 + numpy + opencv-python. Satu video 60 detik memakan sekitar 15–20 detik per CPU.
