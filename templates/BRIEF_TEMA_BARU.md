# BRIEF video — <judul kerja>

Salin file ini ke `code/src/videos/<nn_judul>/BRIEF.md`, isi semua baris, lalu tunjukkan ke pengguna **sebelum** membangun apa pun.
Kolom "bawaan" = titik awal dari 16 acuan (`references/11_WORKFLOW_TEMA_BARU.md`, `references/12_ANALISIS_16_ACUAN.md`).
Boleh menyimpang dari bawaan; tulis alasannya. Jangan ada baris kosong.

| | |
|---|---|
| Judul kerja / versi | |
| Tema | |
| Bahasa narasi | Indonesia / Inggris / lain: |
| Durasi target | 45–65 s (bawaan) → isi: |
| Keluarga gaya | **A** take panjang (0–8 cut, shot 6–64 s) / **B** cut rapat (15–38 cut, shot 1,8–4,5 s) → pilih: |
| Hook (1 kalimat, tanpa pembuka) | |
| Klaim → twist → callback (1 baris masing-masing) | |
| Cerita nyata atau fiksi? | Nyata: sumber + tanggal akses / Fiksi: ditandai |
| Cek short serupa (kata kunci yang dicari, hasil) | |
| Persetujuan pengguna: ide ☐  BRIEF ☐  naskah ☐ | |

## Sembilan belas aspek

| # | aspek | bawaan | keputusan untuk video ini | alasan bila menyimpang |
|---|---|---|---|---|
| 1 | Resolusi | **1080×1920, 9:16, ≥ 30 fps, h264 yuv420p (wajib, tanpa pengecualian)** | | – |
| 2 | Gerak kamera | bergerak 40–70 % waktu; push-in dominan; mendarat di kata benda; tanpa whip | | |
| 3 | Pola kamera | WS → MS → ECU benda utama → pull-back reveal → callback | | |
| 4 | Suara | satu narator datar, −14 LUFS, bed tak berhenti, SFX untuk benda utama | | |
| 5 | Caption / teks | putih tebal + outline hitam, 1–3 kata, pusat 70 % tinggi; kuning untuk 1 kata kunci (pilih ya/tidak) | | |
| 6 | Warna | 3 warna utama + 1 aksen; V 0,40–0,68; S 0,30–0,65; hitam tidak hancur | | |
| 7 | Karakter | 3–5 peran bernama + kerumunan; siluet berbeda | | |
| 8 | Kostum | penutup kepala + warna; ≤ 3 warna; tanpa merek; bukan salinan acuan | | |
| 9 | Aksi karakter | satu aksi utama per shot sesuai kata kerja narasi; ≤ 2 tokoh beraksi | | |
| 10 | Latar tempat | 1–3 lokasi (A) / 3–6 (B); papan nama fiktif; tabrakan didaftarkan | | |
| 11 | Efek | satu efek utama per beat di momen kunci; tanpa DOF/whip blur | | |
| 12 | Ekspresi wajah | berubah tiap beat; ≥ 1 per shot yang menampilkan wajah | | |
| 13 | Karakter tambahan | ya / tidak; bila ya: nama, `LOOKS` + `SHAPES` (Lite dan Full) | | |
| 14 | Adegan per shot | tabel di bawah | (lihat tabel) | |
| 15 | Properti | 1 benda utama paling detail + 3–6 pendukung + teks di dunia | | |
| 16 | Komposisi | subjek terbaca, bagian 62–78 % kosong untuk caption, jarak aman tepi | | |
| 17 | Visual HD, tanpa blur | mode tajam: `nolens+nonoise`, PNG, CRF 16 | | |
| 18 | Ritme cut | target shot rata-rata (A: 6–20 s / B: 1,8–4,5 s); titik dissolve | | |
| 19 | Grafik HD, tanpa blur | caption = teks; tekstur papan/layar ≥ lebar piksel di layar | | |

## Aspek tambahan (20–27)

| # | aspek | bawaan | keputusan |
|---|---|---|---|
| 20 | Hook | kontradiksi dalam 1 kalimat; gambar berubah ≤ 1,7–5 s pertama | |
| 21 | Fakta & orisinalitas | sumber untuk tiap fakta; kalimat/urutan/twist sendiri | |
| 22 | Panjang & kecepatan | Indonesia 2,0–2,6 kata/detik (90–150 kata) | |
| 23 | Struktur cerita | klaim → tokoh → korban → bukti meleset → penyelidik → benda penyebab → penjelasan → callback | |
| 24 | Penutup | berakhir 0,1–0,5 s setelah kata terakhir; tanpa "subscribe" | |
| 25 | Bahasa & angka | lisan; `fmtRp` / `fmtL` | |
| 26 | Legal | tanpa merek/tokoh nyata; musik & SFX berlisensi | |
| 27 | Versi & arsip | v1, v2, … semua disimpan | |
| 28+ | *(tambah baris baru di sini; lihat `11_WORKFLOW_TEMA_BARU.md` bagian 5)* | | |

## Tabel shot (aspek 14)

| shot | detik | baris narasi | lokasi | siapa di mana | aksi | ekspresi | kamera (ukuran, gerak, mendarat di kata) | benda sisipan | efek |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0,0–? | | | | | | | | |

Aturan: tiap benda yang disebut narasi tampil saat kata itu diucapkan; hook berubah gambar di 1,7–5 s pertama.

## Gerbang

- ☐ F0 ide dipilih, fakta dicek, short serupa dicari
- ☐ F1 keluarga gaya + durasi + gaya caption
- ☐ F2 naskah disetujui pengguna
- ☐ F3 suara −14 LUFS, timeline dibuat
- ☐ F4 cast + kostum (+ karakter baru, bila ada)
- ☐ F5 set + properti
- ☐ F6 tabel shot + takes
- ☐ F7 dibangun dari `01_example`
- ☐ F8 `gates` hard = 0 (jangan render sebelum ini)
- ☐ F9 render Full HD mode tajam; `check_output.py` R1–R7 lolos
- ☐ F10 seluruh video ditonton lewat contact sheet; pengguna menilai

## Log versi

| versi | tanggal | perubahan | hasil `gates` / `check_output` | catatan pengguna |
|---|---|---|---|---|
