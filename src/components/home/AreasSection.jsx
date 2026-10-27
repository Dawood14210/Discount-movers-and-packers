import { Link } from 'react-router-dom'
import { AREAS } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { ArrowRightIcon, MapPinIcon } from '../ui/Icons'

export default function AreasSection() {
  const { t } = useLanguage()

  return (
    <section className="section border-y border-line bg-surface" aria-labelledby="areas-heading">
      <div className="container-page">
        <SectionHeading
          headingId="areas-heading"
          eyebrow={t('home.areas.eyebrow')}
          title={t('home.areas.title')}
          subtitle={t('home.areas.subtitle')}
          action={
            <Button to="/areas" variant="outline" size="md">
              {t('home.areas.cta')}
              <ArrowRightIcon className="size-4 rtl:rotate-180" />
            </Button>
          }
        />

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 xl:grid-cols-4">
          {AREAS.map((area, index) => (
            <Reveal key={area.slug} delay={(index % 4) * 50}>
              <Link
                to={`/areas/${area.slug}`}
                className="card card-hover group flex items-center gap-3 p-3.5"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy/[0.05] text-navy-700 transition-colors group-hover:bg-orange-100 group-hover:text-orange-700">
                  <MapPinIcon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-heading text-sm font-extrabold text-navy">
                    {t(`areas.${area.key}`)}
                  </span>
                  <span className="block truncate text-[12px] text-muted">
                    {t('home.areas.cardNote')}
                  </span>
                </span>
                <ArrowRightIcon className="size-4 shrink-0 text-line transition-colors group-hover:text-orange-700 rtl:rotate-180" />
              </Link>
            </Reveal>
          ))}

          <Reveal delay={AREAS.length * 50} className="sm:col-span-2 lg:col-span-1">
            <div className="flex h-full flex-col justify-center gap-1 rounded-xl border border-orange/40 bg-orange-100/60 p-4">
              <p className="font-heading text-sm font-extrabold text-navy">{t('home.areas.allUae')}</p>
              <p className="text-[12px] leading-snug text-navy-700/80">{t('home.areas.allUaeNote')}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
