import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { reduceMotion } from '../lib/scrollSetup'

/**
 * Scroll-scrubbed architectural showcase: an uncropped, rounded iOS-style
 * frame expands smoothly with subtle inner parallax depth as it enters the
 * viewport, paired with a frosted-glass caption pill. Degrades cleanly when
 * reduced motion is preferred.
 */
export default function ShapeReveal({ image, caption }) {
  const wrapRef = useRef(null)
  const frameRef = useRef(null)
  const imgRef = useRef(null)
  const captionRef = useRef(null)

  useEffect(() => {
    if (reduceMotion) return undefined
    const frame = frameRef.current
    const img = imgRef.current
    const cap = captionRef.current
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { scale: 0.93 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 85%',
            end: 'center center',
            scrub: true,
          },
        },
      )
      gsap.fromTo(
        img,
        { yPercent: -5, scale: 1.07 },
        {
          yPercent: 4,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
      if (cap) {
        gsap.fromTo(
          cap,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top 65%',
              toggleActions: 'play none none none',
            },
          },
        )
      }
    }, wrapRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="shape-reveal" ref={wrapRef} aria-label={caption}>
      <div className="wrap">
        <div className="shape-reveal-window" ref={frameRef}>
          <img ref={imgRef} src={image} alt={caption} loading="lazy" decoding="async" />
          <div className="shape-reveal-scrim" />
          <div className="shape-reveal-caption" ref={captionRef}>
            <img className="shape-reveal-crest" src="/favicon.png" alt="" aria-hidden="true" />
            <span className="rd-label">{caption}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
