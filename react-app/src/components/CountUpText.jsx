import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/**
 * Renders a string like "20+ Years of Experience" with its leading number
 * animated as a count-up when it scrolls into view. Falls back to plain
 * text (no leading digits, or prefers-reduced-motion) with zero layout
 * shift either way.
 */
export default function CountUpText({ text, as: Tag = 'p', className }) {
  const match = /^(\d+)(.*)$/.exec(text || '')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(reduceMotion ? (match ? Number(match[1]) : 0) : 0)

  useEffect(() => {
    if (!match || reduceMotion || !inView) return undefined
    const target = Number(match[1])
    const duration = 1100
    const start = performance.now()
    let frame
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      setValue(Math.round(target * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduceMotion, match ? match[1] : null])

  if (!match) return <Tag ref={ref} className={className}>{text}</Tag>
  return <Tag ref={ref} className={className}>{value}{match[2]}</Tag>
}
