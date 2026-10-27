import { Link } from 'react-router-dom'
import { SERVICES } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from '../ui/Button'
import Photo from '../ui/Photo'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { ArrowRightIcon } from '../ui/Icons'

/** Photo + short label per service — real photos, consistent 16:10 crop. */
const SERVICE_MEDIA = {
  packing: 'packing',
  shifting: 'hero-truck',
  handyman: 'handyman',
  furnitureMoving: 'furniture',
}

export default function ServicesStrip() {
  const { t } = useLanguage()

  return (
    <section className="section" aria-labelledby="services-heading">
      <div className="container-page">
        <SectionHeading
          headingId="services-heading"
          eyebrow={t('home.services.eyebrow')}
          title={t('home.services.title')}
          subtitle={t('home.services.subtitle')}
          action={
            <Button to="/services" variant="outline" size="md">
              {t('home.services.viewAll')}
              <ArrowRightIcon className="size-4 rtl:rotate-180" />
            </Button>
          }
        />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {SERVICES.map((service, index) => {
            const name = t(`services.${service.key}`)

            return (
              <Reveal as="li" key={service.slug} delay={index * 60} className="h-full">
                <Link
                  to={`/services/${service.slug}`}
                  className="card card-hover group flex h-full flex-col overflow-hidden focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <div className="relative overflow-hidden bg-surface">
                    <Photo
                      name={SERVICE_MEDIA[service.key]}
                      alt=""
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                      aspect="16 / 10"
                      className="w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-line"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="font-heading text-[17px] font-extrabold text-navy">{name}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                      {t(`home.services.${service.key}Desc`)}
                    </p>
                    <span className="mt-3.5 inline-flex items-center gap-1.5 font-heading text-[13px] font-bold text-navy transition-colors group-hover:text-orange-700">
                      {t('common.viewAll')}
                      <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
