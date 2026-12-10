# 11 · Workflow video baru, tema dan narasi berbeda (v2.2)

Dasar: analisis 16 video acuan (`12_ANALISIS_16_ACUAN.md`) + kit yang sudah ada. Tiap angka diberi label:
**[ukur]** diukur dengan kode pada 16 acuan, **[amati]** dilihat dari contact sheet/frame (belum diukur kode), **[kit]** aturan lama kit, **[usul]** usulan saya yang belum teruji.

## 0. Cara kerja

1. Salin `templates/BRIEF_TEMA_BARU.md` ke `code/src/videos/<nn_judul>/BRIEF.md`. Isi **19 aspek** + aspek tambahan sesuai tema dan narasi video itu.
   Nilai bawaan di bawah hanyalah titik awal; tiap video boleh menyimpang asal alasannya ditulis di BRIEF.
2. Claude tidak mulai membangun sebelum BRIEF dan naskah disetujui pengguna (pengguna adalah hakim akhir).
3. Aspek baru boleh ditambah kapan saja (bagian 5). Satu aspek = satu aturan + cara cek.
4. Semua perbaikan masuk ke **engine** bersama, bukan ke salinan satu video, agar video berikutnya mulai lebih baik.

## 1. Alur 10 fase (urut; gerbang = tidak lanjut sebelum lolos)

| fase | kerja | keluaran | gerbang |
|---|---|---|---|
| F0 | Tema + 3 ide, cek fakta, cek short serupa (cari judul/hook di YouTube Shorts/TikTok) | pilihan ide | pengguna memilih |
| F1 | Pilih keluarga gaya **A** (take panjang) atau **B** (cut rapat), durasi, bahasa, gaya caption | bagian atas BRIEF | pengguna OK |
| F2 | Naskah: 1 kalimat hook tanpa pembuka, 45–65 s, `[shot]` per baris (`02_STORY_FORMULA.md`, `10_MODE_INDONESIA.md`) | `script.txt` | pengguna OK |
| F3 | Suara (rekam/TTS) → normalkan −14 LUFS → Whisper per kata (`--language id`) → `timeline.py` | `timeline.ts` | durasi suara dalam rentang |
| F4 | Cast, kostum, ekspresi; tambah karakter bila perlu (aspek 13) | `charparts.ts` | gambar still tiap karakter terbaca |
| F5 | Set + properti + benda utama (aspek 10, 15) | `set.tsx`, `solids.ts` | benda utama paling detail |
| F6 | Shot list (aspek 14) + kamera (aspek 2, 3) | tabel di BRIEF, `takes.ts` | tiap benda yang disebut muncul saat diucapkan |
| F7 | Bangun dari `01_example` atau `02_ojol_telat` | folder video | `tsc` tidak menambah error baru |
| F8 | Gates dengan kode: `npm run gates` (ubah nama video di `package.json`) | laporan | **hard = 0, tanpa render** |
| F9 | Render **Full HD 1080×1920, mode tajam** (bagian 4) di komputer Anda → `npm run check:output -- out/<file>.mp4` | MP4 + laporan | **R1–R7 lolos** |
| F10 | Tonton SELURUH video lewat contact sheet 0,5 s (`tools/sheet.py`), simpan versi (v1, v2, …), pengguna menilai | arsip versi | pengguna OK |

Pemisahan tugas agen (opsional) ada di `05_AGENT_TEAM.md`: karakter, dunia, logika, kamera/sutradara, juri. Satu agen = satu file.

## 2. Sembilan belas aspek

### 1 · Resolusi 1080p, rasio 9:16 (wajib)
- **[ukur]** Tidak ada acuan 1080p (480×854 dan 720×1280, 30 fps). Syarat Anda lebih ketat; jangan menyamakan dengan acuan.
- **[kit]** Komposisi `Video` = 1080×1920, 30 fps. `Preview` = 540×960 hanya untuk draf; **jangan pernah dikirim**. Di `render.command` pilih **2 (Full HD)**.
- Render akhir: `--codec h264 --pixel-format=yuv420p --crf=16 --image-format=png` (lihat bagian 4).
- Cek: `check_output.py` R1 (tepat 1080×1920), R2 (≥ 30 fps), R3 (h264 + yuv420p). Gagal = render ulang.

