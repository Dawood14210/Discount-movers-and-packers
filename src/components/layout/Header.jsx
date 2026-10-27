import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { PHONE_DISPLAY, PHONE_TEL } from '../../config/site'
import { NAV_ITEMS } from '../../config/navigation'
import { useLanguage } from '../../i18n/LanguageContext'
import CallButton from '../ui/CallButton'
import LanguageToggle from '../ui/LanguageToggle'
import Logo from '../ui/Logo'
import MobileNav from './MobileNav'
import { ClockIcon, MapPinIcon, MenuIcon } from '../ui/Icons'

export default function Header() {
  const { t } = useLanguage()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Add depth once the page scrolls under the sticky bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Navigating always closes the mobile drawer.
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Utility strip — desktop only, keeps the mobile header lean */}
        <div className="hidden bg-navy text-white/70 lg:block">
          <div className="container-page flex h-9 items-center justify-between text-[12px]">
            <p className="flex items-center gap-2">
              <MapPinIcon className="size-3.5 text-gold" />
              <span>{t('topbar.areas')}</span>
            </p>
            <div className="flex items-center gap-5">
              <p className="flex items-center gap-2">
                <ClockIcon className="size-3.5 text-gold" />
                <span>{t('topbar.hours')}</span>
              </p>
              <a
                href={`tel:${PHONE_TEL}`}
                className="font-semibold text-white transition hover:text-gold-200"
                dir="ltr"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={`border-b border-navy/10 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
            scrolled ? 'shadow-[var(--shadow-header)]' : ''
          }`}
        >
          <div className="container-page flex h-16 items-center justify-between gap-2 sm:gap-4 lg:h-20">
            <Logo className="min-w-0" />

            <nav aria-label={t('aria.mainNav')} className="hidden items-center gap-0.5 lg:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      'relative rounded-md px-3 py-2 text-sm font-medium transition-colors',
                      'after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:transition-all',
                      isActive
                        ? 'text-navy after:bg-gold'
                        : 'text-navy/65 after:bg-transparent hover:text-navy hover:after:bg-navy/15',
                    ].join(' ')
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <LanguageToggle compact className="sm:hidden" />
              <LanguageToggle className="hidden sm:inline-flex" />

              <Link
                to="/quote"
                className="hidden h-9 items-center rounded-full border border-navy/15 px-4 font-heading text-[13px] font-semibold text-navy transition hover:border-gold hover:text-navy lg:inline-flex"
              >
                {t('nav.quote')}
              </Link>
              <CallButton size="sm" className="hidden sm:inline-flex" />
              <CallButton size="sm" iconOnly className="sm:hidden" />

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label={t('aria.openMenu')}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="-me-1 inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-navy transition hover:bg-navy/5 lg:hidden"
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} items={NAV_ITEMS} />
    </>
  )
}
