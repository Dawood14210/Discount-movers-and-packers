import { Link, useParams } from 'react-router-dom'
import { AREAS, SERVICES, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import Button from '../components/ui/Button'
import Photo from '../components/ui/Photo'
import Reveal from '../components/ui/Reveal'
import WhatsAppButton from '../components/ui/WhatsAppButton'
import { ArrowRightIcon, CheckIcon, MapPinIcon } from '../components/ui/Icons'
import { FurnitureIcon, HandymanIcon, PackingIcon, ShiftingIcon } from '../components/ui/ServiceIcons'
import NotFound from './NotFound'

const mediaByService = {
  packing: { photo: 'packing', Icon: PackingIcon },
  shifting: { photo: 'hero-truck', Icon: ShiftingIcon },
  handyman: { photo: 'handyman', Icon: HandymanIcon },
  furnitureMoving: { photo: 'furniture', Icon: FurnitureIcon },
}

/** Detail page for one service, e.g. /services/packing */
export default function ServiceDetail() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const service = SERVICES.find((item) => item.slug === slug)
  usePageMeta(service ? `service:${service.slug}` : 'notFound')

  if (!service) return <NotFound />

  const name = t(`services.${service.key}`)
  const { photo, Icon } = mediaByService[service.key]
  const included = t(`servicesContent.${service.key}.included`)
  const steps = t('serviceDetailPage.steps')
  const others = SERVICES.filter((item) => item.slug !== service.slug)

  return (
    <>
      <PageHero
        eyebrow={t('nav.services')}
        title={name}
        subtitle={t(`servicesContent.${service.key}.short`)}
        breadcrumbs={[{ label: t('nav.services'), to: '/services' }, { label: name }]}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <WhatsAppButton
            variant="solid"
            size="lg"
            label={t('serviceDetailPage.quoteLabel')}
            message={t('servicesPage.requestMessage', { service: name })}
            className="w-full sm:w-auto"
          />
          <Button to="/quote" variant="outline" size="lg" className="w-full sm:w-auto">
            {t('common.getQuote')}
          </Button>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-page grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="min-w-0">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
                <Photo
                  name={photo}
                  alt={t(`servicesContent.${service.key}.short`)}
                  priority
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  aspect="16 / 9"
                  className="w-full"
                />
              </div>
            </Reveal>

            <Reveal delay={60}>
              <h2 className="mt-7 flex items-center gap-2.5 text-[clamp(1.3rem,3vw,1.75rem)] text-navy">
                <span className="grid size-9 place-items-center rounded-lg bg-navy text-orange">
                  <Icon className="size-4" />
                </span>
                {t('serviceDetailPage.includedLabel')}
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-line bg-white p-3.5 text-sm leading-snug text-ink/85"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success/10 text-success">
                      <CheckIcon className="size-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={90}>
              <h2 className="mt-8 text-[clamp(1.3rem,3vw,1.75rem)] text-navy">
                {t('serviceDetailPage.stepsLabel')}
              </h2>
              <ol className="mt-4 grid gap-3 sm:grid-cols-3">
                {steps.map(([title, description], index) => (
                  <li key={title} className="card p-4">
                    <span className="font-heading text-xs font-extrabold text-orange-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1.5 font-heading text-sm font-extrabold text-navy">{title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{description}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Sidebar: areas + other services */}
          <Reveal delay={70} className="min-w-0">
            <div className="lg:sticky lg:top-28">
              <div className="card p-4">
                <h2 className="flex items-center gap-1.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
                  <MapPinIcon className="size-3.5 text-orange-700" />
                  {t('serviceDetailPage.areasLabel')}
                </h2>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {AREAS.map((area) => (
                    <li key={area.slug}>
                      <Link
                        to={`/areas/${area.slug}`}
                        className="inline-flex min-h-9 items-center rounded-lg border border-line px-2.5 text-[12.5px] font-medium text-navy/80 transition-colors hover:border-navy/40 hover:text-navy"
                      >
                        {t(`areas.${area.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card mt-4 p-4">
                <h2 className="font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
                  {t('serviceDetailPage.relatedLabel')}
                </h2>
                <ul className="mt-2.5 flex flex-col">
                  {others.map((other) => (
                    <li key={other.slug}>
                      <Link
                        to={`/services/${other.slug}`}
                        className="group flex min-h-11 items-center justify-between gap-2 border-b border-line py-1 font-heading text-sm font-semibold text-navy transition-colors last:border-0 hover:text-orange-700"
                      >
                        {t(`services.${other.key}`)}
                        <ArrowRightIcon className="size-3.5 text-line transition-colors group-hover:text-orange-700 rtl:rotate-180" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                href={whatsappHref(t('servicesPage.requestMessage', { service: name }))}
                variant="whatsapp"
                size="md"
                block
                className="mt-4"
              >
                {t('serviceDetailPage.quoteLabel')}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
