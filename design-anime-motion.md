# Design — Anime-Style Micro-Interactions (v1)

Status: implemented. Tanggal: 2026-06-24.

## Tujuan

Menambah motion "feel anime" ke portofolio brutalist tanpa mengubah
identitas visualnya (warna, border tebal, hard shadow tetap). Pendekatan:
**subtle micro-interactions** dengan anime.js v5 — spring physics asli,
stagger beneran, timeline — bukan sekadar CSS transition.

## Guardrails

- **Progressive enhancement**: tidak ada hidden state di CSS. Konten selalu
  terlihat tanpa JS. Animasi hanya bergerak *dari* offset *ke* kondisi
  default; pre-hide dilakukan via inline style sebelum paint pertama
  (`useLayoutEffect`), lalu dibersihkan setelah selesai.
- **`prefers-reduced-motion: reduce`** → semua animasi JS di-skip lewat
  hook `usePrefersReducedMotion`; CSS handle sisanya.
- Hanya menganimasikan `transform / opacity / filter` — tanpa layout thrash.
- Inline style anime selalu di-`revert()` / dibersihkan setelah selesai
  supaya rule CSS (hover, active) tetap bekerja — anime v5 menulis
  `style.transform` ter-composisi yang menimpa transform dari class CSS.

## Struktur

```
src/anime/
├── easings.js                # preset spring bersama (springSettle, springPop)
├── usePrefersReducedMotion.js
├── useAnimeReveal.js         # reveal stagger children (IO mode) — dipakai Skills
└── buttonSprings.js          # spring global .btn-pop (event delegation) — dipasang di App
```

Semua animasi import easing dari `easings.js` — satu bahasa motion.

## Elemen yang dianimasikan (scope v1)

| Elemen | Implementasi |
|---|---|
| Hero headline | `createTimeline` di Hero.jsx — nama split per karakter (`.hero-char`), blur+translateY+rotate+opacity, `stagger(22)`, lalu role/tagline/CTA menyusul (posisi absolut 420/560/680ms). CSS `heroUp` dihapus. Replay saat ganti locale. |
| Buttons `.btn-pop` | `buttonSprings.js` — pointerdown squash `scale .93` (110ms), release elastic spring. CSS tetap pegang translate hover/active + shadow + warna; `transition-property` transform dimatikan sementara saat JS animasi jalan. |
| Project cards | `Projects.jsx` — grid stagger saat `sectionVisible` (IO yang sudah ada), re-stagger saat `displayedKey` berubah (filter / show all). Delay `i*60`, rotate bergantian ±2°, spring. |
| Skill panels | `useAnimeReveal` di Skills.jsx — rotate bergantian ±4°, scale .92→1, delay `i*90`, spring. Reveal CSS lama diganti. |
| Stickers | `Sticker.jsx` — `onPointerEnter` wobble: rotate `[base-12, base]` + scale pop, `springPop`. `revert()` mengembalikan tilt class. |

## Tidak disentuh

Marquee, Cursor, ScrollProgress, easter egg, `Reveal.jsx` (tetap dipakai
untuk heading section), FloatingShape (pointer-events: none — bukan target
hover).

## Verifikasi

- `npm run build` sukses, delta bundle kecil (animejs tree-shakeable).
- Dev: cek entrance hero, stagger kartu/panel, spring tombol, wobble
  sticker; console bersih.
- Emulasi `prefers-reduced-motion`: semua konten tampil tanpa animasi.

## Next (di luar scope v1)

- Section headings reveal per kata (elemen 6–7 dari daftar awal).
- Floating shapes idle bob (kalau pointer-events diaktifkan di area khusus).
