# Panduan Audio Studio & Spesifikasi BGM / SFX (`AUDIO_GUIDE.md`)

> **Status Saat Ini:** Berkas audio di dalam `public/audio/` dihasilkan oleh skrip synthesizer berlapis `scripts/generate-fallback-audio.mjs` (**bersifat sementara / fallback DSP**) agar pratinjau dan uji render tidak bisu. Ganti dengan berkas audio studio bebas hak cipta mengikuti panduan di bawah ini untuk hasil rilis publik terbaik.

---

## 1. Struktur Folder `public/audio/`

```text
promo-video/public/audio/
├── bgm.mp3               # Musik latar utama (30 detik, fade-in 0.5s & fade-out 1.5s otomatis)
├── bgm-placeholder.wav   # Arsip master WAV dari generator fallback DSP
├── vo.mp3                # (Opsional) Rekaman Voice Over pemilik proyek (30 detik)
└── sfx/
    ├── whoosh.wav        # Transisi cepat, whip-zoom, dan pergerakan kartu
    ├── click.wav         # Klik presisi kursor pada tombol ⏻, View CV, dan toggle ID/EN
    ├── power-on.wav      # Efek menyala saat ekspansi Dark Mode -> Light Mode (Scene 4)
    ├── pop.wav           # Munculnya pill badge, lompatan maskot robot, dan bento grid
    └── chime.wav         # Pendar akhir wordmark MUHAMMAD SATRIA & light sweep URL
```

> Catatan keamanan: `scripts/generate-fallback-audio.mjs` **tidak akan pernah menimpa** berkas yang sudah ada. Jika Anda mengganti `bgm.mp3` atau salah satu `.wav` di `sfx/`, berkas studio asli Anda aman.

---

## 2. Spesifikasi Karakter Musik Latar (`bgm.mp3`)

- **Genre / Karakter:** *Modern Tech / Sleek Corporate Electronic / Minimal Future Garage Instrumental*
- **Tempo:** **118 – 124 BPM** (ideal **120 BPM** — selaras dengan denyut garis kontur topografi pada kode `Topo.tsx`)
- **Instrumen & Spektrum:**
  - *Instrumental only* (tanpa vokal/vocal chops agar tidak bertabrakan dengan Voice Over).
  - Dominan *warm analog synth pad*, *muted pluck arpeggio*, *tight sub-bass pulse*, dan perkusi elektronik bersih.
  - Hindari lead synth tajam di rentang frekuensi vokal manusia (**1 kHz – 3 kHz**).
- **Durasi:** Minimal `30.0 detik` (`44.1 kHz` atau `48 kHz`, stereo MP3 `192–320 kbps`).

---

## 3. Kata Kunci Pencarian Tepat (Bebas Hak Cipta / Royalty-Free)

Gunakan kata kunci berikut pada **Pixabay Music & Sound Effects**, **Mixkit**, **Uppbeat**, **Artlist**, atau **Freesound (lisensi CC0)**:

| Berkas Target | Kata Kunci Pencarian (Copy-Paste) | Durasi Ideal | Karakter Suara yang Dicari |
| :--- | :--- | :---: | :--- |
| `public/audio/bgm.mp3` | `"modern tech corporate electronic 120 bpm instrumental"` / `"sleek innovation technology background"` / `"minimal clean product launch beat"` | `≥ 30.0 s` | Ritme stabil 118–124 BPM, bersih, futuristik elegan ala video produk Apple / Vercel / Linear |
| `public/audio/sfx/whoosh.wav` | `"clean cinematic air whoosh short"` / `"smooth motion graphics transition swoosh"` | `0.35 – 0.55 s` | Sapuan udara halus tanpa ekor gema panjang (*dry/tight tail*) |
| `public/audio/sfx/click.wav` | `"modern ui tactile click"` / `"clean mouse button micro click"` | `0.05 – 0.12 s` | Klik presisi pendek, renyah, tidak pecah di frekuensi tinggi |
| `public/audio/sfx/power-on.wav` | `"futuristic power up reveal"` / `"clean sci-fi energy switch on"` / `"sub drop harmonic rise short"` | `0.65 – 1.00 s` | Hentakan sub-bass lembut diikuti sapuan harmonik naik yang bersih |
| `public/audio/sfx/pop.wav` | `"soft ui bubble pop"` / `"minimal interface card pop"` | `0.08 – 0.18 s` | Pop bulat lembut (*wooden/glassy modal pop*), tidak kartunis |
| `public/audio/sfx/chime.wav` | `"glass logo shimmer chime"` / `"modern tech brand notification chord"` | `0.90 – 1.40 s` | Denting kaca/bel harmonik modern yang hangat untuk penutup CTA |

---

## 4. Mode Audio & Mastering `-14 LUFS`

Komposisi mendukung 3 mode lewat input prop `audioMode`:

1. **`"vo-ready-bed"` (Default):**
   - BGM otomatis berada di level `0.36` pada detik `00:00–00:01` & `00:28–00:30`, serta turun mulus ke `0.16` sepanjang `00:01–00:28`.
   - Siap langsung ditempel rekaman VO di CapCut / VN / Premiere tanpa render ulang.
2. **`"with-vo"`:**
   - Memutar `public/audio/vo.mp3` (aman: jika berkas belum diunggah, render tetap jalan tanpa error).
   - Menerapkan *dynamic ducking* BGM (`0.14` saat kalimat VO aktif, naik ke `0.38` pada jeda antar-adegan).
3. **`"full-music"`:**
   - BGM tampil penuh (`0.52`) dengan fade-in `0.5s` dan fade-out `1.5s` untuk tayangan *showreel* tanpa narasi suara.

### Menjalankan Mastering FFmpeg (`-14 LUFS`, `-1.0 dBTP`, EQ Pocket `1–3 kHz`)
Setelah `public/audio/bgm.mp3` dan `public/audio/vo.mp3` siap:
```bash
npm run master-audio -- --video out/promo-vertical.mp4 --out out/promo-vertical-mastered.mp4
```
Skrip ini otomatis memangkas tipis frekuensi tengah (`2 kHz`, `-3.8 dB`) pada BGM agar artikulasi suara terdengar jernih di speaker HP, menerapkan *sidechain compression*, dan menormalisasi kekerasan akhir ke standar platform **-14 LUFS** (*true peak* **-1.0 dBTP**).
