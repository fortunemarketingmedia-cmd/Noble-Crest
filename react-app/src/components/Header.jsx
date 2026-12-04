import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { COMPANY } from '../data/config'
import { EnquireLink } from './EnquireModal'
import TowerMark from './TowerMark'

const LEFT_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
]
const RIGHT_ITEMS = [
  { to: '/projects', label: 'Projects' },
  { to: '/contact-us', label: 'Contact Us' },
]
const ALL_ITEMS = [...LEFT_ITEMS, ...RIGHT_ITEMS]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const close = () => setOpen(false)

  useEffect(() => {
    const heroEl = document.querySelector('.rd-hero, .home-hero, .pagehero')
    if (!heroEl) { setScrolled(true); return undefined }
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { rootMargin: '-80px 0px 0px 0px', threshold: 0 },
    )
    observer.observe(heroEl)
    return () => observer.disconnect()
  }, [location.pathname])

  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  useEffect(() => { setOpen(false) }, [location.pathname])

  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className={`site-nav${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap site-nav-inner">
        <ul className="site-nav-group left">
          {LEFT_ITEMS.map((item) => <li key={item.to}><NavLink to={item.to} end={item.to === '/'}>{item.label}</NavLink></li>)}
        </ul>
        <Link to="/" className="site-nav-brand" aria-label="Nobelcrest Properties home">
          <TowerMark size={26} color="var(--gold2)" />
          <span className="site-nav-word">NOBELCREST</span>
          <span className="exp-tag"><b>NobelCrest</b> Powered by <b>eXp</b></span>
        </Link>
        <ul className="site-nav-group right">
          {RIGHT_ITEMS.map((item) => <li key={item.to}><NavLink to={item.to}>{item.label}</NavLink></li>)}
          <li>{COMPANY.phone
            ? <a className="site-nav-phone" href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a>
            : <EnquireLink className="site-nav-phone">Speak With Our Team</EnquireLink>}</li>
        </ul>
        <button className="site-nav-burger" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(true)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
    {createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button className="mobile-menu-close" aria-label="Close navigation" onClick={close}>×</button>
            {ALL_ITEMS.map((item, index) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.07, ease: 'easeOut' }}
              >
                <Link to={item.to} onClick={close}>{item.label}</Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.1 + ALL_ITEMS.length * 0.07 }}>
              <TowerMark size={28} color="var(--gold2)" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
    )}
  </>
}
