import { Link } from 'react-router-dom'
import { SERVICES } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { ArrowRightIcon } from '../ui/Icons'
import { FurnitureIcon, HandymanIcon, PackingIcon, ShiftingIcon } from '../ui/ServiceIcons'

const iconByService = {
  packing: PackingIcon,
  shifting: ShiftingIcon,
  handyman: HandymanIcon,
  furnitureMoving: FurnitureIcon,
}

export default function ServicesStrip() {
  const { t } = useLanguage()

  return (
    <section className="relative bg-white py-12 sm:py-16 lg:py-20" aria-labelledby="services-heading">
      <div className="container-page">
        <SectionHeading
          headingId="services-heading"
          eyebrow={t('home.services.eyebrow')}
          title={t('home.services.title')}
          subtitle={t('home.services.subtitle')}
          action={
            <Link
              to="/services"
              className="group inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-navy transition hover:text-gold"
            >
              {t('home.services.viewAll')}
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>
          }
        />

        <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = iconByService[service.key]
            const name = t(`services.${service.key}`)

            return (
              <Reveal as="li" key={service.slug} delay={index * 70} className="h-full">
                <Link
                  to={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:border-gold/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:p-6"
                >
                  {/* gold top rule that fills in on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-400 transition-transform duration-300 group-hover:scale-x-100 ltr:origin-left rtl:origin-right"
                  />

                  <span className="grid size-11 place-items-center rounded-xl bg-navy text-gold transition-colors duration-200 group-hover:bg-navy-600 sm:size-12">
                    <Icon className="size-5.5 sm:size-6" />
                  </span>

                  <h3 className="mt-4 font-heading text-base font-bold text-navy sm:text-[17px]">
                    {name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-navy/55">
                    {t(`home.services.${service.key}Desc`)}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-azure opacity-0 transition-opacity duration-200 group-hover:opacity-100 max-sm:opacity-100">
                    <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                    {t('common.viewAll')}
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
