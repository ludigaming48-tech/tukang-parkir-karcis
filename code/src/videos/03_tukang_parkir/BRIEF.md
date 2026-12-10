# BRIEF video — Karcis di Kepala (tukang parkir tanpa karcis)

Status: **v1 — dalam pembangunan (F3 placeholder selesai, F4–F8 berjalan). Perintah L 10 Des 07:14: buat video di lane terisolasi ini; 07:17: render final via GitHub Actions repo public (bukan komputer L).** Naskah/BRIEF v0 dipakai sebagai dasar atas perintah "buat video" L.

| | |
|---|---|
| Judul kerja / versi | Karcis di Kepala / v0 |
| Tema | Kepercayaan pada juru parkir; ingatan lewat gambar konyol |
| Bahasa narasi | Indonesia |
| Durasi target | 123 kata → perkiraan 54 s (rentang 47–62 s pada 2,0–2,6 kata/detik); final dari Whisper (F3) |
| Keluarga gaya | **B** cut rapat: sekitar 24 shot, rata-rata 2,2–2,5 s; insert ECU 1–1,5 s; beberapa key kamera per shot |
| Hook (1 kalimat) | "Tukang parkir ini tak pernah kasih karcis, tapi motor tak pernah hilang." (12 kata) |
| Klaim → twist → callback | Klaim: tanpa karcis, tapi tak ada motor hilang. Twist: dinding pos penuh gambar konyol, tiap motor = satu cerita. Callback: "Karcisnya ada di kepala saya." |
| Cerita nyata atau fiksi? | **Fiksi** (tokoh, kejadian, angka). Konteks nyata di bagian "Cek fakta" |
| Persetujuan pengguna | ide ☑ (pilihan no. 1)  BRIEF ☐  naskah ☐ |

## Naskah (`script.txt`)

```
[hook]     Tukang parkir ini tak pernah kasih karcis, tapi motor tak pernah hilang.
[sarto]    Namanya Pak Sarto. Tiga puluh motor sehari, tanpa selembar kertas.
[complain] Pelanggan protes: "Mana karcisnya, Pak?" Jawabnya cuma: "Nggak perlu."
[boss]     Pemilik ruko curiga: uangnya pasti masuk kantong sendiri.
[count]    Ia hitung setoran. Tiga puluh motor, sembilan puluh ribu. Pas.
[test]     Lalu ia menyuruh Rudi pura-pura mencuri motor Bu Ratna.
[stop]     Pak Sarto langsung menahannya: "Itu motor Bu Ratna. Dia belum keluar."
[confused] Pemilik ruko bingung. Tak ada catatan di mana pun.
[wall]     Lalu ia lihat dinding pos. Penuh gambar konyol.
[draw]     Kelapa pakai helm kuning. Ayam naik motor. Satu gambar, satu pemilik.
[explain]  Pak Sarto tak menghafal plat. Ia menghafal cerita.
[ask]      Pemilik ruko pun minta karcis untuk motornya sendiri.
[end]      Pak Sarto tersenyum: "Motor Bapak? Karcisnya ada di kepala saya."
```

Struktur (`10_MODE_INDONESIA.md`): klaim (hook) → tokoh (sarto) → keluhan berantai (complain) → bukti yang meleset (count, test, stop) → penyelidik (boss, confused) → benda penyebab (wall) → penjelasan (draw, explain) → callback (ask, end).
Pemasangan–pembayaran: motor Bu Ratna (helm kuning + kelapa di gantungan) terlihat jelas di `[test]` dan `[stop]`; gambar "kelapa pakai helm kuning" di `[draw]` adalah miliknya.

## Cek fakta dan orisinalitas (aspek 21)