### 2 · Gerak kamera
- **[ukur]** Kamera bergerak (> 10 %/s) 20–92 % waktu (median 63 %); melayang (> 2 %/s) median 95 %: hampir tidak pernah diam. Zoom-in (push-in) dominan di 14 dari 16 (median 73 % dari gerakan). Gerakan cepat/whip median 4 % (maks 23 %).
- **[kit]** Gerak masuk dengan ease: puncak kecepatan sekitar 40 % panjang gerakan, mendarat tepat pada kata benda/kata kerja narasi. Merayap 10–40 % lebar layar/detik saat "diam".
- Sesuaikan tema: cerita misteri/investigasi → lebih banyak push-in ke benda; cerita "terungkap" → pull-back sebagai reveal; cerita aksi → arc mengitari tokoh.
- Mode tajam: hindari `move: 'whip'` dan `WHIPS` (memberi blur, lihat bagian 4).
- Cek: gates (CAMIN, CAMFACE, CROP, OCCL, FGBLOCK) + `measure_reference.py` pada render: gaya B kamera bergerak ≥ 40 %.

### 3 · Pola kamera (susunan shot)
- **[ukur]** Dua keluarga: **A** (0–8 cut, shot rata-rata 6–64 s; ganti adegan lewat dissolve dan gerak kamera menyeberang antar subjek) dan **B** (15–38 cut, shot rata-rata 1,8–4,5 s, insert benda). Detail di dokumen 12 bagian 3.
- **[amati]** Pola berulang: WS pembuka → MS tokoh → ECU benda utama tepat pada kata bendanya → pull-back reveal → bingkai pembuka dipakai lagi di akhir (callback). Perangkat khusus: sudut pandang teropong/scope, panel UI di dalam dunia.
- Pilih A bila ceritanya sebab-akibat di 1–3 tempat; B bila multi-lokasi/investigasi. Jangan mencampur dalam satu video kecuali untuk satu momen (mis. satu insert ECU di gaya A).
- Kit: ukuran `WS/FS/MS/MCU/CU/ECU`, `K(...)` dengan `move: 'arc'`, `lead`, `dur`, `prop:<nama>` (`02_ojol_telat/takes.ts`).

### 4 · Suara
- **[ukur]** 11 acuan beraudio: loudness −13,9 sampai −14,6 LUFS pada 9 video (padi −18,5, bulb_ship −15,7 menyimpang), LRA 1,9–5,3; tanpa jeda > 0,2 s pada 8 dari 11 video (bed tidak pernah berhenti). 5 file `videoplayback*` tanpa audio, jadi tidak ada data.
- **[kit]** Satu narator datar dan cepat, −14 LUFS master, bed musik/ambience terus berjalan 10–15 dB di bawah suara, SFX diselipkan di bawah suara. Indonesia 2,0–2,6 kata/detik; Inggris 3,3–3,8.
- Sesuaikan tema: pilih warna suara dan genre bed yang cocok dengan mood (misteri, komedi, hangat); SFX hanya untuk benda utama dan momen "kunci".
- Cek: `check_output.py` R5 (−14 ± 1,5 LUFS, ada audio) dan W5 (hening di ujung ≤ 0,6 s). Rasio bed-vs-suara belum bisa diukur kode (tidak ada stem terpisah).

### 5 · Caption / teks
- **[ukur]** Pusat caption 0,67–0,73 tinggi layar (semua 16), tinggi ≈ 3 %, tampil 90–100 % frame. 1–3 kata, pergantian keras.
- **[ukur + amati]** Warna: putih tebal + outline hitam di semua. **Kuning untuk kata penting** jelas terlihat di v00 (35 % piksel caption), v02 (43 %), padi (26 %); angka SPBU (8 %) dan parkir (2 %) kemungkinan hanya benda kuning di latar, bukan caption.
- **[amati]** Variasi gaya: huruf kecil biasa (sebagian), huruf besar miring tebal (zebra, pink_cell). Teks di dalam dunia: papan nama ("TOKO HARIAN", "PARKIR Rp2.000"), papan harga, koran, papan angka balik, label berukuran meter ("12 m"), persentase besar ("84%").
- Sesuaikan tema: tentukan di BRIEF **satu** gaya caption per video (putih saja / putih + kuning untuk 1 kata kunci per kalimat). Teks tambahan hidup di dalam dunia, bukan caption kedua.
- Engine saat ini hanya putih (daftar pekerjaan, bagian 6). Cek: R7 (posisi), W2 (tampil ≥ 80 %); gates CAPT (wajah di bawah caption).

