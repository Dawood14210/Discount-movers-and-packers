import { AREAS, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageTitle from '../hooks/usePageTitle'
import CtaBanner from '../components/sections/CtaBanner'
import PageHero from '../components/layout/PageHero'
import Reveal from '../components/ui/Reveal'
import { ArrowRightIcon, MapPinIcon } from '../components/ui/Icons'

export default function Areas() {
  const { t } = useLanguage()
  usePageTitle(t('areasPage.title'))

  return (
    <>
      <PageHero
        eyebrow={t('areasPage.eyebrow')}
        title={t('areasPage.title')}
        subtitle={t('areasPage.subtitle')}
        breadcrumbs={[{ label: t('nav.areas') }]}
      />

      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <div className="container-page">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
            {AREAS.map((area, index) => {
              const name = t(`areas.${area.key}`)

              return (
                <Reveal key={area.slug} delay={(index % 2) * 70}>
                  <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
                    <header className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-9 place-items-center rounded-lg bg-navy/[0.05] text-gold">
                          <MapPinIcon className="size-4" />
                        </span>
                        <h2 className="font-heading text-lg font-extrabold tracking-tight text-navy">
                          {name}
                        </h2>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-heading text-2xl font-extrabold text-navy/10 tabular-nums"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </header>

                    <dl className="mt-4 space-y-3">
                      <div>
                        <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-gold">
                          {t('areasPage.withinLabel')}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-navy/65">
                          {t(`areasPage.within.${area.key}`)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-gold">
                          {t('areasPage.betweenLabel')}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-navy/65">
                          {t(`areasPage.between.${area.key}`)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold tracking-[0.16em] uppercase text-navy/35">
                          {t('areasPage.localLabel')}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-navy/45">
                          {t(`areasPage.highlights.${area.key}`)}
                        </dd>
                      </div>
                    </dl>

                    <a
                      href={whatsappHref(t('areasPage.quoteMessage', { area: name }))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-azure transition hover:text-navy"
                    >
                      {t('areasPage.quoteLink', { area: name })}
                      <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                    </a>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={80}>
            <p className="mt-6 rounded-xl border border-dashed border-navy/15 bg-navy/[0.02] px-4 py-3 text-xs leading-relaxed text-navy/55">
              {t('areasPage.note')}
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
