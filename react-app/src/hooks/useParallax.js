import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { reduceMotion } from '../lib/scrollSetup'

/** Subtle scroll-scrubbed vertical parallax. Inert when motion is reduced. */
export default function useParallax(range = 40) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -range },
        { y: range, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    })
    return () => ctx.revert()
  }, [range])
  return ref
}
