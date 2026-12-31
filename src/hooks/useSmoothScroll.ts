import Lenis from 'lenis'
import { useEffect } from 'react'

let activeLenis: Lenis | null = null

export function scrollToTarget(target: string | number) {
  if (activeLenis) {
    if (typeof target === 'number') {
      activeLenis.scrollTo(target, { duration: 1.05 })
    } else {
      const el = document.querySelector<HTMLElement>(target)
      if (el) {
        activeLenis.scrollTo(el, { offset: -20, duration: 1.1 })
      }
    }
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
  } else {
    document.querySelector<HTMLElement>(target)?.scrollIntoView({ behavior: 'smooth' })
  }
}

export function useSmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    })

    activeLenis = lenis
    let rafId = 0

    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      if (activeLenis === lenis) {
        activeLenis = null
      }
    }
  }, [])
}
