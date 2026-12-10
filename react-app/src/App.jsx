import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { initScroll } from './lib/scrollSetup'
import Layout from './components/Layout'
import { EnquireProvider } from './components/EnquireModal'
import Home from './pages/Home'

const Projects = lazy(() => import('./pages/Projects'))
const AboutUs = lazy(() => import('./pages/AboutUs'))
const Contact = lazy(() => import('./pages/Contact'))
const Services = lazy(() => import('./pages/Services'))
const Legal = lazy(() => import('./pages/Legal'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const NotFound = lazy(() => import('./pages/NotFound'))
const CommercialProjects = lazy(() => import('./pages/CommercialProjects'))
const ResidentialProjects = lazy(() => import('./pages/ResidentialProjects'))
const SaleProjects = lazy(() => import('./pages/SaleProjects'))
const RentProjects = lazy(() => import('./pages/RentProjects'))
const LeaseProjects = lazy(() => import('./pages/LeaseProjects'))
const CategoryProjectsRoute = lazy(async () => {
  const [{ default: ProjectCategoryPage }, { PROJECT_CATEGORIES_BY_SLUG }] = await Promise.all([
    import('./components/ProjectCategoryPage'),
    import('./pages/projectCategories'),
  ])
  return {
    default: function CategoryRouteWrapper() {
      const { category } = useParams()
      const config = PROJECT_CATEGORIES_BY_SLUG[category]
      if (!config) return <NotFound />
      return <ProjectCategoryPage config={config} />
    },
  }
})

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
            <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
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
                <Route path="/projects/joint-venture" element={<Navigate to="/projects/jv" replace />} />
                <Route path="/projects/:category" element={<CategoryProjectsRoute />} />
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
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </Layout>
    </EnquireProvider>
  )
}
