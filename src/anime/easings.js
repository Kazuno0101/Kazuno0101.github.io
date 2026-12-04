import { spring } from 'animejs'

// Satu bahasa motion untuk seluruh situs.
// Semua animasi anime.js wajib import preset dari sini supaya timing
// dan feel-nya konsisten — bukan easing beda-beda per komponen.

// Entrance: masuk cepat, overshoot kecil, langsung tenang.
export const springSettle = spring({ stiffness: 90, damping: 12, mass: 1 })

// Micro-interaction: lebih bouncy dan playful (tombol, sticker).
export const springPop = spring({ stiffness: 170, damping: 10, mass: 1 })
