import { Link, useParams } from 'react-router-dom'
import { AREAS, SERVICES, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import WhatsAppButton from '../components/ui/WhatsAppButton'
import { ArrowRightIcon, MapPinIcon } from '../components/ui/Icons'
import NotFound from './NotFound'

/** Detail page for one area, e.g. /areas/dubai */
export default function AreaDetail() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const area = AREAS.find((item) => item.slug === slug)
  usePageMeta(area ? `area:${area.slug}` : 'notFound')

  if (!area) return <NotFound />

  const name = t(`areas.${area.key}`)
  const others = AREAS.filter((item) => item.slug !== area.slug)

  const blocks = [
    { key: 'within', label: t('areaDetailPage.withinLabel', { area: name }) },
    { key: 'between', label: t('areaDetailPage.betweenLabel') },
    { key: 'highlights', label: t('areaDetailPage.localLabel') },
  ]

  return (
    <>
      <PageHero
        eyebrow={t('areasPage.eyebrow')}
        title={name}
        subtitle={t(`areasPage.between.${area.key}`)}
        breadcrumbs={[{ label: t('nav.areas'), to: '/areas' }, { label: name }]}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <WhatsAppButton
            variant="solid"
            size="lg"
            label={t('areaDetailPage.quoteLabel', { area: name })}
            message={t('areasPage.quoteMessage', { area: name })}
            className="w-full sm:w-auto"
          />
          <Button to="/quote" variant="outline" size="lg" className="w-full sm:w-auto">
            {t('common.getQuote')}
          </Button>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-page grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="min-w-0">
            <dl className="flex flex-col gap-3">
              {blocks.map((block, index) => (
                <Reveal key={block.key} delay={index * 60}>
                  <div className="card p-5">
                    <dt className="flex items-center gap-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy-700">
                      <MapPinIcon className="size-3.5 text-orange-700" />
                      {block.label}
                    </dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-muted">
                      {t(`areasPage.${block.key}.${area.key}`)}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>

            <Reveal delay={90}>
              <h2 className="mt-8 text-[clamp(1.3rem,3vw,1.75rem)] text-navy">
                {t('areaDetailPage.servicesLabel')}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="card card-hover group flex min-h-14 items-center justify-between gap-2 p-4 font-heading text-sm font-extrabold text-navy transition-colors hover:text-orange-700"
                    >
                      {t(`services.${service.key}`)}
                      <ArrowRightIcon className="size-4 text-line transition-colors group-hover:text-orange-700 rtl:rotate-180" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={70} className="min-w-0">
            <div className="card p-4">
              <h2 className="font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
                {t('areaDetailPage.otherAreas')}
              </h2>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link
                      to={`/areas/${other.slug}`}
                      className="inline-flex min-h-9 items-center rounded-lg border border-line px-2.5 text-[12.5px] font-medium text-navy/80 transition-colors hover:border-navy/40 hover:text-navy"
                    >
                      {t(`areas.${other.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{t('areaDetailPage.coverageNote')}</p>
            </div>

            <Button
              href={whatsappHref(t('areasPage.quoteMessage', { area: name }))}
              variant="whatsapp"
              size="md"
              block
              className="mt-4"
            >
              {t('areaDetailPage.quoteLabel', { area: name })}
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