**Fakta dunia nyata di sekitar cerita** (dari pencarian web, bukan dari isi cerita):
- Dishub mengimbau jukir wajib memberi karcis sebagai bukti pembayaran dan masyarakat menolak membayar bila tidak diberi (Dishub Kudus, data per 16 Juni 2025; salinan di jateng.bpk.go.id, "CB Juni 97").
- Jukir tanpa karcis sering dianggap tidak resmi oleh Dishub (mojok.co, "Memberantas premanisme berkedok juru parkir…"); detik.com (8 Jan 2026) menyebut petugas sah lengkap dengan identitas, seragam, dan karcis retribusi.
- Hukumonline: parkir adalah perjanjian penitipan barang; kehilangan kendaraan menjadi tanggung jawab pengelola parkir, dan tulisan "tidak bertanggung jawab atas kehilangan" adalah klausula baku yang tidak sah.
- Konsekuensi untuk cerita: premis "tanpa karcis" **bukan contoh yang patut ditiru**. Karena itu cerita ditandai fiksi, lokasinya parkir ruko swasta, dan penutup ("karcisnya di kepala") dibuat sebagai lelucon, bukan saran.
- **Keputusan Anda:** usul saya tambahkan satu baris di deskripsi video: "Cerita fiksi. Di dunia nyata, minta karcis resmi." (Bukan di caption video.)

**Angka dalam naskah:** 30 motor × Rp3.000 = Rp90.000 (benar secara hitungan; angka fiksi).

**Cek short serupa:** 3 pencarian web (tukang parkir tanpa karcis motor tidak hilang; short animasi jukir hafal motor tanpa karcis; jukir hafal ratusan motor viral) hanya menemukan artikel dan berita, **tidak menemukan video dengan cerita yang sama**. Alat pencarian saya tidak menjangkau isi YouTube/TikTok/Instagram, jadi **Anda perlu mencari manual** (kata kunci: "tukang parkir tanpa karcis", "jukir hafal motor", "parking attendant no ticket memory") sebelum unggah.

**Beda dengan acuan `parkir` (agar bukan tiruan):**

| | acuan `parkir` | video ini |
|---|---|---|
| mekanisme | gulungan karcis bernomor urut; orang bayar parkir tanpa membawa motor | tanpa karcis; ingatan lewat gambar konyol |
| tokoh utama | jukir topi biru + rompi oranye + tali pengenal | Pak Sarto: caping, kaus bata, sarung kotak hijau tua, handuk di bahu |
| tempat | bilik kayu papan "PARKIR Rp2.000", "TOKO HARIAN", malam berlampu | dingklik + meja + dinding gambar, tanpa papan tarif, "TOKO BANGUNAN SUMBER REJEKI", sore keemasan |
| tarif | Rp2.000 | Rp3.000 |
| twist | angka karcis | karcis di kepala |

## Sembilan belas aspek

