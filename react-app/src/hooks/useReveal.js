import { useEffect, useRef } from 'react'

// Mirrors the .rv / .rv.in IntersectionObserver reveal behavior from the
// original assets/main.js, scoped to a single element via ref.
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '150px 0px', threshold: 0.01 }
    )
    io.observe(el)
    // Safety net: if the observer never fires (an error elsewhere on the
    // page, a browser quirk), don't leave content invisible forever.
    const fallback = window.setTimeout(() => el.classList.add('in'), 1200)
    return () => { io.disconnect(); window.clearTimeout(fallback) }
  }, [])

  return ref
}
