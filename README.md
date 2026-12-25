# Muhammad Satria — Cinematic Motion Graphics Portfolio Showcase (16:9 Full HD)

Proyek produksi video motion graphics & 3D showcase sinematik bergaya **Adobe After Effects + Cinema 4D** untuk website portfolio **[muhammadsatria.web.app](https://muhammadsatria.web.app)**. Seluruh kode sumber dan aset website asli tidak dimodifikasi sama sekali.

## Spesifikasi Output Final
- **File:** `out/portfolio_showcase.mp4`
- **Format:** MP4 (H.264 `yuv420p` + AAC `192 kbps` stereo, `faststart`)
- **Resolusi & Rasio:** `1920 × 1080` Full HD (`16:9` Landscape)
- **Frame Rate:** `30 FPS`
- **Durasi:** `36.0 detik` (`1080` frames)

## Stack Teknologi Produksi
- **Remotion 4 (React + TypeScript):** Komposisi timeline deterministik dan headless rendering.
- **Three.js (WebGL PBR + `RoomEnvironment`):** Real 3D extruded typography (`TextGeometry` bevel chrome & electric blue), 3D stator/gyroscope rings, 3D sculpted 11.624-dot holographic point-cloud portrait, 3D architectural pylon corridor, 3D custom PCB board (`Tonara Smart Cane`), 3D DIN-rail PLC & adaptive volumetric park lamps (`PLC Park Street Lighting`), 3D 7-node sensor telemetry cube (`Moist Track`), dan 3D polyhedral energy core.
- **Custom GLSL WebGL Shaders (`src/shaders/cinematicShaders.ts`):** Volumetric god-ray light beams, depth-of-field bokeh particle field (circle-of-confusion shader), holographic point-cloud scanline shader, dan infinite perspective energy floor grid.
- **GSAP 3 (`src/lib/gsapMotion.ts`):** Koreografi timeline deterministik (`power4.out`, `expo.inOut`, `back.out`) yang di-scrub per frame.
- **Optical Post-FX (`src/components/CinematicEffects.tsx`):** Transisi glitch + RGB chromatic aberration slices, anamorphic light streaks, directional motion blur, scanlines, dan optical vignette.
- **FFmpeg & Layered Audio Engine (`scripts/generate-cinematic-audio.mjs`):** Skor trailer hybrid electronic 120 BPM tersinkronisasi ke seluruh titik potong adegan dan di-mastering ke `-14 LUFS` (`-1.0 dBTP`).

## Storyboard 6 Adegan (36.0 Detik)
1. **Scene 01 — Cinematic Intro (`00:00.0 – 00:05.5`):** Dark cinema atmosphere, volumetric god-rays, 1.300 bokeh particles, 3D stator rings, dan massive 3D extruded typography `SATRIA · ELECTRICAL ENGINEERING`.
2. **Scene 02 — Portfolio Identity (`00:05.5 – 00:11.5`):** 3D sculpted point-cloud hologram dari 11.624 titik asli situs bertransformasi dengan laser scanline ke potret asli dalam 3D glass monolith + identitas resmi (`Muhammad Satria Putra Rismaya`, Telkom University Purwokerto & SMKS Penerbangan AAG Adisutjipto).
3. **Scene 03 — Professional Profile (`00:11.5 – 00:17.5`):** Kinetic typography slams di atas 3D architectural light corridor + 3D parallax rack-focus field credentials (`GMF AeroAsia` Boeing 747-400, `Skatek 043 TNI AU`, `Kominfo Sleman` 50+ MCBs) & GSAP verified stat counters.
4. **Scene 04 — Project Showcase (`00:17.5 – 00:26.5`):** 3-Act Cinema 4D Camera Orbit Exhibition (`Tonara Smart Cane` 3D PCB + fall-detection waveform, `PLC Park Street Lighting Miniature` 3D adaptive lamps + live SCADA state, `Moist Track 7-in-1` & `Smart Solar Water Pump — Windujaya Village` HKI field photo).
5. **Scene 05 — Skills & Expertise (`00:26.5 – 00:31.5`):** 3D polyhedral energy core + curved 3D perspective wall berisi 12 ikon Tools & Software asli situs + live animated electrical instrumentation telemetry (`220.4 V`, `50 Hz`, `24.0 V`, `12.6 A`).
6. **Scene 06 — Cinematic Closing (`00:31.5 – 00:36.0`):** Slow camera pull-back menampakkan massive 3D extruded wordmark `MUHAMMAD SATRIA` (aksen biru miring `D` & `A`), 3D portrait prism (`findme-profile-blue.jpg`), kapsul URL `muhammadsatria.web.app` dengan optical light sweep, dan kontak lengkap.

## Cara Menjalankan & Render Ulang
```bash
cd portfolio-cinematic-video
npm install
npm run audio:build
npm run typecheck
npm run render
```
