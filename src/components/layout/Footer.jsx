import { Link } from 'react-router-dom'
import { AREAS, PHONE_DISPLAY, PHONE_HREF, SERVICES } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import CallButton from '../ui/CallButton'
import Logo from '../ui/Logo'
import WhatsAppButton from '../ui/WhatsAppButton'
import { ArrowRightIcon, ClockIcon, MapPinIcon, PhoneIcon } from '../ui/Icons'

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors hover:text-gold-200"
    >
      <span
        aria-hidden="true"
        className="me-1 h-px w-0 bg-gold transition-all duration-200 group-hover:w-3"
      />
      {children}
    </Link>
  )
}

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-auto bg-navy text-white/70">
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent"
      />

      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{t('footer.about')}</p>
            <p className="mt-5 font-heading text-sm font-semibold text-gold">{t('brand.tagline')}</p>
            <div className="mt-5 flex flex-col gap-2.5 min-[400px]:flex-row min-[400px]:flex-wrap">
              <CallButton size="sm" className="w-full min-[400px]:w-auto" />
              <WhatsAppButton variant="ghost" size="sm" className="w-full min-[400px]:w-auto" />
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label={t('footer.quickLinks')} className="lg:col-span-2">
            <h2 className="font-heading text-xs font-bold tracking-[0.18em] uppercase text-white">
              {t('footer.quickLinks')}
            </h2>
            <div className="mt-4 flex flex-col items-start gap-2.5">
              <FooterLink to="/">{t('nav.home')}</FooterLink>
              <FooterLink to="/services">{t('nav.services')}</FooterLink>
              <FooterLink to="/areas">{t('nav.areas')}</FooterLink>
              <FooterLink to="/gallery">{t('nav.gallery')}</FooterLink>
              <FooterLink to="/about">{t('nav.about')}</FooterLink>
              <FooterLink to="/quote">{t('nav.quote')}</FooterLink>
              <FooterLink to="/contact">{t('nav.contact')}</FooterLink>
            </div>
          </nav>

          {/* Services */}
          <nav aria-label={t('footer.services')} className="lg:col-span-3">
            <h2 className="font-heading text-xs font-bold tracking-[0.18em] uppercase text-white">
              {t('footer.services')}
            </h2>
            <div className="mt-4 flex flex-col items-start gap-2.5">
              {SERVICES.map((service) => (
                <FooterLink key={service.slug} to={`/services/${service.slug}`}>
                  {t(`services.${service.key}`)}
                </FooterLink>
              ))}
            </div>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-bold tracking-[0.18em] uppercase text-white">
              {t('footer.contact')}
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2.5 font-heading font-semibold text-white transition hover:text-gold-200"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/8 text-gold">
                    <PhoneIcon className="size-4" />
                  </span>
                  <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/8 text-gold">
                  <ClockIcon className="size-4" />
                </span>
                <span className="pt-1.5 leading-snug">{t('common.workingHours')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/8 text-gold">
                  <MapPinIcon className="size-4" />
                </span>
                <span className="pt-1.5 leading-snug">{t('common.allUae')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Areas strip */}
        <div className="mt-10 border-t border-white/10 pt-7">
          <h2 className="font-heading text-xs font-bold tracking-[0.18em] uppercase text-white/80">
            {t('footer.areas')}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {AREAS.map((area) => (
              <li key={area.slug}>
                <Link
                  to={`/areas/${area.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-xs font-medium text-white/70 transition hover:border-gold/60 hover:text-gold-200"
                >
                  {t(`areas.${area.key}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/areas"
                className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1.5 text-xs font-semibold text-gold-200 transition hover:bg-gold/25"
              >
                {t('areas.allUae')}
                <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
              </Link>
            </li>
          </ul>
          <p className="mt-3 text-xs text-white/45">{t('footer.areasNote')}</p>
        </div>
      </div>

      {/* Bottom bar — extra right padding keeps the floating WhatsApp button clear */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 pr-16 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between md:pr-24">
          <p>
            © {year} {t('brand.name')}. {t('footer.rights')}
          </p>
          <p className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            {t('brand.tagline')}
          </p>
        </div>
      </div>
    </footer>
  )
}
