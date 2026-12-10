# VISUALISASI — 03_tukang_parkir "Karcis di Kepala" (v1, 10 Des 2026)

Gerbang sebelum build kode adegan. Semua yang di sini harus terlihat di still/render; bila still membuktikan lain, ubah VISUALISASI dulu, baru kode.

## 1. Palet (sore keemasan — beda dari siang cerah 02 dan 1930-an 01)

| peran | warna | kode |
|---|---|---|
| Jingga sore (cahaya utama) | oranye hangat | `#e8662a` |
| Langit sore | biru-ungu senja | `#7a6ab8` |
| Daun / pohon | hijau tua | `#2a7a4a` |
| Bayangan panjang | biru-ungu gelap | `#3a3f6b` |
| Aksen (helm, kaleng, kuning) | kuning | `#f2c230` |
| Dinding gambar | krem terang (paling terang di pos) | `#f7ecd2` |
| Kayu pos/meja | coklat kayu | `#8a5a32` |
| Aspal jalan | abu-ungu | `#5e606e` |

3 warna utama: jingga `#e8662a` + biru-ungu `#3a3f6b` + hijau `#2a7a4a`. 1 aksen: kuning `#f2c230`.
Waktu: `golden` sepanjang video (aspek 30). Cahaya dari kiri (barat), bayangan panjang ke kanan (timur) di semua shot luar.

## 2. Karakter — siluet + kostum (semua id baru `pk_*`, bukan daur ulang 02)

Kepala semua: bola putih/krem gaya kit, outline gelap. Pembeda = topi + warna + bentuk kepala.

| id / peran | siluet kepala | penutup kepala | kostum (≤3 warna) | pembeda vs 02 |
|---|---|---|---|---|
| `pk_sarto` Pak Sarto | lonjong (w1.04 h0.97, jaw 0.06, sq 2.15), alis tebal | **caping jerami lebar** `#d8b96a` (HatKind baru, kerucut pipih + anyaman radial) | kaus oblong bata `#b8402a`, sarung kotak hijau tua `#1f4d3a`, handuk putih `#f4ead6` di bahu, sandal `#3a2620` | 02 tidak punya caping/sarung; tokoh utama baru total |
| `pk_pemilik` pemilik ruko | kotak (w1.02 h0.98, jaw 0.08, sq 2.25) | tanpa topi, rambut part hitam | suit coklat tanah `#6b3a2a`, kemeja krem `#f4ead6`, celana `#3a2a22`, tanpa kumis | 02 koordinator: suit biru `#2a5f9a` + kumis — beda warna + tanpa kumis |
| `pk_ratna` Bu Ratna | bulat hangat (w1.04 h0.96, sq 2.0) | sanggul, tanpa topi | dress teal `#2a9a8c`, second `#e8f5f0`, aksen kuning `#f2c230`, tanpa apron | 02 ratna: dress pink `#e0507a` + apron — beda warna + tanpa apron |
| `pk_rudi` Rudi | bola ceria (w0.99 h1.0, tilt 0.12) | cap biru `#3a7fd0` | vest biru `#3a7fd0`, krem `#f7e9c8`, celana `#2c3449` | 02 rudi: cap kuning + rompi ungu, peran ojol — ini cap/vest biru, peran pencuri pura-pura |
| `pk_pelanggan` pelanggan | lonjong tak sabar (w0.99 h1.0, tilt -0.1) | rambut wave, kacamata | dress ungu `#7a3aa8`, second `#e8f0ff`, aksen kuning | 02 pelanggan: dress biru `#3a7fd0` — beda warna utama |

Ekspresi per tokoh (dari tabel shot): Sarto smug → neutral → angry → smug → proud; pemilik smirk → neutral → surprised → smirk → worried → surprised → happy; Rudi smirk → worried; Ratna happy; pelanggan angry.

## 3. Denah set — PosParkir (satu lokasi, koordinat dunia kit: x kanan, z ke kamera)

```
z=2.0 ── pintu toko (Bu Ratna muncul shot 15) ── x -1.5
z=3.2 ── dinding belakang pos (dinding gambar di sisi dalam, menghadap +z)
z=3.4 ── DINDING GAMBAR (plane 3.4 × 2.0, pusat x=0, y=1.5) — paling terang
z=4.2 ── meja pos (x 0.7–1.7) + kaleng SETORAN + karcis kertas di atasnya
z=5.0 ── dingklik Sarto (x -0.5) — Sarto duduk/berdiri di sini
z=6   ── trotoar
z=12–21 ── jalan aspal; DERET MOTOR z=14.6, x -8..+8 (10 motor)
           motor Bu Ratna: x=4, warna #e8a02a, helm kuning + kelapa hijau di atasnya
x=-24 ── TOKO BANGUNAN (warung kit, papan diganti)
x=+21 ── SUMBER REJEKI (bengkel kit, papan diganti, bg #6b3a2a)
```

