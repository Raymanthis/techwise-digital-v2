'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

declare global {
  interface Window {
    __twReveal?: boolean
  }
}

/**
 * The one reveal: anything marked `data-reveal` rises 12 px and fades in once, the first time it scrolls into
 * view, and the eyebrows inside it "boot" (outline → filled). Content is only hidden while `data-motion="on"` is
 * set before paint, so without JavaScript, or with reduced motion, everything is simply there.
 */
export function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    window.__twReveal = true
    const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')]
    const motion = document.documentElement.getAttribute('data-motion') === 'on'
    const show = (el: Element) => {
      el.setAttribute('data-shown', '')
      el.querySelectorAll('.eyebrow[data-boot]').forEach((e) => e.setAttribute('data-boot', 'on'))
    }
    if (!motion || !('IntersectionObserver' in window)) {
      targets.forEach(show)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          show(entry.target)
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 },
    )
    for (const el of targets) {
      el.querySelectorAll('.eyebrow:not([data-boot])').forEach((e) => e.setAttribute('data-boot', 'pending'))
      io.observe(el)
    }
    return () => io.disconnect()
  }, [pathname])

  return null
}
