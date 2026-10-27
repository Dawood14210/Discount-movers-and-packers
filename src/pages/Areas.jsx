import { Link } from 'react-router-dom'
import { AREAS, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import Reveal from '../components/ui/Reveal'
import { ArrowRightIcon, MapPinIcon } from '../components/ui/Icons'

export default function Areas() {
  const { t } = useLanguage()
  usePageMeta('areas')

  return (
    <>
      <PageHero
        eyebrow={t('areasPage.eyebrow')}
        title={t('areasPage.title')}
        subtitle={t('areasPage.subtitle')}
        breadcrumbs={[{ label: t('nav.areas') }]}
      />

      <section className="section">
        <div className="container-page">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
            {AREAS.map((area, index) => {
              const name = t(`areas.${area.key}`)

              return (
                <Reveal key={area.slug} delay={(index % 2) * 60}>
                  <article className="card card-hover flex h-full flex-col p-5 sm:p-6">
                    <header className="flex items-start justify-between gap-3 border-b border-line pb-3.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-orange-100 text-orange-700">
                          <MapPinIcon className="size-4" />
                        </span>
                        <h2 className="truncate font-heading text-[17px] font-extrabold text-navy">
                          {name}
                        </h2>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-heading text-lg font-extrabold text-line"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </header>

                    <dl className="mt-4 space-y-3.5">
                      <div>
                        <dt className="font-heading text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-navy-700">
                          {t('areasPage.withinLabel')}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-muted">
                          {t(`areasPage.within.${area.key}`)}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-heading text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-navy-700">
                          {t('areasPage.betweenLabel')}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-muted">
                          {t(`areasPage.between.${area.key}`)}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-heading text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-muted">
                          {t('areasPage.localLabel')}
                        </dt>
                        <dd className="mt-1 text-[13px] leading-relaxed text-muted">
                          {t(`areasPage.highlights.${area.key}`)}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
                      <a
                        href={whatsappHref(t('areasPage.quoteMessage', { area: name }))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 font-heading text-[13px] font-bold text-navy underline decoration-orange decoration-2 underline-offset-4 transition-colors hover:text-orange-700"
                      >
                        {t('areasPage.quoteLink', { area: name })}
                      </a>
                      <Link
                        to={`/areas/${area.slug}`}
                        className="inline-flex min-h-10 items-center gap-1 font-heading text-[13px] font-semibold text-muted transition-colors hover:text-navy"
                      >
                        {t('common.viewAll')}
                        <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={60}>
            <p className="mt-6 rounded-lg border border-line bg-surface px-4 py-3 text-[13px] leading-relaxed text-muted">
              {t('areasPage.note')}
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