| # | aspek | keputusan untuk video ini | alasan bila menyimpang |
|---|---|---|---|
| 1 | Resolusi | 1080×1920, 9:16, 30 fps, h264 yuv420p; render akhir mode tajam; `check_output.py` R1–R7 | – |
| 2 | Gerak kamera | push-in pelan mendarat di kata benda; arc pendek di dua-shot; pull-back untuk reveal dinding; tanpa whip; kamera bergerak ≥ 50 % waktu | – |
| 3 | Pola kamera | WS jalan → MS Sarto → ECU benda (tangan kosong, kaleng, gambar) → pull-back reveal dinding → bingkai hook diulang di akhir (callback) | – |
| 4 | Suara | satu narator pria, santai tapi cepat, 2,3 kata/detik, −14 LUFS; bed gitar akustik ringan berhenti hanya di detik terakhir; SFX: kertas, uang logam di kaleng, "pop" tiap gambar muncul, tuk di pelipis. Musik dan suara harus **berlisensi** (sumber: diisi Anda) | – |
| 5 | Caption / teks | putih tebal + outline hitam, 1–3 kata, pusat 70 % tinggi; **putih saja** (engine belum punya kuning). Teks di dunia: papan "TOKO BANGUNAN SUMBER REJEKI", label kaleng "SETORAN" + "Rp90.000"; dinding gambar tanpa tulisan | kuning belum ada di engine |
| 6 | Warna | sore keemasan (`golden`): jingga hangat + bayangan panjang biru-ungu; hijau pohon; biru tua kemeja pemilik; aksen kuning (helm Bu Ratna, kelapa hijau-kuning). Dinding gambar paling terang di pos | – |
| 7 | Karakter | `sarto` (baru), `koordinator` (pemilik ruko), `ratna`, `rudi`, `pelanggan` | – |
| 8 | Kostum | Sarto: caping jerami, kaus oblong bata, sarung kotak hijau tua, handuk putih di bahu, sandal jepit. Lainnya memakai kostum kit | berbeda dari acuan (topi biru + rompi oranye) |
| 9 | Aksi karakter | Sarto: telapak terbuka (`shrug`), tangan menahan (`point`/`push`), mengetuk pelipis (`point`); pemilik: `cross` (curiga), menghitung uang (`talk` + prop), `point`; Rudi: `walk` pelan + miring; **opsional: aksi baru `sneak`** | rig belum punya mengendap-endap |
| 10 | Latar tempat | satu lokasi: jalan depan ruko dari `KampungWorld` (jalan + bangunan dengan papan diganti) + pos parkir baru; sore keemasan | – |
| 11 | Efek | berkas cahaya sore menembus jendela pos ke dinding gambar; "pop" kecil saat tiap gambar muncul; tetes keringat Rudi; tanda tanya di atas pemilik; **tanpa DOF dan tanpa whip blur** | mode tajam |
| 12 | Ekspresi wajah | Sarto `smug`→`neutral`→`proud`; pelanggan `angry`; pemilik `smirk` (yakin curang)→`surprised`→`worried`→`shock`→`happy`; Rudi `smirk`→`worried`; Bu Ratna `happy` | – |
| 13 | Karakter tambahan | ya: `sarto` — `LOOKS` + `SHAPES` di `chars/charparts.ts` **dan** `chars_full/charparts.ts`; kepala bola agak lonjong, alis tebal, tanpa kumis (agar beda dari montir/koordinator) | – |
| 14 | Adegan per shot | tabel di bawah (24 shot) | – |
| 15 | Properti | benda utama: **dinding gambar** (tekstur HD, 7–8 gambar konyol: kelapa berhelm kuning, ayam naik motor, pisang berhelm, sandal terbang, ikan bersepeda, kucing berdasi, dst.). Pendukung: kaleng setoran + uang, karcis kertas (di tangan pelanggan), kunci motor gantungan beruang, helm kuning + kelapa di gantungan motor Bu Ratna, dingklik, meja pos, 10–12 motor (`Scooter`) berbagai warna | – |
| 16 | Komposisi | wajah di atas 60 % tinggi layar, bagian 62–78 % kosong untuk caption; subjek di tengah; benda utama besar saat ECU; jarak aman tepi (cek ukuran di platform tujuan) | – |
| 17 | Visual HD, tanpa blur | `--props=props_sharp.json` (tanpa DOF, tanpa grain), `--image-format=png`, `--crf=16`; tekstur HD v2.2 (`TEX_SCALE 2`) | – |
| 18 | Ritme cut | 24 shot / 54 s ≈ 2,25 s rata-rata; hook berganti gambar 3 kali di 5 detik pertama; insert ECU 1–1,5 s; tanpa dissolve (engine belum punya) | dissolve belum ada |
| 19 | Grafik HD, tanpa blur | caption = teks; dinding gambar 2.048 px atau lebih (naikkan skala bila lembut di ECU); label kaleng dan papan toko di kanvas HD | – |

## Aspek tambahan (20–27)

| # | aspek | keputusan |
|---|---|---|
| 20 | Hook | kontradiksi dalam 12 kata; gambar berganti 3 kali sebelum detik ke-5 |
| 21 | Fakta & orisinalitas | bagian "Cek fakta" di atas |
| 22 | Panjang & kecepatan | 123 kata, 2,3 kata/detik, perkiraan 54 s |
| 23 | Struktur cerita | seperti dipetakan di bawah naskah |
| 24 | Penutup | berakhir 0,1–0,5 s setelah "kepala saya"; bingkai sama dengan hook; tanpa "subscribe" |
| 25 | Bahasa & angka | lisan; "Rp90.000" ditulis `fmtRp(90000)`; kata "nggak", "kasih" |
| 26 | Legal | tanpa merek asli; nama toko, tokoh, dan tempat fiksi; musik/SFX berlisensi; catatan fiksi di deskripsi |
| 27 | Versi & arsip | v0 = draf ini; simpan tiap versi render |