Jendela pos: dinding samping kanan pos (x=2), berkas cahaya sore masuk dari kiri-barat ke dinding gambar (SHAFTS [[0,4]]).
Papan: "TOKO BANGUNAN" (x -24), "SUMBER REJEKI" (x +21), label kaleng "SETORAN" + "Rp90.000".

## 4. Dinding gambar — 8 gambar (aspek 28, tanpa teks, kanvas HD 2048×1200)

Kotak 2 baris × 4 kolom, latar krem `#f7ecd2`, tiap gambar gaya ink tebal:

| # | gambar | pemilik | warna kunci |
|---|---|---|---|
| 1 | Kelapa pakai helm kuning | Bu Ratna | kuning `#f2c230` + hijau kelapa |
| 2 | Ayam naik motor | (pemilik motor merah) | merah + oranye |
| 3 | Pisang berhelm | (pemilik motor hijau) | kuning pisang |
| 4 | Sandal terbang | (pemilik motor biru) | biru |
| 5 | Ikan bersepeda | (pemilik motor teal) | teal |
| 6 | Kucing berdasi | (pemilik motor ungu) | ungu |
| 7 | Bebek pakai kacamata | (pemilik motor coklat) | coklat |
| 8 | Sapi naik sepeda | (pemilik motor pink) | pink |

Gambar #1 HARUS sama persis dengan motor Bu Ratna (helm kuning + kelapa) — pemasangan di shot 13/15, pembayaran di shot 20.

## 5. Visual per-shot (24 shot, 55,54 dtk, rata-rata 2,31 dtk)

| # | shot (detik) | framing | yang terlihat |
|---|---|---|---|
| 1 | hook 0,15–2,74 | MS sudut rendah, push → ECU telapak kosong | Sarto di dingklik, telapak terbuka, smug; cahaya sore kiri |
| 2 | hook2 2,74–4,74 | WS pull-back, naik sedikit | 10 motor berderet rapi, bayangan panjang |
| 3 | sarto 4,74–6,17 | MS arc pendek | Sarto, senyum tipis, neutral; caping terbaca |
| 4 | sarto2 6,17–9,63 | WS menyapu → ECU meja kosong | Deret motor + meja pos kosong (tanpa kertas) |
| 5 | complain 9,63–10,71 | MCU push | Pelanggan menunjuk, angry |
| 6 | complain2 10,71–14,24 | dua-shot MS arc | Pelanggan + Sarto angkat bahu smug; karcis kertas di tangan pelanggan |
| 7 | boss 14,24–15,89 | MS push | Pemilik di depan toko, cross, smirk; papan terbaca |
| 8 | boss2 15,89–18,26 | ECU kantong/kaleng | Kantong sarung Sarto / kaleng di meja |
| 9 | count 18,26–19,69 | CU tangan push | Pemilik menghitung uang dari kaleng, neutral; SFX logam |
| 10 | count2 19,69–22,59 | ECU kaleng + label | Label "Rp90.000" terbaca |
| 11 | pas 22,59–23,07 | MCU push cepat | Pemilik surprised; tanda tanya kecil |
| 12 | test 23,07–24,59 | dua-shot MS | Pemilik berbisik + menunjuk Rudi, smirk |
| 13 | test2 24,59–27,15 | WS rendah, ikut kamera | Rudi walk pelan ke motor Bu Ratna (x=4); helm kuning + kelapa jelas |
| 14 | stop 27,15–28,99 | CU Sarto → ECU tangan di bahu | Sarto bangkit, tangan di bahu Rudi, angry |
| 15 | stop2 28,99–31,85 | MS arc → insert CU Bu Ratna 0,8 dtk | Sarto menunjuk, Rudi worried + tetes keringat; Bu Ratna di pintu toko, happy |
| 16 | confused 31,85–33,47 | CU | Pemilik garuk kepala, worried |
| 17 | confused2 33,47–35,66 | ECU meja kosong, pan | Meja pos kosong — tak ada catatan |
| 18 | wall 35,66–37,47 | MS push | Pemilik menoleh + point, surprised; berkas cahaya dari jendela |
| 19 | wall2 37,47–38,90 | WS dinding, pull-back reveal | Dinding gambar penuh, semua gambar terbaca; paling terang |
| 20 | draw 38,90–43,90 | ECU kelapa → ECU ayam → dua-shot gambar↔Ratna | Gambar kelapa berhelm kuning, gambar ayam; "pop" tiap gambar; Bu Ratna menuju motornya |
| 21 | explain 43,90–47,33 | MS push → CU | Sarto ketuk pelipis (point), smug; ikon gambar kecil di sekitar kepala |
| 22 | ask 47,33–49,22 | MS | Pemilik di samping motornya, happy; kunci gantungan beruang |
| 23 | ask2 49,22–51,03 | ECU tangan | Tangan pemilik menengadah |
| 24 | end 51,03–55,54 | MCU → CU push, bingkai = shot 1 | Sarto menunjuk kepala, proud; "Karcisnya ada di kepala saya." |

Caption di semua shot: putih tebal + outline hitam, 1–3 kata, pusat 70% tinggi; area 62–78% kosong untuk caption (wajah di atas 60%).
