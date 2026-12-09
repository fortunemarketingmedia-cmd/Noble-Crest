import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { EnquireFloatButton } from './EnquireModal'
import ConsentManager from './ConsentManager'
import ScrollProgress from './ScrollProgress'
import { getLenis } from '../lib/scrollSetup'

export default function Layout({ children }) {
  const { pathname } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    const resetScroll = () => {
      getLenis()?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    resetScroll()
    const frame = window.requestAnimationFrame(resetScroll)
    return () => window.cancelAnimationFrame(frame)
  }, [pathname])

  return (
    <>
      <Header />
      <ScrollProgress />
      <main id="main-content" tabIndex="-1">{children}</main>
      <Footer />
      <EnquireFloatButton />
      <ConsentManager />
    </>
  )
}
