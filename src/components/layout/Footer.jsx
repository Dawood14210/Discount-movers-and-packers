import { Link } from 'react-router-dom'
import { AREAS, PHONE_DISPLAY, PHONE_HREF, SERVICES, whatsappHref } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from '../ui/Button'
import Logo from '../ui/Logo'
import { ArrowRightIcon, ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '../ui/Icons'

const quickLinks = [
  { to: '/', labelKey: 'nav.home' },
  { to: '/services', labelKey: 'nav.services' },
  { to: '/areas', labelKey: 'nav.areas' },
  { to: '/gallery', labelKey: 'nav.gallery' },
  { to: '/about', labelKey: 'nav.about' },
  { to: '/quote', labelKey: 'nav.quote' },
  { to: '/contact', labelKey: 'nav.contact' },
]

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center py-0.5 text-sm text-white/75 transition-colors hover:text-white"
    >
      {children}
    </Link>
  )
}

export default function Footer() {
  const { t, lang } = useLanguage()
  const year = new Date().getFullYear()
  const whatsappMessage =
    lang === 'ar'
      ? 'مرحباً، أرغب في الحصول على عرض سعر لخدمة النقل.'
      : 'Hello, I would like a quote for moving services.'

  return (
    <footer className="mt-auto bg-navy text-white/70">
      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand + primary actions */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">{t('footer.about')}</p>

            <div className="mt-5 flex flex-col gap-2.5 min-[400px]:flex-row min-[400px]:flex-wrap">
              <Button href={PHONE_HREF} variant="primary" size="sm" className="w-full min-[400px]:w-auto">
                <PhoneIcon className="size-4" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </Button>
              <Button
                href={whatsappHref(whatsappMessage)}
                variant="outline-light"
                size="sm"
                className="w-full min-[400px]:w-auto"
              >
                <WhatsAppIcon className="size-4" />
                {t('common.whatsapp')}
              </Button>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label={t('footer.quickLinks')} className="lg:col-span-2">
            <h2 className="font-heading text-[11px] font-extrabold tracking-[0.16em] uppercase text-white">
              {t('footer.quickLinks')}
            </h2>
            <ul className="mt-3.5 flex flex-col">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <FooterLink to={link.to}>{t(link.labelKey)}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label={t('footer.services')} className="lg:col-span-3">
            <h2 className="font-heading text-[11px] font-extrabold tracking-[0.16em] uppercase text-white">
              {t('footer.services')}
            </h2>
            <ul className="mt-3.5 flex flex-col">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <FooterLink to={`/services/${service.slug}`}>{t(`services.${service.key}`)}</FooterLink>
                </li>
              ))}
              <li>
                <FooterLink to="/quote">{t('common.getQuote')}</FooterLink>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-[11px] font-extrabold tracking-[0.16em] uppercase text-white">
              {t('footer.contact')}
            </h2>
            <ul className="mt-3.5 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2.5 font-heading font-bold text-white transition-colors hover:text-orange"
                >
                  <PhoneIcon className="size-4 shrink-0 text-orange" />
                  <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/70 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-orange" />
                  {t('common.whatsapp')}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/60">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-orange" />
                <span className="leading-snug">{t('common.workingHours')}</span>
              </li>
              <li className="flex items-start gap-2.5 text-white/60">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-orange" />
                <span className="leading-snug">{t('common.allUae')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Service areas */}
        <div className="mt-10 border-t border-white/10 pt-7">
          <h2 className="font-heading text-[11px] font-extrabold tracking-[0.16em] uppercase text-white">
            {t('footer.areas')}
          </h2>
          <ul className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2">
            {AREAS.map((area) => (
              <li key={area.slug}>
                <Link
                  to={`/areas/${area.slug}`}
                  className="text-sm text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {t(`areas.${area.key}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/areas"
                className="inline-flex items-center gap-1 text-sm font-semibold text-orange transition-colors hover:text-orange-700 hover:text-[#ffc266]"
              >
                {t('areas.allUae')}
                <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar — right padding keeps the floating WhatsApp button clear */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-1.5 py-5 pe-16 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between sm:pe-24">
          <p>
            © {year} {t('brand.name')}. {t('footer.rights')}
          </p>
          <p className="font-heading font-semibold text-white/75">{t('brand.tagline')}</p>
        </div>
      </div>
    </footer>
  )
}
