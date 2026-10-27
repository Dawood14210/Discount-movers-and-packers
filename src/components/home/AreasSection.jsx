import { Link } from 'react-router-dom'
import { AREAS } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { ArrowRightIcon, CheckIcon, MapPinIcon } from '../ui/Icons'

export default function AreasSection() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20" aria-labelledby="areas-heading">
      {/* faint map-style dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(var(--color-navy)_0.6px,transparent_0.6px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]"
      />

      <div className="container-page relative">
        <SectionHeading
          headingId="areas-heading"
          eyebrow={t('home.areas.eyebrow')}
          title={t('home.areas.title')}
          subtitle={t('home.areas.subtitle')}
          action={
            <Link
              to="/areas"
              className="group inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-navy transition hover:text-gold"
            >
              {t('home.areas.cta')}
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>
          }
        />

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {AREAS.map((area, index) => (
            <Reveal key={area.slug} delay={index * 55}>
              <Link
                to={`/areas/${area.slug}`}
                className="group flex h-full items-center gap-3 rounded-xl border border-navy/10 bg-white/90 p-3.5 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-[var(--shadow-card)]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy/[0.05] text-navy/50 transition-colors duration-200 group-hover:bg-gold/15 group-hover:text-gold">
                  <MapPinIcon className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-heading text-sm font-semibold text-navy">
                    {t(`areas.${area.key}`)}
                  </span>
                  <span className="block text-[11px] text-navy/40">{t('home.areas.cardNote')}</span>
                </span>
              </Link>
            </Reveal>
          ))}

          {/* "All UAE" highlight card */}
          <Reveal delay={AREAS.length * 55} className="sm:col-span-2 lg:col-span-1">
            <div className="flex h-full flex-col justify-center gap-2 rounded-xl border border-gold/40 bg-gold/[0.08] p-4">
              <p className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-navy">
                <CheckIcon className="size-4 text-gold" />
                {t('home.areas.allUae')}
              </p>
              <p className="text-[11px] leading-snug text-navy/55">{t('home.areas.allUaeNote')}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