## Tabel shot (aspek 14) — waktu = perkiraan; final dari Whisper

| # | detik | narasi | siapa di mana | aksi · ekspresi | kamera | sisipan / efek |
|---|---|---|---|---|---|---|
| 1 | 0,0–3,4 | Tukang parkir ini tak pernah kasih karcis, | Sarto duduk di dingklik depan pos | tangan terlipat, telapak terbuka (menolak) · `smug` | MS sudut rendah, push pelan → ECU telapak tangan kosong di "karcis" | cahaya sore dari kiri |
| 2 | 3,4–5,1 | tapi motor tak pernah hilang. | jalan depan ruko | – | WS, pull-back + sedikit naik | 10 motor berderet rapi, bayangan panjang |
| 3 | 5,3–7,3 | Namanya Pak Sarto. | Sarto | tersenyum tipis · `neutral` | MS, arc pendek | – |
| 4 | 7,3–9,5 | Tiga puluh motor sehari, tanpa selembar kertas. | deretan motor; meja pos | – | WS menyapu → ECU laci/meja kosong di "selembar kertas" | – |
| 5 | 9,7–11,6 | Pelanggan protes: | pelanggan (dress biru) di depan pos | menunjuk, menghentak · `angry` | MCU, push | – |
| 6 | 11,6–13,5 | "Mana karcisnya, Pak?" Jawabnya cuma: "Nggak perlu." | pelanggan & Sarto | Sarto mengangkat bahu · `smug` | dua-shot MS, arc | karcis kertas di tangan pelanggan |
| 7 | 13,6–15,3 | Pemilik ruko curiga: | pemilik di depan toko | `cross` · `smirk` | MS, push | papan toko terbaca |
| 8 | 15,3–17,0 | uangnya pasti masuk kantong sendiri. | Sarto (kantong sarung) | – | ECU kantong sarung / kaleng di meja | – |
| 9 | 17,2–19,0 | Ia hitung setoran. | pemilik di meja pos | menghitung uang dari kaleng · `neutral` | CU tangan, push | uang logam: SFX |
| 10 | 19,0–20,4 | Tiga puluh motor, sembilan puluh ribu. | – | – | ECU kaleng + label "Rp90.000" | – |
| 11 | 20,4–21,5 | Pas. | pemilik | `surprised` | MCU, push cepat pendek | tanda tanya kecil |
| 12 | 21,6–23,5 | Lalu ia menyuruh Rudi | pemilik & Rudi | berbisik, menunjuk · `smirk` | dua-shot MS | – |
| 13 | 23,5–25,4 | pura-pura mencuri motor Bu Ratna. | Rudi menuju motor Bu Ratna | `walk` pelan, miring · `smirk` | WS rendah, kamera mengikuti | helm kuning + kelapa di gantungan jelas terlihat |
| 14 | 25,6–28,4 | Pak Sarto langsung menahannya: | Sarto bangkit, tangan di bahu Rudi | `push`/`point` · `angry` | CU Sarto → ECU tangan di bahu | – |
| 15 | 28,4–30,3 | "Itu motor Bu Ratna. Dia belum keluar." | Sarto, Rudi, motor; Bu Ratna di jendela toko | menunjuk · Rudi `worried` | MS arc → insert CU Bu Ratna di jendela (0,8 s) | tetes keringat Rudi |
| 16 | 30,4–32,3 | Pemilik ruko bingung. | pemilik | menggaruk kepala · `worried` | CU | – |
| 17 | 32,3–34,2 | Tak ada catatan di mana pun. | meja pos | – | ECU meja kosong, pan | – |
| 18 | 34,4–36,0 | Lalu ia lihat dinding pos. | pemilik menoleh | `point` · `surprised` | MS, push | berkas cahaya sore dari jendela |
| 19 | 36,0–37,8 | Penuh gambar konyol. | dinding pos | – | WS dinding, pull-back reveal | semua gambar terbaca |
| 20 | 37,9–42,6 | Kelapa pakai helm kuning. Ayam naik motor. Satu gambar, satu pemilik. | dinding; Bu Ratna keluar menuju motornya | – | ECU gambar kelapa → ECU gambar ayam → dua-shot gambar ↔ Bu Ratna | "pop" tiap gambar |
| 21 | 42,8–46,2 | Pak Sarto tak menghafal plat. Ia menghafal cerita. | Sarto | mengetuk pelipis · `smug` | MS push → CU | ikon gambar kecil melayang di sekitar kepala |
| 22 | 46,3–48,0 | Pemilik ruko pun minta karcis | pemilik di samping motornya | – · `happy` | MS | kunci gantungan beruang |
| 23 | 48,0–49,7 | untuk motornya sendiri. | pemilik | tangan menengadah | ECU tangan | – |
| 24 | 49,9–54,1 | Pak Sarto tersenyum: "Motor Bapak? Karcisnya ada di kepala saya." | Sarto di bingkai hook | menunjuk kepala · `proud` | MCU → CU push; bingkai = shot 1 | – |

