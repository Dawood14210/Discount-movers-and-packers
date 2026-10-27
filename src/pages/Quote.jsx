import { PHONE_DISPLAY, PHONE_HREF } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import QuoteForm from '../components/quote/QuoteForm'
import Reveal from '../components/ui/Reveal'
import { CheckIcon, ClockIcon, PhoneIcon } from '../components/ui/Icons'

export default function Quote() {
  const { t } = useLanguage()
  usePageMeta('quote')

  const points = [t('quotePage.formNote'), t('contactPage.hoursValue'), t('home.trust.quote')]

  return (
    <>
      <PageHero
        eyebrow={t('quotePage.eyebrow')}
        title={t('quotePage.title')}
        subtitle={t('quotePage.subtitle')}
        breadcrumbs={[{ label: t('nav.quote') }]}
      />

      <section className="section" aria-label={t('quotePage.title')}>
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[0.68fr_1.32fr] lg:items-start lg:gap-10">
            {/* Side notes */}
            <Reveal className="min-w-0 lg:sticky lg:top-28">
              <ul className="flex flex-col gap-2.5">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success/10 text-success">
                      <CheckIcon className="size-3" />
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="card mt-5 p-4">
                <p className="font-heading text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-muted">
                  {t('contactPage.phoneLabel')}
                </p>
                <a
                  href={PHONE_HREF}
                  dir="ltr"
                  className="mt-1 flex items-center gap-2 font-heading text-xl font-extrabold tracking-tight text-navy transition-colors hover:text-orange-700"
                >
                  <PhoneIcon className="size-4 shrink-0 text-orange-700" />
                  {PHONE_DISPLAY}
                </a>
                <p className="mt-2 flex items-start gap-1.5 text-[12.5px] text-muted">
                  <ClockIcon className="mt-0.5 size-3.5 shrink-0" />
                  {t('contactPage.hoursValue')}
                </p>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={70} className="min-w-0">
              <QuoteForm />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
