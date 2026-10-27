import { PHONE_HREF, PHONE_TEL } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from './Button'
import { PhoneIcon } from './Icons'

/**
 * Primary "Call Now" action (navy on light surfaces, orange in the header CTA).
 * Renders a tel: link so a single tap dials on a phone.
 */
export default function CallButton({
  size = 'md',
  label,
  iconOnly = false,
  className = '',
  showIcon = true,
  variant = 'secondary',
}) {
  const { t } = useLanguage()
  const text = label ?? t('common.callNow')
  const compact = iconOnly || !text

  if (compact) {
    return (
      <a
        href={PHONE_HREF}
        aria-label={`${t('common.callNow')} ${PHONE_TEL}`}
        className={`inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy text-white transition hover:bg-navy-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange ${className}`}
      >
        <PhoneIcon className="size-[18px]" />
      </a>
    )
  }

  return (
    <Button href={PHONE_HREF} variant={variant} size={size} className={className}>
      {showIcon && <PhoneIcon className="size-[18px]" />}
      <span className="whitespace-nowrap">{text}</span>
    </Button>
  )
}