## Yang harus dibangun (setelah naskah disetujui)

1. **Karakter `sarto`** (aspek 13), Lite + Full, uji still tiap ekspresi.
2. **Set:** salin `01_example` ke folder ini; `KampungWorld` dengan papan toko diganti; 10–12 `Scooter` di sisi jalan + `solids`; **`PosParkir`** baru (dingklik, meja, kaleng, jendela, dinding gambar HD); aksesori motor Bu Ratna (helm kuning + kelapa); karcis kertas kecil.
3. **Dinding gambar:** 7–8 gambar dilukis di kanvas (gaya ink), tekstur ≥ 2.048 px.
4. **Suara:** rekam/buat suara (saya tidak bisa membuat audio di sini) → normalkan −14 LUFS → Whisper `--language id` → `timeline.py`.
5. **Gates dengan kode** sebelum render; render Full HD di komputer Anda; `check_output.py`.

## Gerbang

- ☑ F0 ide dipilih (no. 1), fakta dicek, short serupa dicari (web, belum platform video)
- ☑ F1 keluarga gaya B + durasi + gaya caption (putih)
- ☐ F2 naskah disetujui pengguna
- ☐ F3 suara −14 LUFS, timeline dibuat
- ☐ F4 cast + kostum + `sarto`
- ☐ F5 set + properti
- ☐ F6 tabel shot + takes
- ☐ F7 dibangun dari `01_example`
- ☐ F8 `gates` hard = 0 (jangan render sebelum ini)
- ☐ F9 render Full HD mode tajam; `check_output.py` R1–R7 lolos
- ☐ F10 seluruh video ditonton lewat contact sheet; pengguna menilai

## Log versi

| versi | tanggal | perubahan | hasil `gates` / `check_output` | catatan pengguna |
|---|---|---|---|---|
| v0 | 2026-12-09 | naskah + BRIEF draf | belum ada | menunggu |

---

## Audit 19 poin (10 Des 2026, sebelum build — bandingkan BRIEF v0 vs dokumen 11)

