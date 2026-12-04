import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register synchronously so component-level scroll effects are safe even
// before the asynchronous Lenis enhancement has finished initializing.
gsap.registerPlugin(ScrollTrigger)

export const reduceMotion = typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  : false

let lenisInstance = null
let initialized = false

export function getLenis() {
  return lenisInstance
}

export async function initScroll() {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  try {
    if (!reduceMotion) {
      const { default: Lenis } = await import('lenis')
      const lenis = new Lenis({ lerp: 0.1 })
      lenisInstance = lenis

      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add((time) => { lenis.raf(time * 1000) })
      gsap.ticker.lagSmoothing(0)
    }

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    window.addEventListener('resize', refresh)
    setTimeout(refresh, 500)
  } catch (err) {
    // Scroll enhancement is additive only — never let a failure here break the app.
    // eslint-disable-next-line no-console
    console.warn('Scroll setup failed, falling back to native scroll.', err)
  }
}
