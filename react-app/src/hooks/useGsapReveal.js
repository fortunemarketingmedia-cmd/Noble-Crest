import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { reduceMotion } from '../lib/scrollSetup'

/**
 * One-time GSAP reveal (y + opacity) triggered on scroll-into-view.
 * The element's natural CSS state is fully visible; GSAP only sets an
 * inline "from" state at mount, so a JS failure leaves content visible.
 */
export default function useGsapReveal({ y = 40, duration = 1, delay = 0, start = 'top 85%' } = {}) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return undefined
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        opacity: 0,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start, toggleActions: 'play none none none' },
      })
    })
    return () => ctx.revert()
  }, [])
  return ref
}