### 6 · Warna
- **[ukur]** Kecerahan V 0,41–0,64 (median 0,58), saturasi S 0,31–0,61 (median 0,49), persentil-5 gelap 14–50 (median 36), persentil-95 terang 182–223. Hanya malam di istana (v04) memakai gelap < 20.
- **[kit]** Hangat vs sejuk saling melengkapi; kecerahan sedang; jangan menghancurkan hitam; benda utama paling terang dan paling detail (`ENVIRONMENTS.md`, `07/08_*_LIGHT.md`).
- **[amati]** Acuan Indonesia: siang cerah, hijau jenuh + langit biru, aksen jingga/merah muda.
- Sesuaikan tema: tulis 3 warna utama + 1 aksen + waktu hari (`day`, `golden`, `indoor`, malam) per lokasi di BRIEF. Warna kostum tokoh tidak boleh sama dengan acuan (dokumen 10).
- Cek: W4 (V 0,40–0,68, gelap-p5 ≥ 20, S 0,30–0,65). Bandingkan Lite vs Full (`08_PREMIUM_LIGHT.md`).

### 7 · Karakter
- **[amati]** Kepala bola putih/krem, anggota gerak seperti lidi, tangan bola, outline gelap; kostum = identitas; bentuk kepala berbeda (bulat, pangsit, kotak). Kerumunan karakter identik dipakai untuk "banyak orang" (bajak laut, pelaut, warga).
- **[kit]** 26 karakter (20 dasar + 6 kampung) di `library/characters/`.
- Sesuaikan tema: 3–5 peran bernama (pelaku, korban/penonton, penyelidik/pembalik) + kerumunan. Tiap peran terbedakan dari siluet.
- Cek: still tiap karakter; gates FLOOR, CROP.

### 8 · Kostum karakter
- **[amati]** Identitas dari penutup kepala + warna: peci + batik, rompi oranye + lanyard (juru parkir), topi hijau (ojol), topi tambang + kemeja hijau, jumpsuit oranye bernomor (narapidana).
- Aturan [usul]: maksimal 3 warna per kostum; peran terbaca dalam siluet abu-abu; tanpa merek/logo asli; teliti pakaian asli profesi itu untuk tema (mis. petani, nelayan). Jangan menyalin warna dari acuan (`09 §8`).

### 9 · Aksi karakter
- **[kit]** Rig: berjalan, bicara, menunjuk, mengangkat bahu, melambai, lunglai, mendorong, mengedip, memegang/membawa benda, tatapan otomatis (`rig.tsx`, 16 ekspresi).
- **[amati]** Gerakan besar dan terbaca; reaksi lucu (uap di kepala saat marah, tetes keringat); satu aksi utama per shot yang sesuai kata kerja narasi.
- Sesuaikan tema: petakan tiap kata kerja narasi ke aksi rig di tabel shot (aspek 14); tambah aksi baru di `rig.tsx` bila belum ada. Maksimal 2 tokoh beraksi per shot.

### 10 · Latar tempat
- **[amati]** Dunia 3D toon hangat, 1–3 lokasi (gaya A) atau 3–6 lokasi (gaya B), tiap lokasi punya papan nama dan properti spesifik.
- **[kit]** Set siap pakai: `KampungWorld`, `SpbuWorld`, toko kelontong, jalan 1930-an (`ENVIRONMENTS.md`, `ENVIRONMENT_KAMPUNG_SPBU.md`).
- Sesuaikan tema: bila cerita pergi ke tempat yang belum ada (sawah, penjara, kapal), bangun dengan gaya sama (material `lookToon`, tekstur kanvas, outline gelap) dan **daftarkan kotak tabrakan** di `solids.ts` agar gates melihatnya. Nama tempat fiktif.

