import { animate } from 'animejs'
import { springPop } from './easings'

// Spring squash & release global untuk semua elemen .btn-pop.
// Dipasang sekali di App.jsx (event delegation) — tombol tidak perlu
// direfactor sama sekali.
//
// Pembagian kerja: CSS tetap pegang translate hover/active, shadow, dan
// warna; anime.js menambah squash scale saat ditekan dan release bouncy
// saat dilepas. Transition transform CSS dimatikan sementara selama
// animasi JS jalan (supaya tidak saling melawan), dikembalikan setelah
// selesai.
const SAFE_TRANSITIONS = 'background-color, color, box-shadow'

export function setupButtonSprings() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  const pressed = new Set()

  const onPointerDown = (e) => {
    const el = e.target?.closest?.('.btn-pop')
    if (!el) return
    pressed.add(el)
    // Anime.js yang pegang transform — matikan transition-nya saja.
    el.style.transitionProperty = SAFE_TRANSITIONS
    animate(el, {
      scale: [1, 0.93],
      duration: 110,
      ease: 'outQuad',
    })
  }

  const onPointerUp = () => {
    if (pressed.size === 0) return
    const els = Array.from(pressed)
    pressed.clear()

    els.forEach((el) => {
      animate(el, {
        scale: [0.93, 1],
        ease: springPop,
        onComplete: () => {
          // Kembalikan transform & transition ke tangan CSS.
          el.style.transform = ''
          el.style.transitionProperty = ''
        },
      })
    })
  }

  document.addEventListener('pointerdown', onPointerDown, true)
  document.addEventListener('pointerup', onPointerUp, true)
  document.addEventListener('pointercancel', onPointerUp, true)

  return () => {
    document.removeEventListener('pointerdown', onPointerDown, true)
    document.removeEventListener('pointerup', onPointerUp, true)
    document.removeEventListener('pointercancel', onPointerUp, true)
    pressed.forEach((el) => {
      el.style.transform = ''
      el.style.transitionProperty = ''
    })
    pressed.clear()
  }
}
