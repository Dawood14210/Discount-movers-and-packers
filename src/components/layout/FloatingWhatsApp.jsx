import { whatsappHref } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { WhatsAppIcon } from '../ui/Icons'

/**
 * Floating WhatsApp action, fixed bottom-right on every page.
 * Physically on the right in both languages, with a safe-area inset for phones.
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
      className="group fixed end-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_24px_-8px_rgba(16,42,67,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy sm:end-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="pointer-events-none absolute end-full me-3 hidden whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 font-heading text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 md:block">
        {t('common.whatsapp')}
      </span>
    </a>
  )
}