### 11 · Efek
- **[amati]** Cahaya berdenyut di benda utama (kabel, layar), kilau/bloom pada benda menyala, uap/keringat/tanda marah, berkas cahaya, partikel (kunang-kunang, debu), guncangan saat benturan, panel UI di dunia (bar bahan bakar, penghitung angka), overlay teropong, tanda angka besar.
- **[kit]** Bloom, AO, berkas cahaya, sprite glow, grain, DOF, whip blur (`Video.tsx`, `look.ts`).
- Aturan [usul]: efek hanya untuk menjelaskan mekanisme pada momen kunci, satu efek utama per beat. **Mode tajam mematikan DOF dan whip blur** (bagian 4); bloom tetap aktif (hanya piksel yang sangat terang berpendar).

### 12 · Ekspresi wajah
- **[amati]** Alis tebal berlebihan, kelopak setengah tertutup, senyum miring, tetes keringat, kedip; ekspresi berubah tiap beat.
- **[kit]** `neutral happy fake sad smirk worried surprised closed wink angry smug tired proud rage grin shock` + bentuk mulut bicara.
- Sesuaikan tema: pasangkan beat → ekspresi di tabel shot; minimal satu perubahan ekspresi per shot yang menampilkan wajah. Cek: CROP (wajah tidak terpotong, kecuali `ecu: true`).

### 13 · Penambahan karakter jika perlu
Prosedur: (1) salin satu entri di `LOOKS` dan `SHAPES` (`chars/charparts.ts` **dan** `chars_full/charparts.ts` agar Lite dan Full sama), ubah topi/rambut/baju/warna/skala; (2) tambah id ke tipe `Who`; (3) tambah baris di `library/characters/CHARACTERS*.md`; (4) render still tiap ekspresi; (5) cek siluet berbeda dari semua tokoh lain di video itu.

### 14 · Adegan per shot
Tabel wajib di BRIEF (satu baris per setup):

| shot | detik | baris narasi | lokasi | siapa di mana (stage) | aksi | ekspresi | kamera (ukuran, gerak, mendarat di kata) | benda sisipan | efek |
|---|---|---|---|---|---|---|---|---|---|

- **[kit]** Tiap benda yang disebut narasi tampil di layar saat kata itu diucapkan (insert, `prop:` di `takes.ts`).
- **[kit]** Gaya B: 1,8–2,5 detik per setup, insert ECU 1–1,5 detik; satu shot boleh punya beberapa key kamera (`K(...)`).

### 15 · Properti
- **[amati]** Satu benda utama paling detail dan paling terang yang "hidup" di momen kunci (layar dengan mata, kabel berdenyut), plus 3–6 properti pendukung per lokasi, teks di dalam dunia (papan, koran, label).
- **[kit]** Prop di `kits/` + `fmtRp`/`fmtL` untuk angka Indonesia. Prop baru: material `lookToon`, daftar di `solids`.
- Cek: gates LOGIC (tembus benda), FLOOR (melayang/tenggelam).

### 16 · Komposisi
- **[amati, belum diukur]** Subjek hampir selalu di tengah; ruang kepala cukup; benda utama besar saat ECU; variasi sudut rendah/tinggi; area bawah (sekitar 62–78 %) kosong untuk caption.
- **[usul, belum diverifikasi]** Sisakan jarak aman dari tepi atas, bawah, dan kanan untuk antarmuka platform (Shorts/TikTok/Reels); cek ukuran persisnya di platform tujuan.
- Cek: gates + peringatan EDGE, OFFC, SIZE, FEET, HEADROOM, CAPT.

### 17 · Visual dan grafis jelas HD, tanpa blur
Lihat **bagian 4** (sumber blur dan cara mematikannya). Cek: R6 (`hf_ratio` ≥ 0,12), W1 (detik yang lembut), W3 (bitrate ≥ 4.000 kbps).

### 18 · Ritme cut
- **[ukur]** Gaya B: shot rata-rata 1,8–4,5 s (SPBU 1,8 s; 10 dari 39 shot < 1 s); gaya A: dissolve pendek dan gerak kamera menyeberang, shot 6–64 s. **[kit]** Hook: gambar berubah paling lambat 1,7–5 s pertama; ganti adegan tiap 1–3,5 s (cut atau kamera menyeberang).
- Sesuaikan tema: tulis di BRIEF target shot rata-rata dan titik dissolve (pergantian lokasi/waktu). Cek: jumlah shot di `timeline.ts` vs target; `measure_reference.py` pada render.

