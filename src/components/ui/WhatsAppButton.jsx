import { whatsappHref } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from './Button'
import { WhatsAppIcon } from './Icons'

const variants = {
  solid: 'whatsapp',
  // For light surfaces: outlined in brand-navy, not a second loud green button.
  outline: 'outline',
  // For dark navy/orange surfaces.
  ghost: 'outline-light',
}

export default function WhatsAppButton({
  variant = 'outline',
  size = 'md',
  label,
  message,
  iconOnly = false,
  className = '',
}) {
  const { t, lang } = useLanguage()
  const defaultMessage =
    lang === 'ar'
      ? 'مرحباً، أرغب في الحصول على عرض سعر لخدمة النقل.'
      : 'Hello, I would like a quote for moving services.'
  const text = label ?? t('common.whatsapp')

  if (iconOnly) {
    return (
      <a
        href={whatsappHref(message ?? defaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('aria.whatsappChat')}
        className={`inline-flex size-11 items-center justify-center rounded-lg bg-whatsapp text-white transition hover:bg-[#0b6436] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy ${className}`}
      >
        <WhatsAppIcon className="size-5" />
      </a>
    )
  }

  return (
    <Button
      href={whatsappHref(message ?? defaultMessage)}
      variant={variants[variant] ?? 'outline'}
      size={size}
      className={className}
    >
      <WhatsAppIcon className="size-[18px]" />
      <span className="whitespace-nowrap">{text}</span>
    </Button>
  )
}
