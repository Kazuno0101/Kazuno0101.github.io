import { useLayoutEffect, useRef } from 'react'
import { animate } from 'animejs'
import { springSettle } from './easings'
import usePrefersReducedMotion from './usePrefersReducedMotion'

// Reveal stagger ala "sticker ditempel": saat container masuk viewport,
// children-nya muncul berurutan dengan spring, rotate bergantian +/-,
// lalu kembali tegak.
//
// Progressive enhancement: TIDAK ada hidden state di CSS — konten selalu
// terlihat tanpa JS / reduced-motion. Pre-hide hanya inline style yang
// dipasang sebelum paint pertama (useLayoutEffect) dan dibersihkan lagi
// setelah animasi selesai, jadi rule CSS (hover dsb.) tetap bekerja.
//
// Dipakai untuk grid statis (mis. panel skill). Untuk grid yang berubah
// karena state (mis. kartu proyek + filter), lihat pola inline di
// Projects.jsx — polanya sama, trigger-nya dari state.
export default function useAnimeReveal({
  staggerDelay = 90,
  threshold = 0.2,
  y = 26,
  scale = 0.92,
  rotate = 4,
} = {}) {
  const containerRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container || reduced) return

    const children = Array.from(container.children)
    if (children.length === 0) return

    let anims = []

    const rotFor = (i) => (i % 2 === 0 ? rotate : -rotate)

    const prehide = () =>
      children.forEach((el, i) => {
        el.style.opacity = '0'
        el.style.transform = `translateY(${y}px) rotate(${rotFor(i)}deg) scale(${scale})`
      })

    const clear = () =>
      children.forEach((el) => {
        el.style.opacity = ''
        el.style.transform = ''
      })

    prehide()

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        observer.disconnect()

        anims = children.map((el, i) => {
          const a = animate(el, {
            opacity: [0, 1],
            translateY: [y, 0],
            rotate: [rotFor(i), 0],
            scale: [scale, 1],
            delay: i * staggerDelay,
            ease: springSettle,
            onComplete: () => {
              // Bersihkan inline style supaya CSS state bekerja lagi.
              a.revert()
              el.style.opacity = ''
              el.style.transform = ''
            },
          })
          return a
        })
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(container)

    return () => {
      observer.disconnect()
      anims.forEach((a) => a.revert())
      clear()
    }
  }, [reduced, staggerDelay, threshold, y, scale, rotate])

  return containerRef
}