### 19 · Grafik wajib HD tanpa blur
Grafik = caption, papan, label, layar angka, dokumen/stempel, panel UI.
- Caption dirender sebagai teks (bukan gambar) pada 1080×1920: tajam.
- **Cacat yang terbukti di render 1080×1920 (diperbaiki di v2.2):** tekstur papan/layar dilukis di kanvas 64–1.024 px, jadi tepi buah dan huruf "SALE" di toko contoh tampak bergerigi saat DOF dimatikan. Perbaikan: `look/hdcanvas.ts` melukis semua tekstur kanvas pada `TEX_SCALE = 2` (4× piksel) dengan konteks yang otomatis diskalakan, jadi kode gambar lama tidak berubah; anisotropi naik 4 → 8. Diperiksa dengan crop 1:1 sebelum/sesudah dan `gates` tetap lolos.
- Aturan [usul]: benda yang tampil besar (layar pompa, dokumen, dinding gambar, papan utama) harus tajam di shot ECU: bila masih terlihat lembut, naikkan `TEX_SCALE` ke 3 atau beri kanvas benda itu skala sendiri (`hdCanvas(w, h, 4)`). Biaya: memori GPU naik dengan kuadrat skala. Cek: render still tiap insert ECU (lihat bagian 7 untuk cara di sandbox) dan lihat 1:1; gerbang otomatis belum ada.

## 3. Aspek tambahan (20–27)

| # | aspek | aturan | cek |
|---|---|---|---|
| 20 | Hook | Satu kalimat, tanpa pembuka/tahun, berisi kontradiksi: aksi aneh, fakta paradoks, atau janji bersyarat (`02`, `10`) | pengguna |
| 21 | Fakta dan orisinalitas | Cek fakta nyata dengan sumber; cerita fiksi diberi tanda; cari short serupa; kalimat, urutan adegan, twist milik sendiri | pengguna + pencarian |
| 22 | Panjang dan kecepatan | 45–65 s; Indonesia 2,0–2,6 kata/detik (90–150 kata) | R4; Whisper |
| 23 | Struktur cerita | klaim → tokoh → korban berantai → bukti meleset → penyelidik → benda penyebab → penjelasan dengan gambar bergerak → callback | pengguna |
| 24 | Penutup | Kalimat terakhir = twist/callback; video berakhir 0,1–0,5 s setelah kata terakhir; tanpa "subscribe" | W5 |
| 25 | Bahasa dan angka | Bahasa lisan Indonesia; angka kecil dan tepat; `fmtRp`/`fmtL` | mata |
| 26 | Legal | Tanpa merek, logo, tokoh nyata; musik/SFX berlisensi | pengguna |
| 27 | Versi dan arsip | Simpan tiap versi; jangan hapus; catat perubahan di `VERSION` video | file |

## 4. Mode tajam (tanpa blur, HD) — pengaturan baku render akhir

Sumber blur/penurunan kualitas yang ada di pipeline (dibaca dari kode):

| sumber | di mana | cara mematikan |
|---|---|---|
| DOF / LensBlur (`maxCoC 18`, bawaan `cInfScale 0,47`) | `Video.tsx`, `look.ts` | `exp: "nolens"` (shader dilewati bila `cInf < 0,25`) |
| Whip: `filter: blur()` CSS pada seluruh frame | `Video.tsx` (`cc.blur`), `camera.ts` | jangan pakai `WHIPS` dan `move: 'whip'` di `takes.ts` |
| Noise/grain | `Video.tsx` | `exp: "nonoise"` (opsional, keputusan Anda) |
| Frame antara berformat **JPEG** (kualitas bawaan 80) pada render video Remotion | render | `--image-format=png` |
| CRF bawaan | render | `--crf=16` |
| Upscale dari resolusi lebih kecil | render | selalu render `Video` 1080×1920, jangan `--scale` ke atas |
| Tekstur papan/layar kecil | `look/draw.ts` | aspek 19 |

Perintah (Mac/Linux; di Windows set `VIDEO` dengan `set VIDEO=...`):

