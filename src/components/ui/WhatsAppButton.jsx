import { whatsappHref } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { WhatsAppIcon } from './Icons'

const variants = {
  // Solid WhatsApp green
  solid: 'bg-whatsapp text-white hover:bg-[#1eb856]',
  // Outlined, for use on white
  outline: 'border border-navy/15 bg-white text-navy hover:border-whatsapp hover:text-[#128C4A]',
  // For dark backgrounds
  ghost: 'border border-white/25 text-white hover:border-whatsapp hover:text-whatsapp',
}

const sizes = {
  sm: 'h-9 px-3.5 text-[13px] gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-13 px-7 text-[15px] gap-2.5',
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

  return (
    <a
      href={whatsappHref(message ?? defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={iconOnly ? t('aria.whatsappChat') : undefined}
      className={[
        'inline-flex shrink-0 items-center justify-center rounded-full font-heading font-semibold transition duration-200',
        'hover:-translate-y-0.5 active:translate-y-0',
        variants[variant],
        iconOnly ? 'size-10 p-0' : sizes[size],
        className,
      ].join(' ')}
    >
      <WhatsAppIcon className={iconOnly ? 'size-[19px]' : 'size-[17px]'} />
      {!iconOnly && <span className="whitespace-nowrap">{text}</span>}
    </a>
  )
}
