import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

// Everything except the home page is split into its own chunk so the first
// mobile load only downloads what is on screen.
const About = lazy(() => import('./pages/About'))
const AreaDetail = lazy(() => import('./pages/AreaDetail'))
const Areas = lazy(() => import('./pages/Areas'))
const Contact = lazy(() => import('./pages/Contact'))
const Gallery = lazy(() => import('./pages/Gallery'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Quote = lazy(() => import('./pages/Quote'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Services = lazy(() => import('./pages/Services'))

/**
 * Route table. Everything renders inside the shared <Layout> (header, footer,
 * floating WhatsApp), so new pages automatically inherit the chrome.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="areas" element={<Areas />} />
        <Route path="areas/:slug" element={<AreaDetail />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="about" element={<About />} />
        <Route path="quote" element={<Quote />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
