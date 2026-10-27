import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'

/**
 * PLACEHOLDER LOGO
 * ----------------------------------------------------------------------------
 * A temporary SVG mark: red "DM" letters under a gold house roof with a small
 * truck beneath. Swap the <svg> block for the real logo file when it is ready
 * (drop it in /public and use <img src="/logo.svg" … />, or keep this component
 * and just replace the artwork — the layout around it will not change).
 *
 * variant: 'dark'  → for light backgrounds (navy text)
 *          'light' → for the navy footer (white text)
 */
function LogoMark({ className = '', tone = 'dark' }) {
  const isLight = tone === 'light'
  return (
    <svg
      viewBox="0 0 96 76"
      className={className}
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      {/* house roof */}
      <path
        d="M8 25 48 4l40 21"
        fill="none"
        stroke="#C9A24B"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* "DM" letters */}
      <text
        x="48"
        y="52"
        textAnchor="middle"
        fontFamily="Poppins, Montserrat, Arial, sans-serif"
        fontSize="30"
        fontWeight="800"
        letterSpacing="0.5"
        fill="#E31B23"
      >
        DM
      </text>
      {/* small truck */}
      <g transform="translate(30 56)">
        <rect x="0" y="0" width="21" height="10" rx="1.5" fill={isLight ? '#E8EBF3' : '#0B1630'} />
        <path d="M23 3h6l5 5v2H23z" fill={isLight ? '#E8EBF3' : '#0B1630'} />
        <circle cx="7" cy="12" r="3" fill={isLight ? '#E8EBF3' : '#0B1630'} />
        <circle cx="7" cy="12" r="1.1" fill={isLight ? '#0B1630' : '#fff'} />
        <circle cx="28" cy="12" r="3" fill={isLight ? '#E8EBF3' : '#0B1630'} />
        <circle cx="28" cy="12" r="1.1" fill={isLight ? '#0B1630' : '#fff'} />
      </g>
    </svg>
  )
}

export default function Logo({ variant = 'dark', className = '' }) {
  const { t } = useLanguage()
  const isLight = variant === 'light'

  return (
    <Link
      to="/"
      aria-label={t('aria.homeLink')}
      className={`group flex items-center gap-2.5 sm:gap-3 ${className}`}
    >
      <LogoMark className="h-10 w-auto shrink-0 sm:h-11" tone={variant} />
      <span className="hidden min-w-0 flex-col leading-none min-[360px]:flex">
        <span
          className={`font-heading text-[15px] font-extrabold tracking-tight sm:text-base ${
            isLight ? 'text-white' : 'text-navy'
          }`}
        >
          {t('brand.short')}
        </span>
        <span
          className={`mt-1 hidden font-heading text-[9px] font-semibold tracking-[0.18em] uppercase min-[400px]:block sm:text-[10px] ${
            isLight ? 'text-gold-400' : 'text-gold'
          }`}
        >
          {t('brand.sub')}
        </span>
      </span>
    </Link>
  )
}
