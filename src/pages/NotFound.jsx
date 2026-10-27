import { Link } from 'react-router-dom'
import { AREAS, PHONE_DISPLAY, PHONE_HREF, SERVICES } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import CtaBanner from '../components/sections/CtaBanner'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { ArrowRightIcon, PhoneIcon } from '../components/ui/Icons'

export default function NotFound() {
  const { t } = useLanguage()
  usePageMeta('notFound')

  const quickLinks = [
    ['/services', t('nav.services')],
    ['/areas', t('nav.areas')],
    ['/gallery', t('nav.gallery')],
    ['/quote', t('nav.quote')],
    ['/about', t('nav.about')],
    ['/contact', t('nav.contact')],
  ]
  const serviceLinks = SERVICES.map((service) => ({
    to: `/services/${service.slug}`,
    label: t(`services.${service.key}`),
  }))
  const areaLinks = AREAS.filter((area) => ['dubai', 'abu-dhabi', 'sharjah'].includes(area.slug)).map(
    (area) => ({ to: `/areas/${area.slug}`, label: t(`areas.${area.key}`) }),
  )

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page py-12 sm:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-12">
            <div className="min-w-0">
              <p className="eyebrow">
                <span aria-hidden="true" className="h-px w-6 bg-current" />
                {t('pages.notFound.eyebrow')}
              </p>
              <h1 className="mt-3 text-[clamp(1.9rem,5vw,3rem)] text-navy">
                {t('pages.notFound.title')}
              </h1>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                {t('pages.notFound.subtitle')}
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Button to="/" variant="primary" size="md" className="w-full sm:w-auto">
                  {t('common.backHome')}
                </Button>
                <Button href={PHONE_HREF} variant="secondary" size="md" className="w-full sm:w-auto">
                  <PhoneIcon className="size-4" />
                  <span dir="ltr">{PHONE_DISPLAY}</span>
                </Button>
                <Button to="/quote" variant="outline" size="md" className="w-full sm:w-auto">
                  {t('common.getQuote')}
                </Button>
              </div>
            </div>

            <Reveal delay={60} className="min-w-0">
              <div className="card p-5">
                <h2 className="font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
                  {t('footer.quickLinks')}
                </h2>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
                  {quickLinks.map(([to, label]) => (
                    <li key={to}>
                      <Link
                        to={to}
                        className="inline-flex min-h-10 items-center gap-1.5 font-heading text-sm font-semibold text-navy transition-colors hover:text-orange-700"
                      >
                        {label}
                        <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <h2 className="mt-4 font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
                  {t('footer.services')}
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {[...serviceLinks, ...areaLinks].map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="inline-flex min-h-9 items-center rounded-lg border border-line px-2.5 text-[12.5px] font-medium text-navy/80 transition-colors hover:border-navy/40 hover:text-navy"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
