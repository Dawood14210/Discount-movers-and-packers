import { PHONE_HREF, PHONE_TEL } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { PhoneIcon } from './Icons'

const sizes = {
  sm: 'h-9 px-3.5 text-[13px] gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-13 px-7 text-[15px] gap-2.5',
}

/**
 * Red "Call Now" call-to-action. Renders a tel: link so it works on every
 * phone with a single tap.
 */
export default function CallButton({
  size = 'md',
  label,
  iconOnly = false,
  className = '',
  showIcon = true,
}) {
  const { t } = useLanguage()
  const text = label ?? t('common.callNow')
  const compact = iconOnly || !text

  return (
    <a
      href={PHONE_HREF}
      aria-label={compact ? `${t('common.callNow')} ${PHONE_TEL}` : undefined}
      className={[
        'inline-flex shrink-0 items-center justify-center rounded-full bg-brand-red font-heading font-semibold text-white',
        'shadow-[var(--shadow-cta)] transition duration-200',
        'hover:bg-brand-red-600 hover:-translate-y-0.5 active:translate-y-0',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red',
        compact ? 'size-10 p-0' : sizes[size],
        className,
      ].join(' ')}
    >
      {showIcon && <PhoneIcon className={compact ? 'size-[18px]' : 'size-4'} />}
      {!compact && <span className="whitespace-nowrap">{text}</span>}
    </a>
  )
}
