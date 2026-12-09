import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { initScroll } from './lib/scrollSetup'
import Layout from './components/Layout'
import { EnquireProvider } from './components/EnquireModal'
import Home from './pages/Home'
import Projects from './pages/Projects'
import AboutUs from './pages/AboutUs'
import Contact from './pages/Contact'
import Services from './pages/Services'
import Legal from './pages/Legal'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import CommercialProjects from './pages/CommercialProjects'
import ResidentialProjects from './pages/ResidentialProjects'
import SaleProjects from './pages/SaleProjects'
import RentProjects from './pages/RentProjects'
import LeaseProjects from './pages/LeaseProjects'

export default function App() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  useEffect(() => { initScroll() }, [])
  return (
    <EnquireProvider>
      <Layout>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            className="page-transition"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/commercial" element={<CommercialProjects />} />
              <Route path="/projects/residential" element={<ResidentialProjects />} />
              <Route path="/projects/sale" element={<SaleProjects />} />
              <Route path="/projects/rent" element={<RentProjects />} />
              <Route path="/projects/lease" element={<LeaseProjects />} />
              <Route path="/projects/:category/:slug" element={<ProjectDetail />} />
              <Route path="/contact-us" element={<Contact />} />
              <Route path="/privacy-policy" element={<Legal type="privacy" />} />
              <Route path="/terms-of-use" element={<Legal type="terms" />} />
              <Route path="/website-disclaimer" element={<Legal type="disclaimer" />} />
              <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
              <Route path="/about" element={<Navigate to="/about-us" replace />} />
              <Route path="/about-us.html" element={<Navigate to="/about-us" replace />} />
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Layout>
    </EnquireProvider>
  )
}
