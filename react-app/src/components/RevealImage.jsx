import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

/**
 * An <img> that reveals with a subtle scale-down + fade as it enters the
 * viewport, once. Degrades to a plain, fully-visible image when motion is
 * reduced, and force-reveals itself after a short timeout if the viewport
 * trigger never fires, so a glitch elsewhere can't leave it invisible.
 */
export default function RevealImage({ src, alt, className, loading = 'lazy', delay = 0, hoverZoom = 1.04 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '250px 0px' })
  const reduceMotion = useReducedMotion()
  const [forced, setForced] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setForced(true), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  const visible = reduceMotion || inView || forced

  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      initial={false}
      animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }}
      whileHover={reduceMotion || !hoverZoom ? undefined : { scale: hoverZoom, transition: { duration: 0.4, ease: 'easeOut' } }}
      transition={{ duration: 0.35, delay: Math.min(delay, 0.08), ease: [0.2, 0.8, 0.2, 1] }}
    />
  )
}
