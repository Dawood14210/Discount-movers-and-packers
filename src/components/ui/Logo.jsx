import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'

/**
 * PLACEHOLDER LOGO
 * ----------------------------------------------------------------------------
 * The original mark: red "DM" letters under a house roof, with a small truck.
 * It is preserved as-is (the red stays inside the mark) and sits next to a
 * corporate navy wordmark. Swap the <LogoMark> artwork for the real logo file
 * when it is available — the lockup, spacing and variants stay the same.
 *
 * variant: 'dark'  → navy wordmark, for white surfaces
 *          'light' → white wordmark, for the navy footer
 */
function LogoMark({ className = '', tone = 'dark' }) {
  const isLight = tone === 'light'
  const truck = isLight ? '#E8EDF3' : '#102A43'

  return (
    <svg viewBox="0 0 96 76" className={className} role="img" aria-hidden="true" focusable="false">
      {/* house roof */}
      <path
        d="M8 25 48 4l40 21"
        fill="none"
        stroke="#F5A623"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* red "DM" letters — original brand colour */}
      <text
        x="48"
        y="52"
        textAnchor="middle"
        fontFamily="Manrope, Inter, Arial, sans-serif"
        fontSize="30"
        fontWeight="800"
        letterSpacing="0.5"
        fill="#E31B23"
      >
        DM
      </text>
      {/* small truck */}
      <g transform="translate(30 56)">
        <rect x="0" y="0" width="21" height="10" rx="1.5" fill={truck} />
        <path d="M23 3h6l5 5v2H23z" fill={truck} />
        <circle cx="7" cy="12" r="3" fill={truck} />
        <circle cx="7" cy="12" r="1.1" fill={isLight ? '#102A43' : '#fff'} />
        <circle cx="28" cy="12" r="3" fill={truck} />
        <circle cx="28" cy="12" r="1.1" fill={isLight ? '#102A43' : '#fff'} />
      </g>
    </svg>
  )
}

export default function Logo({ variant = 'dark', className = '', size = 'md' }) {
  const { t } = useLanguage()
  const isLight = variant === 'light'
  const markSize = size === 'sm' ? 'h-8' : 'h-9 sm:h-10'

  return (
    <Link
      to="/"
      aria-label={t('aria.homeLink')}
      className={`group flex min-w-0 items-center gap-2.5 ${className}`}
    >
      <LogoMark className={`${markSize} w-auto shrink-0`} tone={variant} />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-heading text-[15px] font-extrabold tracking-tight sm:text-base ${
            isLight ? 'text-white' : 'text-navy'
          }`}
        >
          {t('brand.short')}
        </span>
        <span
          className={`mt-[5px] hidden font-heading text-[10px] font-bold tracking-[0.16em] uppercase min-[360px]:block ${
            isLight ? 'text-orange' : 'text-muted'
          }`}
        >
          {t('brand.sub')}
        </span>
      </span>
    </Link>
  )
}
