import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

export default function PageHero({ title, sub, img, crumb, backTo, backLabel = '← Back' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-8%', '8%'])
  return (
    <div className="pagehero" ref={ref}>
      <img src={img} alt="" aria-hidden="true" fetchPriority="high" loading="eager" decoding="async" style={{ position: 'absolute', width: 0, height: 0, opacity: 0, pointerEvents: 'none' }} />
      <motion.div className="pagehero-bg" style={{ backgroundImage: `url(${img})`, y }} />
      <div className="wrap">
        {backTo && <Link className="back-link" to={backTo}>{backLabel}</Link>}
        <div className="crumb"><Link to="/">Home</Link> / {crumb}</div>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
    </div>
  )
}
