import { whatsappHref } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { WhatsAppIcon } from '../ui/Icons'

/**
 * Floating WhatsApp button — fixed to the bottom-right of every page.
 * Kept physically on the right in both languages, with a safe-area inset so it
 * never collides with phone gesture bars.
 */
export default function FloatingWhatsApp() {
  const { t, lang } = useLanguage()
  const message =
    lang === 'ar'
      ? 'مرحباً، أرغب في الحصول على عرض سعر لخدمة النقل.'
      : 'Hello, I would like a quote for moving services.'

  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('aria.whatsappChat')}
      style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      className="group fixed right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.65)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-6"
    >
      {/* Soft pulsing halo */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-full bg-whatsapp/45 motion-safe:animate-ping motion-safe:[animation-duration:2.6s]"
      />
      <WhatsAppIcon className="size-7" />

      {/* Desktop tooltip, sits to the left of the button in both directions */}
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 md:block">
        {t('common.whatsapp')}
      </span>
    </a>
  )
}
