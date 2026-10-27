import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import CallButton from '../ui/CallButton'
import LanguageToggle from '../ui/LanguageToggle'
import Logo from '../ui/Logo'
import WhatsAppButton from '../ui/WhatsAppButton'
import { ArrowRightIcon, CloseIcon } from '../ui/Icons'

/**
 * Mobile slide-in navigation.
 * Fully accessible: focus moves into the panel, Escape closes it, background
 * scroll is locked and the drawer slides in from the logical end edge (right in
 * English, left in Arabic).
 */
export default function MobileNav({ open, onClose, items }) {
  const { t, isRTL } = useLanguage()
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  // Escape to close + move focus into the panel.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [open, onClose])

  const hiddenTransform = isRTL ? '-translate-x-full' : 'translate-x-full'
  const shownTransform = 'translate-x-0'

  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-[70] lg:hidden ${open ? 'visible' : 'invisible pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-navy/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel — anchored to the inline-end edge so it follows the language */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal={open}
        aria-label={t('aria.mainNav')}
        className={`absolute inset-y-0 end-0 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? shownTransform : hiddenTransform
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-navy/10 px-4 sm:px-5">
          <Logo />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t('aria.closeMenu')}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-navy transition hover:bg-navy/5"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label={t('aria.mainNav')} className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      'flex items-center justify-between rounded-xl px-3.5 py-3 font-heading text-[15px] font-semibold transition-colors',
                      isActive
                        ? 'bg-navy text-white'
                        : 'text-navy/80 hover:bg-navy/5 hover:text-navy',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t(item.labelKey)}</span>
                      {isActive && <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-5 grid gap-2.5">
            <CallButton size="md" className="w-full" />
            <Link
              to="/quote"
              onClick={onClose}
              className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-gold font-heading text-sm font-semibold text-navy transition hover:bg-gold-400"
            >
              {t('nav.quote')}
              <ArrowRightIcon className="size-4 rtl:rotate-180" />
            </Link>
            <WhatsAppButton variant="outline" size="md" className="w-full" />
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl bg-navy/[0.04] px-3.5 py-3">
            <span className="text-xs font-medium text-navy/60">{t('common.language')}</span>
            <LanguageToggle />
          </div>
        </nav>

        <div className="shrink-0 border-t border-navy/10 px-5 py-4">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-gold">
            {t('brand.tagline')}
          </p>
          <a
            href={PHONE_HREF}
            dir="ltr"
            className="mt-1 block font-heading text-base font-bold text-navy"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </div>
  )
}
