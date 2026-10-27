import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import Footer from './Footer'
import FloatingWhatsApp from './FloatingWhatsApp'
import Header from './Header'
import ScrollToTop from './ScrollToTop'
import PageLoading from '../ui/PageLoading'

/**
 * Shared page shell: sticky header, routed content, footer and the floating
 * WhatsApp button that appears on every page.
 */
export default function Layout() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t('aria.skipToContent')}
      </a>

      <ScrollToTop />
      <Header />

      <main id="main-content" className="flex-1">
        {/* Route chunks are lazy-loaded; this is the fallback while one downloads. */}
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