```
cd code
VIDEO=<nn_judul> REMOTION_LOOK=lite npx remotion render src/index.ts Video out/<judul>_v1.mp4 \
  --codec h264 --pixel-format=yuv420p --crf=16 --image-format=png --props=props_sharp.json
python3 src/engine/tools/check_output.py out/<judul>_v1.mp4        # atau: npm run check:output -- out/<judul>_v1.mp4
```
`props_sharp.json` berisi `{"exp":"nolens+nonoise"}`. Acuan sendiri memakai DOF lembut dan blur whip di sebagian momen **[amati]**; aturan "tanpa blur" milik Anda lebih ketat dan yang berlaku.
Keputusan yang diserahkan ke Anda: bloom (dipertahankan, hanya piksel sangat terang) dan grain (dimatikan di mode tajam).

## 5. Menambah aspek baru (28 dan seterusnya)

1. Tambah baris di `templates/BRIEF_TEMA_BARU.md` (bagian "Aspek tambahan").
2. Tulis aturannya di dokumen ini: nilai, label **[ukur]/[amati]/[kit]/[usul]**, dan cara cek.
3. Bila bisa diukur: tambahkan pengukuran di `tools/measure_reference.py`, jalankan ulang pada 16 acuan (`analisis_16_acuan/`), perbarui dokumen 12.
4. Bila harus selalu benar: tambahkan gerbang di `check_output.py` (render) atau `check/gates.ts` (adegan), dengan pesan galat yang jelas.
5. Aspek yang baru dipelajari dari acuan baru: unggah videonya, jalankan `npm run measure`, bandingkan dengan rentang di dokumen 12 sebelum mengubah aturan.

## 6. Pekerjaan engine yang belum ada (jujur)

| item | kenapa | status |
|---|---|---|
| Caption dengan kata kunci **kuning** | 3 dari 5 acuan Indonesia memakainya jelas (aspek 5) | belum ada; `Caption` di `Video.tsx` hanya putih |
| Transisi **dissolve** 3–6 frame | dipakai keluarga A di acuan | belum ada (kit hanya cut dan whip) |
| Gerbang tekstur HD otomatis (lebar tekstur vs piksel di layar) | aspek 19 | belum ada; tekstur sudah 4× lebih tajam (`TEX_SCALE`), insert ECU tetap diperiksa lewat still |
| Preset "mode tajam" sebagai satu opsi | saat ini 4 pengaturan terpisah | hanya dokumentasi + `props_sharp.json` |
| Gates `02_ojol_telat` | **gagal 16 pelanggaran keras** (CROP 10, FGBLOCK 1, OCCL 5) saat saya jalankan | belum diperbaiki; jangan jadikan titik awal bersih |
| `tsc` | error tipe JSX (`group`, `mesh`) di sandbox, kemungkinan `@types/react` 19 vs React 18 | belum diperbaiki, tidak menghalangi gates |

## 7. Apa yang sudah dan belum diuji

- **Teruji (di sandbox):** `measure_reference.py` pada 16 acuan; `check_output.py` pada video acuan dan versi upscale (gagal di R6 seperti seharusnya); `npm install`; `gates` pada `01_example` (lolos) dan `02_ojol_telat` (gagal).
- **Teruji pada render native 1080×1920 dari engine (still, frame 60 `01_example`):** ukuran keluaran tepat 1080×1920; `hf_ratio` 0,31 (bawaan) dan 0,28 (mode tajam), jauh di atas ambang 0,12 dan hasil upscale (0,04–0,07); ketajaman lebar-480 naik 414 → 867 dengan mode tajam (median acuan 865); `--props=props_sharp.json` terbaca; perbaikan tekstur HD terlihat di crop 1:1. Catatan: grain menaikkan `hf_ratio`, jadi R6 paling jujur diukur pada mode tajam; ini baru satu frame dari satu adegan.
- **Cara render still di sandbox ini:** `npx remotion still src/index.ts Video out/x.png --frame=60 --props=props_sharp.json --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell --gl=swangle` (30–40 detik per still; `--gl=angle` dan `swiftshader` gagal membuat konteks WebGL). Render **video** penuh tidak layak di sini (CPU 1 inti, tiap panggilan dibatasi 300 detik): lakukan di komputer Anda.
- **Belum teruji:** render video MP4 penuh, flag `--image-format=png`, `--crf=16`, dan `check_output.py` pada MP4 hasil engine (termasuk R5 audio). Setelah render pertama Anda, jalankan `check_output.py` dan sesuaikan `THRESH` bila perlu.
