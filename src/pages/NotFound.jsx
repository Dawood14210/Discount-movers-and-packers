import { Link } from 'react-router-dom'
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, AREAS } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import CallButton from '../components/ui/CallButton'
import WhatsAppButton from '../components/ui/WhatsAppButton'
import Reveal from '../components/ui/Reveal'
import { ArrowRightIcon, PhoneIcon } from '../components/ui/Icons'

export default function NotFound() {
  const { t } = useLanguage()
  usePageMeta('notFound')

  const popularServices = SERVICES.filter((s) => s.slug === 'shifting' || s.slug === 'packing')
  const popularAreas = AREAS.filter((a) => ['dubai', 'abu-dhabi', 'sharjah'].includes(a.slug))

  return (
    <>
      <PageHero
        eyebrow={t('pages.notFound.eyebrow')}
        title={t('pages.notFound.title')}
        subtitle={t('pages.notFound.subtitle')}
        breadcrumbs={[{ label: t('pages.notFound.title') }]}
      />

      <section className="bg-white py-10 sm:py-14" aria-label={t('pages.notFound.title')}>
        <div className="container-page grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <Reveal>
            <p
              aria-hidden="true"
              className="font-heading text-[clamp(4rem,22vw,8rem)] leading-none font-extrabold tracking-tight text-navy/8"
            >
              404
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-navy/60">
              {t('pages.notFound.subtitle')}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/"
                className="inline-flex h-11 items-center justify-center rounded-full bg-navy px-6 font-heading text-sm font-semibold text-white transition hover:bg-navy-600"
              >
                {t('common.backHome')}
              </Link>
              <CallButton size="md" />
              <WhatsAppButton variant="outline" size="md" />
            </div>

            <a
              href={PHONE_HREF}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy/60 transition hover:text-brand-red"
            >
              <PhoneIcon className="size-4 text-navy/35" />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-2xl border border-navy/10 bg-navy/[0.02] p-5">
              <h2 className="font-heading text-xs font-bold tracking-[0.16em] uppercase text-navy/45">
                {t('footer.quickLinks')}
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  ['/services', t('nav.services')],
                  ['/areas', t('nav.areas')],
                  ['/gallery', t('nav.gallery')],
                  ['/quote', t('nav.quote')],
                  ['/about', t('nav.about')],
                  ['/contact', t('nav.contact')],
                ].map(([to, label]) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-navy/70 transition hover:text-navy"
                    >
                      {label}
                      <ArrowRightIcon className="size-3.5 text-gold opacity-0 transition group-hover:opacity-100 rtl:rotate-180" />
                    </Link>
                  </li>
                ))}
              </ul>

              <h2 className="mt-5 font-heading text-xs font-bold tracking-[0.16em] uppercase text-navy/45">
                {t('footer.services')}
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {popularServices.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="rounded-full border border-navy/12 px-2.5 py-1 text-xs font-medium text-navy/70 transition hover:border-gold/60 hover:text-navy"
                  >
                    {t(`services.${service.key}`)}
                  </Link>
                ))}
                {popularAreas.map((area) => (
                  <Link
                    key={area.slug}
                    to={`/areas/${area.slug}`}
                    className="rounded-full border border-navy/12 px-2.5 py-1 text-xs font-medium text-navy/70 transition hover:border-gold/60 hover:text-navy"
                  >
                    {t(`areas.${area.key}`)}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
