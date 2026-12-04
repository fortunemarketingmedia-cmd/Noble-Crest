import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { reduceMotion } from '../lib/scrollSetup'

/**
 * Splits text into words and fades each from ~20% to 100% opacity as the
 * section scrolls through view, staggered so words reveal progressively.
 * Fully visible by default — the dim/scrub state is only ever set by GSAP.
 */
export default function WordReveal({ text, className, as: Tag = 'p' }) {
  const ref = useRef(null)
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion) return undefined
    const spans = el.querySelectorAll('span')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: 'none',
          stagger: { each: 1 / spans.length, from: 'start' },
          scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 40%', scrub: true },
        },
      )
    })
    return () => ctx.revert()
  }, [text])

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} style={{ display: 'inline-block' }}>
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
