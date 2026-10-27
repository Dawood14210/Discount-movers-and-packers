import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from '../ui/Button'
import LanguageToggle from '../ui/LanguageToggle'
import Logo from '../ui/Logo'
import WhatsAppButton from '../ui/WhatsAppButton'
import { ArrowRightIcon, ClockIcon, CloseIcon, PhoneIcon } from '../ui/Icons'

/**
 * Mobile navigation drawer.
 * Slides in from the inline-end edge, locks background scroll, traps nothing
 * (links close it), supports Escape and returns focus to the trigger.
 */
export default function MobileNav({ open, onClose, items }) {
  const { t, isRTL } = useLanguage()
  const closeButtonRef = useRef(null)
  const restoreFocusRef = useRef(null)

  useEffect(() => {
    if (!open) {
      restoreFocusRef.current?.focus?.()
      return
    }

    restoreFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
    }
  }, [open, onClose])

  const hiddenTransform = isRTL ? '-translate-x-full' : 'translate-x-full'

  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-[70] lg:hidden ${open ? 'visible' : 'invisible pointer-events-none'}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-navy/55 backdrop-blur-[2px] transition-opacity duration-250 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        role="dialog"
        aria-modal={open}
        aria-label={t('aria.mainNav')}
        className={`absolute inset-y-0 end-0 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-250 ease-out ${
          open ? 'translate-x-0' : hiddenTransform
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <Logo />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t('aria.closeMenu')}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-navy transition-colors hover:bg-surface"
          >
            <CloseIcon className="size-6" />
          </button>
        </div>

        <nav aria-label={t('aria.mainNav')} className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="flex flex-col gap-0.5">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      'flex min-h-12 items-center justify-between rounded-lg px-3.5 font-heading text-[15px] font-semibold transition-colors',
                      isActive
                        ? 'bg-navy text-white'
                        : 'text-navy/85 hover:bg-surface hover:text-navy',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t(item.labelKey)}</span>
                      <ArrowRightIcon
                        className={`size-4 rtl:rotate-180 ${isActive ? 'text-orange' : 'text-line'}`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-5 grid gap-2.5">
            <Button to="/quote" onClick={onClose} variant="primary" size="lg" block>
              {t('nav.quote')}
              <ArrowRightIcon className="size-4 rtl:rotate-180" />
            </Button>
            <Button href={PHONE_HREF} variant="secondary" size="md" block>
              <PhoneIcon className="size-4" />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </Button>
            <WhatsAppButton variant="outline" size="md" className="w-full" />
          </div>

          <div className="mt-5 flex items-center justify-between rounded-lg bg-surface px-3.5 py-2.5">
            <span className="font-heading text-xs font-semibold text-muted">{t('common.language')}</span>
            <LanguageToggle />
          </div>
        </nav>

        <div className="shrink-0 border-t border-line bg-surface px-4 py-3.5">
          <p className="flex items-center gap-1.5 text-[12px] font-medium text-muted">
            <ClockIcon className="size-3.5 text-orange-700" />
            {t('common.workingHours')}
          </p>
          <p className="mt-1 font-heading text-[13px] font-bold text-navy">{t('brand.tagline')}</p>
        </div>
      </div>
    </div>
  )
}