| # | aspek | putusan | catatan |
|---|---|---|---|
| 1 | Resolusi | LOLOS (rencana) | Video 1080×1920/30fps/h264 yuv420p; render GH Actions mode tajam `--crf=16 --image-format=png --props=props_sharp.json`; cek `check_output.py` R1–R7. Preview 540×960 bukan deliverable. |
| 2 | Gerak kamera | LOLOS (rencana) | Push-in pelan mendarat di kata benda; arc hanya dua-shot; pull-back reveal dinding (shot 19); tanpa whip. Target bergerak ≥50% waktu (di atas batas B ≥40%). |
| 3 | Pola kamera | LOLOS | WS → MS → ECU benda → pull-back reveal → callback bingkai hook (shot 24 = shot 1). Keluarga B murni, 24 shot. |
| 4 | Suara | BELUM — placeholder | Belum ada suara asli. Timeline F3 = estimasi 2,23 kata/dtk (55,54 dtk, 123 kata) — dalam rentang 2,0–2,6. Target: narator pria −14 LUFS, bed gitar akustik, SFX kertas/logam/pop/tuk. Final dari Whisper setelah suara nyata; R5 belum bisa dicek. |
| 5 | Caption | LOLOS dengan batas engine | Putih tebal + outline hitam, 1–3 kata, pusat 70%. **Kuning kata kunci TIDAK BISA** — engine `Caption` di Video.tsx hanya putih (dokumen 11 bag. 6). Dipilih putih saja, bukan penyimpangan diam-diam. Teks dunia: papan toko, label kaleng SETORAN Rp90.000, dinding tanpa tulisan. |
| 6 | Warna | LOLOS | Sore keemasan: jingga hangat + bayangan panjang biru-ungu + hijau pohon + biru tua kemeja pemilik; aksen kuning helm. Dinding gambar paling terang di pos. Beda dari palet siang cerah ojol (02) dan malam SPBU. |
| 7 | Karakter | LOLOS (dengan koreksi) | 5 peran bernama + deret motor sebagai "kerumunan" benda. KOREKSI dari v0: id `rudi/ratna/pelanggan/koordinator` di v0 = id yang SUDAH dipakai 02 dengan kostum ojol — diganti id baru `pk_sarto/pk_pemilik/pk_ratna/pk_rudi/pk_pelanggan` (lihat tabel variasi di bawah). Siluet: Sarto lonjong+caping, pemilik kotak+suit coklat, Ratna teal, Rudi cap biru, pelanggan ungu+kacamata. |
| 8 | Kostum | LOLOS dengan batas engine | Sarto: caping jerami + kaus bata + sarung kotak hijau tua + handuk putih + sandal. **Batas engine:** `Look` tidak punya field sarung/handuk/caping — caping ditambah sebagai `HatKind` baru di engine (Lite+Full); sarung = warna `pants`, handuk = warna `second` (pendekatan, bukan kain terpisah). Maks 3 warna/kostum terpenuhi. Tanpa merek; beda dari acuan parkir (topi biru+rompi oranye). |
| 9 | Aksi | LOLOS dengan batas engine | Satu aksi utama/shot dari rig yang ada (idle/walk/talk/point/cross/shrug/present/push). **Aksi baru `sneak` di v0 TIDAK dibuat** — Rudi pura-pura mencuri = `walk` pelan + miring (cukup; sneak butuh rig baru, di luar scope v1). Maks 2 tokoh beraksi/shot. |
| 10 | Latar | LOLOS | Satu lokasi: jalan depan ruko dari KampungWorld (papan diganti) + PosParkir BARU. Bukan set ojol apa adanya: warung→toko bangunan, bengkel→ruko, tambah pos/dinding/meja/dingklik. Tabrakan didaftarkan di solids.ts. |
| 11 | Efek | LOLOS | Satu efek/beat di momen kunci: berkas cahaya sore ke dinding, "pop" tiap gambar, tetes keringat Rudi, tanda tanya pemilik. Tanpa DOF/whip blur (mode tajam). |
| 12 | Ekspresi | LOLOS | Beat→ekspresi di tabel shot; Sarto smug→neutral→proud; pemilik smirk→surprised→worried→shock→happy; Rudi smirk→worried. ≥1 perubahan/shot berwajah. |
| 13 | Karakter tambahan | LOLOS | 5 karakter baru (pk_*) di LOOKS+SHAPES Lite dan Full; cek siluet vs 02 di tabel variasi. Still tiap karakter = still kunci F9. |
| 14 | Adegan/shot | LOLOS (angka diperbarui) | 24 shot dari 13 beat naskah (dipecah di kata, timeline 24 shot: hook/hook2, sarto/sarto2, complain/complain2, boss/boss2, count/count2/pas, test/test2, stop/stop2, confused/confused2, wall/wall2, draw, explain, ask/ask2, end). Tiap benda disebut tampil saat diucapkan (ECU kaleng/dinding/helm). Shot terpendek "Pas." 0,48 dtk — di bawah 1 dtk seperti 10 shot SPBU, diterima. |
| 15 | Properti | LOLOS | Benda utama: dinding gambar (HD ≥2048px, 8 gambar). Pendukung: kaleng SETORAN, karcis kertas, kunci gantungan beruang, helm kuning+kelapa, dingklik, meja, 10 motor. |
| 16 | Komposisi | LOLOS (rencana) | Subjek tengah, wajah di atas 60%, area 62–78% kosong untuk caption; ECU benda besar. Dicek gates (EDGE/OFFC/SIZE/FEET/HEADROOM/CAPT). |
| 17 | HD tanpa blur | LOLOS (rencana) | Mode tajam nolens+nonoise, PNG, CRF 16. Dicek R6 hf_ratio ≥0,12 + still 1:1. |
| 18 | Ritme cut | LOLOS | 24 shot / 55,54 dtk ≈ 2,31 dtk rata-rata (rentang B 1,8–4,5). Hook berganti gambar 3× dalam 5 dtk pertama. **Tanpa dissolve** — engine belum punya (dokumen 11 bag. 6); cut keras saja. |
| 19 | Grafik HD | LOLOS (rencana) | Caption = teks. Dinding gambar kanvas 2048×1200 (hdCanvas, TEX_SCALE 2); bila ECU masih lembut → naikkan ke skala 4 untuk tekstur itu. Cek still ECU 1:1. |

