import { useEffect, useState } from 'react'
import TowerMark from './TowerMark'

const SESSION_KEY = 'nobelcrest-intro-seen'

/** A one-shot, layout-independent brand reveal for the first visit in a tab. */
export default function CinematicIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    try { return !window.sessionStorage.getItem(SESSION_KEY) } catch { return true }
  })
  const [phase, setPhase] = useState('intro')

  useEffect(() => {
    if (!visible) return undefined
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const revealTimer = window.setTimeout(() => setPhase('reveal'), reduced ? 20 : 720)
    const finishTimer = window.setTimeout(() => {
      try { window.sessionStorage.setItem(SESSION_KEY, '1') } catch { /* private mode */ }
      setPhase('done')
      window.setTimeout(() => setVisible(false), reduced ? 80 : 520)
    }, reduced ? 160 : 2050)
    document.body.classList.add('intro-active')
    return () => {
      window.clearTimeout(revealTimer)
      window.clearTimeout(finishTimer)
      document.body.classList.remove('intro-active')
    }
  }, [visible])

  if (!visible) return null
  return (
    <div className={`cinematic-intro cinematic-intro--${phase}`} role="status" aria-live="polite" aria-label="Introducing Nobelcrest">
      <div className="cinematic-intro__image" />
      <div className="cinematic-intro__shade" />
      <div className="cinematic-intro__mark"><TowerMark size={48} color="var(--gold2)" /><span>NOBELCREST</span></div>
      <div className="cinematic-intro__window"><span /></div>
      <div className="cinematic-intro__caption">PROPERTY, WITH A CLEARER POINT OF VIEW</div>
    </div>
  )
}
