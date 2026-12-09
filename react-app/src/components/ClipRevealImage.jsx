import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { reduceMotion } from '../lib/scrollSetup'

/**
 * An image that reveals with a clip-path wipe + slight scale-down as it
 * enters the viewport, once. Visible by default (clip-path set only via
 * JS at mount), so it degrades safely if GSAP never runs.
 */
export default function ClipRevealImage({ src, alt, className, loading = 'eager', direction = 'left' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return undefined
    const from = direction === 'left' ? 'inset(0 100% 0 0)' : direction === 'right' ? 'inset(0 0 0 100%)' : 'inset(100% 0 0 0)'
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: from, scale: 1.06 },
        {
          clipPath: 'inset(0 0 0 0)',
          scale: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 95%', toggleActions: 'play none none none' },
        },
      )
    })
    return () => ctx.revert()
  }, [direction])
  return <img ref={ref} src={src} alt={alt} className={className} loading={loading} decoding="async" />
}
