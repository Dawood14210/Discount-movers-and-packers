import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../../config/navigation'
import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from '../ui/Button'
import LanguageToggle from '../ui/LanguageToggle'
import Logo from '../ui/Logo'
import MobileNav from './MobileNav'
import { ArrowRightIcon, ClockIcon, MapPinIcon, MenuIcon, PhoneIcon } from '../ui/Icons'

export default function Header() {
  const { t } = useLanguage()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Utility bar — desktop only; keeps the mobile header lean */}
        <div className="hidden bg-navy text-white/75 lg:block">
          <div className="container-page flex h-9 items-center justify-between text-[12.5px]">
            <p className="flex items-center gap-2">
              <MapPinIcon className="size-3.5 text-orange" />
              <span>{t('topbar.areas')}</span>
            </p>
            <div className="flex items-center gap-6">
              <p className="flex items-center gap-2">
                <ClockIcon className="size-3.5 text-orange" />
                <span>{t('topbar.hours')}</span>
              </p>
              <a
                href={PHONE_HREF}
                dir="ltr"
                className="flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-orange"
              >
                <PhoneIcon className="size-3.5" />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={`border-b border-line bg-white transition-shadow duration-200 ${
            scrolled ? 'shadow-[var(--shadow-header)]' : ''
          }`}
        >
          <div className="container-page flex h-16 items-center justify-between gap-2 lg:h-[4.5rem] lg:gap-6">
            <Logo />

            <nav aria-label={t('aria.mainNav')} className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      'relative rounded-md px-3 py-2 font-heading text-[14px] font-semibold transition-colors',
                      'after:absolute after:inset-x-3 after:-bottom-px after:h-[3px] after:rounded-t after:transition-colors',
                      isActive
                        ? 'text-navy after:bg-orange'
                        : 'text-muted after:bg-transparent hover:text-navy',
                    ].join(' ')
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2 lg:gap-3">
              <LanguageToggle compact className="sm:hidden" />
              <LanguageToggle className="hidden sm:inline-flex" />

              <span aria-hidden="true" className="hidden h-6 w-px bg-line lg:block" />

              {/* Header CTA — the orange button is the one loud element up here */}
              <Button to="/quote" variant="primary" size="sm" className="hidden lg:inline-flex">
                {t('nav.quote')}
                <ArrowRightIcon className="size-4 rtl:rotate-180" />
              </Button>

              <a
                href={PHONE_HREF}
                className="hidden items-center gap-2 rounded-lg border border-line px-3 py-2 font-heading text-[13px] font-bold text-navy transition-colors hover:border-navy/40 lg:inline-flex"
              >
                <PhoneIcon className="size-4 text-orange-700" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>

              {/* Compact actions for phones: call + menu */}
              <a
                href={PHONE_HREF}
                aria-label={`${t('common.callNow')} ${PHONE_DISPLAY}`}
                className="inline-flex size-11 items-center justify-center rounded-lg bg-navy text-white transition-colors hover:bg-navy-700 lg:hidden"
              >
                <PhoneIcon className="size-[18px]" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label={t('aria.openMenu')}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="-me-1 inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-navy transition-colors hover:bg-surface lg:hidden"
              >
                <MenuIcon className="size-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} items={NAV_ITEMS} />
    </>
  )
}
