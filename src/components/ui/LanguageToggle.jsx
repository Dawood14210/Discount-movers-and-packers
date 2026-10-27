import { LANGUAGES } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { GlobeIcon } from './Icons'

/**
 * Language switcher.
 * - default: segmented control (EN | ع)
 * - compact: a single button that flips to the other language (small phones)
 *
 * LanguageProvider writes lang/dir to <html>, so the whole layout flips to RTL.
 */
export default function LanguageToggle({ className = '', showGlobe = false, compact = false }) {
  const { lang, setLang, toggleLang, t } = useLanguage()

  if (compact) {
    const next = LANGUAGES.find((option) => option.code !== lang) ?? LANGUAGES[0]
    return (
      <button
        type="button"
        onClick={toggleLang}
        aria-label={`${t('aria.toggleLanguage')} — ${next.label}`}
        className={`inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1 rounded-lg border border-line px-2 font-heading text-[12px] font-bold text-navy transition-colors hover:bg-surface ${className}`}
      >
        <GlobeIcon className="size-4 text-muted" />
        <span aria-hidden="true">{next.shortLabel}</span>
      </button>
    )
  }

  return (
    <div
      role="group"
      aria-label={t('aria.toggleLanguage')}
      className={`inline-flex items-center gap-0.5 rounded-lg border border-line bg-surface p-0.5 ${className}`}
    >
      {showGlobe && <GlobeIcon className="ms-1.5 size-4 text-muted" />}
      {LANGUAGES.map((option) => {
        const active = lang === option.code
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-pressed={active}
            onClick={() => setLang(option.code)}
            title={option.label}
            className={[
              'min-h-8 cursor-pointer rounded-md px-2.5 font-heading text-[12px] font-bold transition-colors',
              active ? 'bg-navy text-white shadow-xs' : 'text-muted hover:bg-white hover:text-navy',
            ].join(' ')}
          >
            {option.shortLabel}
          </button>
        )
      })}
    </div>
  )
}
