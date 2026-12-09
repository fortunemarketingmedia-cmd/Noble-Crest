import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { reduceMotion } from '../lib/scrollSetup'
import TowerMark from './TowerMark'

/**
 * Scroll-scrubbed shape reveal: an arch-shaped window onto a project photo
 * shrinks from full-bleed to a small centred mark as the section scrolls.
 * Built with CSS `position: sticky` (not a GSAP pin) + a scrubbed
 * `transform: scale()` on the clipped wrapper, per DESIGN-NOTES.md's
 * confirmed reference architecture. Degrades to a static small arch with
 * the caption already visible when motion is reduced.
 */
export default function ShapeReveal({ image, caption }) {
  const wrapRef = useRef(null)
  const windowRef = useRef(null)
  const captionRef = useRef(null)

  useEffect(() => {
    if (reduceMotion) return undefined
    const el = windowRef.current
    const caption = captionRef.current
    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        el,
        { scale: 1 },
        {
          scale: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top top',
            end: '+=120%',
            scrub: true,
            onUpdate: (self) => {
              if (caption) caption.style.opacity = self.progress > 0.82 ? String((self.progress - 0.82) / 0.18) : '0'
            },
          },
        },
      )
      return () => tween.scrollTrigger?.kill()
    })
    return () => ctx.revert()
  }, [])

  return (
    <div className="shape-reveal" ref={wrapRef}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <clipPath id="archClip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5 0 C 0.72 0 0.88 0.16 0.88 0.38 L 0.88 1 L 0.12 1 L 0.12 0.38 C 0.12 0.16 0.28 0 0.5 0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="shape-reveal-sticky">
        <div className="shape-reveal-window" ref={windowRef}>
          <img src={image} alt="" loading="eager" decoding="async" />
        </div>
        <div className="shape-reveal-caption" ref={captionRef} style={{ opacity: reduceMotion ? 1 : undefined }}>
          <TowerMark size={22} color="var(--gold2)" />
          <span className="rd-label">{caption}</span>
        </div>
      </div>
    </div>
  )
}
