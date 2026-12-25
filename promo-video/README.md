# Muhammad Satria — 30s Personal Branding Promo Video (Remotion)

Proyek video promosi *personal branding* berdurasi presisi **30,0 detik** bergaya Adobe After Effects (motion graphics, kinetic typography, graph-editor bezier/spring easing, transisi mulus, dan tata suara berlapis) untuk **[muhammadsatria.web.app](https://muhammadsatria.web.app)**.

Seluruh aset visual diambil secara autentik dari website asli:
- Data siluet dot-matrix 11.624 titik (`src/data/heroPortrait.json` dari `hero-portrait-data.js`)
- Potret asli About Me (`public/site/about-person-base.png`) & foto profil samping berlatar biru (`public/site/findme-profile-blue.jpg`)
- 12 ikon vektor asli Tools & Software (`public/site/apps/*.svg`) & logo institusi/proyek (`public/site/logos/*`)
- SVG maskot navbar *Electro-Aero Bot*, pola kontur topografi *marching-squares*, 4 instrumen ukur listrik beranimasi langsung (*Multimeter `220.4 V`, Osiloskop gelombang sinus, DC Power Supply `24.0 V`, Clamp Meter `12.6 A`*), serta tipografi footer `MUHAMMAD SATRIA` dengan huruf biru miring `D` dan `A`.

---

## 1. Dual Composition (`src/Root.tsx`)

Kedua komposisi dirender dari komponen 6 adegan yang sama secara responsif:

| ID Komposisi | Resolusi | Rasio | Target Platform | Durasi |
| :--- | :---: | :---: | :--- | :---: |
| `PortfolioVertical` | `1080 × 1920` | `9:16` | Instagram Reels, TikTok, YouTube Shorts | **30.0 s** (`1800` frames @ `60fps`) |
| `PortfolioLandscape` | `1920 × 1080` | `16:9` | LinkedIn, YouTube, Embed Website | **30.0 s** (`1800` frames @ `60fps`) |

> **Kompensasi Transisi Presisi:** Kelima transisi `@remotion/transitions` memiliki overlap `14` frame (`60fps`). Setiap `<TransitionSeries.Sequence>` yang diikuti transisi otomatis diperpanjang `+14` frame di `src/lib/timing.ts` sehingga total akhir selalu tepat `1800` frame (`30.000 detik`) dan setiap adegan tetap mulai tepat pada detik storyboard (`00:00`, `00:04`, `00:10`, `00:16`, `00:22`, `00:26`).

---

## 2. Menjalankan Remotion Studio & Verifikasi

```bash
cd promo-video
npm install

# Verifikasi TypeScript (wajib 0 error)
npm run typecheck

# Buka Remotion Studio interaktif di browser
npm run studio
```

---

## 3. Perintah Render Video (60fps Lokal & 30fps Cepat)

### A. Render Master 60fps Penuh (Direkomendasikan di Laptop Lokal)
```bash
# Vertical 9:16 (Reels / TikTok / Shorts) — Mode VO-Ready Bed (default)
npx remotion render src/index.ts PortfolioVertical out/promo-vertical.mp4 \
  --props='{"audioMode":"vo-ready-bed","showCaptions":false,"captionLang":"id"}'

# Landscape 16:9 (LinkedIn / YouTube)
npx remotion render src/index.ts PortfolioLandscape out/promo-landscape.mp4 \
  --props='{"audioMode":"vo-ready-bed","showCaptions":false,"captionLang":"id"}'
```

### B. Render Mode Uji Ringan 30fps (`900` frames = 30,0 detik)
Jika merender pada mesin/cloud dengan RAM terbatas:
```bash
REMOTION_FPS=30 npx remotion render src/index.ts PortfolioVertical out/promo-vertical.mp4 --concurrency=2
```

---

## 4. Konfigurasi Props Audio & Voice Over Mandiri

| Prop | Pilihan Nilai | Default | Fungsi |
| :--- | :--- | :---: | :--- |
| `audioMode` | `'vo-ready-bed' \| 'with-vo' \| 'full-music'` | `'vo-ready-bed'` | Mengatur ducking BGM & pemutaran `public/audio/vo.mp3` |
| `showCaptions` | `boolean` | `false` | Menampilkan subtitle sinkron di bagian bawah layar |
| `captionLang` | `'id' \| 'en'` | `'id'` | Bahasa subtitle (`id` = Bahasa Indonesia, `en` = English) |

### Alur Memasukkan Voice Over (`vo.mp3`) & Mengganti BGM/SFX Studio
1. Baca **[VO_SCRIPT.md](./VO_SCRIPT.md)** untuk naskah 30 detik (Bahasa Indonesia & Inggris, ≤ 70 kata) lengkap dengan penanda detik per adegan.
2. Baca **[AUDIO_GUIDE.md](./AUDIO_GUIDE.md)** untuk mengganti audio sementara (*fallback DSP*) di `public/audio/bgm.mp3` dan `public/audio/sfx/*.wav` dengan berkas musik/SFX studio bebas hak cipta.
3. Anda bisa langsung menempelkan rekaman suara di CapCut pada `out/promo-vertical.mp4` (karena mode `vo-ready-bed` sudah menurunkan BGM ke `0.16` di detik `00:01–00:28`), **atau** simpan rekaman ke `public/audio/vo.mp3` lalu jalankan:
   ```bash
   # Render dengan VO + Dynamic Ducking + Subtitle Bahasa Indonesia
   npx remotion render src/index.ts PortfolioVertical out/promo-vertical-vo.mp4 \
     --props='{"audioMode":"with-vo","showCaptions":true,"captionLang":"id"}'

   # Mastering loudness -14 LUFS (-1.0 dBTP) & EQ vocal pocket 1–3 kHz
   npm run master-audio -- --video out/promo-vertical.mp4 --out out/promo-vertical-mastered.mp4
   ```
