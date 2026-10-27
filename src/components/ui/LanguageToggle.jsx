import { LANGUAGES } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { GlobeIcon } from './Icons'

/**
 * Language switcher.
 *
 * - Default: segmented control (EN | ع).
 * - `compact`: a single button that flips to the other language — used in the
 *   header on the smallest screens so the sticky bar never overflows.
 *
 * Changing the language updates <html lang/dir> inside LanguageContext, which
 * flips the entire layout to RTL — no per-component RTL work needed.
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
        title={`${t('aria.toggleLanguage')} — ${next.label}`}
        className={`inline-flex h-10 cursor-pointer items-center gap-1 rounded-full border border-navy/12 bg-navy/[0.03] px-2.5 font-heading text-[11px] font-bold text-navy transition hover:bg-navy/5 ${className}`}
      >
        <GlobeIcon className="size-4 text-navy/55" />
        <span>{next.shortLabel}</span>
      </button>
    )
  }

  return (
    <div
      role="group"
      aria-label={t('aria.toggleLanguage')}
      className={`inline-flex items-center gap-1 rounded-full border border-navy/12 bg-navy/[0.03] p-0.5 ${className}`}
    >
      {showGlobe && <GlobeIcon className="ms-2 size-4 text-navy/50" />}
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
              'cursor-pointer rounded-full px-2.5 py-1 font-heading text-[11px] font-semibold transition sm:px-3 sm:text-xs',
              active
                ? 'bg-navy text-white shadow-sm'
                : 'text-navy/60 hover:bg-navy/5 hover:text-navy',
            ].join(' ')}
          >
            {option.shortLabel}
          </button>
        )
      })}
    </div>
  )
}