**Yang belum bisa dipenuhi engine (jujur, bukan disembunyikan):** caption kuning (aspek 5), dissolve (aspek 18), aksi `sneak` (aspek 9), sarung/handuk sebagai kain terpisah (aspek 8), gerbang tekstur HD otomatis (aspek 19 — cek manual via still).

## Tabel variasi — apa yang baru vs apa yang dipakai ulang (hanya engine)

| unsur | 01_example (1930-an) | 02_ojol_telat (siang kampung) | 03 ini (sore keemasan) — BARU |
|---|---|---|---|
| Tokoh utama | youngman/grandma | rudi ojol (topi kuning, rompi ungu) | **pk_sarto: caping jerami, kaus bata, sarung hijau tua, handuk putih** — topi caping = HatKind baru |
| Penyelidik | — | koordinator (suit biru #2a5f9a, kumis) | **pk_pemilik: suit coklat tanah #6b3a2a, tanpa kumis, tanpa topi** |
| Perempuan | grandma ungu | ratna (dress pink #e0507a, sanggul, apron) | **pk_ratna: dress teal #2a9a8c, tanpa apron** |
| Anak muda | youngman | rudi (cap kuning + rompi ungu) | **pk_rudi: cap biru #3a7fd0 + vest biru — peran beda (pencuri pura-pura), bukan ojol** |
| Pelanggan | — | pelanggan (dress biru #3a7fd0, kacamata) | **pk_pelanggan: dress ungu #7a3aa8, kacamata** |
| Set | downtown 1930-an + toko | KampungWorld warung kopi + bengkel, siang | **KampungWorld papan diganti (TOKO BANGUNAN / SUMBER REJEKI) + PosParkir baru + dinding gambar; sore keemasan** |
| Benda utama | kereta belanja | gauge bensin | **dinding gambar (8 gambar konyol = memori visual)** |
| Warna | oranye/teal/krem 1930-an | siang cerah, hijau jenuh + langit biru | **sore keemasan: jingga #e8662a / ungu-biru bayangan / hijau pohon / aksen kuning #f2c230** |
| Suara/ritme | 5 dtk contoh | 46,8 dtk, 12 shot | **55,54 dtk, 24 shot, 2,31 dtk/shot** |
| Dipakai ulang (hanya engine) | — | — | rig/charparts dasar, kamera `K()`, gates, KampungWorld Ground/jalan, Scooter, lookToon, hdCanvas, Caption putih, Video.tsx |

## Aspek tambahan (28–30)

| # | aspek | aturan | cek |
|---|---|---|---|
| 28 | Dinding gambar sebagai memori visual | Tiap gambar di dinding = satu pemilik motor, tanpa teks; 8 gambar, tiap gambar terbaca utuh dalam ECU 1–1,5 dtk; gambar "kelapa berhelm kuning" HARUS sama persis dengan helm kuning + kelapa di motor Bu Ratna (pemasangan–pembayaran); gambar tidak boleh duplikat antar kotak | still ECU shot 20 (frame ~1200) dilihat 1:1; gates tidak menutup dinding (OCCL) |
| 29 | Aturan karcis / kepercayaan (fiksi, bukan anjuran) | Premis "tanpa karcis" adalah fiksi dan BUKAN contoh patut ditiru (Dishub: jukir wajib beri karcis; parkir = penitipan, pengelola tanggung jawab kehilangan); video tidak boleh mengajarkan penonton menolak karcis; deskripsi unggahan WAJIB berisi "Cerita fiksi. Di dunia nyata, minta karcis resmi." | mata di BRIEF + cek sebelum unggah (bukan di caption video) |
| 30 | Sore keemasan sebagai penanda waktu | Seluruh video di satu waktu: sore keemasan (`golden`); cahaya datang dari kiri-barat, bayangan panjang ke kanan-timur di semua shot luar; dinding gambar paling terang di pos karena berkas cahaya jendela; TIDAK ada shot siang/malam yang merusak kontinuitas waktu | still shot 1 vs shot 19 vs shot 24: arah bayangan sama; TOD `golden` di look.ts |
| 31 | Deret motor sebagai bukti, bukan hiasan | 10 motor berderet rapi di shot 2 membuktikan klaim "motor tak pernah hilang" secara visual; tiap motor warna berbeda, tidak ada yang tumpang tindih; motor Bu Ratna (kuning/oranye + helm kuning + kelapa) selalu di posisi yang sama (x=4, z=14.6) di semua shot yang menampilkannya | still shot 2: hitung 10 motor; still shot 13/15: motor Bu Ratna di x=4 |

## Gerbang (update 10 Des)

- ☑ F0 ide dipilih (no. 1), fakta dicek, short serupa dicari (web, belum platform video)
- ☑ F1 keluarga gaya B + durasi + gaya caption (putih)
- ☑ F2 naskah dipakai atas perintah L "buat video" (10 Des 07:14)
- ◐ F3 timeline placeholder 55,54 dtk (estimate_timeline.py, 2,23 kata/dtk) — VOICE_PLACEHOLDER, final dari Whisper setelah suara nyata
- ☐ F4 cast + kostum + 5 karakter pk_* (berjalan)
- ☐ F5 set + properti (berjalan)
- ☐ F6 tabel shot + takes 24 shot (berjalan)
- ☐ F7 dibangun dari `01_example` (berjalan)
- ☐ F8 `gates` hard = 0 (belum)
- ☐ F9 render Full HD mode tajam via GitHub Actions repo public; `check_output.py` R1–R7 lolos (perintah L 10 Des 07:17 — BUKAN komputer L)
- ☐ F10 contact sheet seluruh video; pengguna menilai

## Log versi

| versi | tanggal | perubahan | hasil `gates` / `check_output` | catatan pengguna |
|---|---|---|---|---|
| v0 | 2026-12-09 | naskah + BRIEF draf | belum ada | menunggu |
| v1 | 2026-12-10 | audit 19 poin + aspek 28–31 + tabel variasi; timeline placeholder 55,54 dtk; build F4–F7 dimulai | belum ada | perintah L: buat video, lane terisolasi; render via GH Actions public |
