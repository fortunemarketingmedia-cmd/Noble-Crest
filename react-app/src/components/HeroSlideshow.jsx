import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { reduceMotion } from '../lib/scrollSetup'
import { EnquireLink } from './EnquireModal'

const SLIDE_SECONDS = 6

export default function HeroSlideshow({ slides }) {
  const [active, setActive] = useState(0)
  const [loaded, setLoaded] = useState(() => new Set([0]))
  const headlineRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    if (reduceMotion) return undefined
    timerRef.current = window.setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_SECONDS * 1000)
    return () => window.clearInterval(timerRef.current)
  }, [slides.length])

  // Eagerly preload slide 0 at high priority and warm the next slide shortly after mount.
  useEffect(() => {
    if (!slides.length) return undefined
    const first = new Image()
    first.fetchPriority = 'high'
    first.decoding = 'async'
    first.src = slides[0].src
    const next = (active + 1) % slides.length
    const timer = window.setTimeout(() => {
      const image = new Image()
      image.decoding = 'async'
      image.onload = () => setLoaded((current) => new Set(current).add(next))
      image.src = slides[next].src
    }, active === 0 ? 1200 : 150)
    return () => window.clearTimeout(timer)
  }, [active, slides])

  function goTo(index) {
    window.clearInterval(timerRef.current)
    setActive((index + slides.length) % slides.length)
    if (!reduceMotion) timerRef.current = window.setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_SECONDS * 1000)
  }

  useEffect(() => {
    const el = headlineRef.current
    if (!el || reduceMotion) return
    const lines = el.querySelectorAll('.hero-mask-line > *')
    gsap.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.2 })
  }, [])

  return (
    <section className="rd-hero" aria-label="Featured properties">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`rd-hero-slide${i === active ? ' is-active' : ''}`}
          style={loaded.has(i) || i === active ? { backgroundImage: `url(${slide.src})` } : undefined}
          aria-hidden={i !== active}
        />
      ))}
      <div className="rd-hero-gradient" />
      <div className="wrap rd-hero-copy" ref={headlineRef}>
        <h1 className="rd-h1">
          <span className="hero-mask-line"><span>Property Consultant</span></span>
          <span className="hero-mask-line"><em>without the noise.</em></span>
        </h1>
        <div className="rd-hero-side">
          <p className="rd-label">A considered approach to real estate</p>
          <Link className="rd-btn" to="/projects">Explore Opportunities</Link>
          <EnquireLink className="rd-link-underline">Begin a Conversation</EnquireLink>
        </div>
      </div>
      <div className="rd-hero-arrows">
        <button type="button" aria-label="Previous slide" onClick={() => goTo(active - 1)}>‹</button>
        <button type="button" aria-label="Next slide" onClick={() => goTo(active + 1)}>›</button>
      </div>
    </section>
  )
}
