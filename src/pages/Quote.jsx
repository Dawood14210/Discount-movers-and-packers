import { useLanguage } from '../i18n/LanguageContext'
import usePageTitle from '../hooks/usePageTitle'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import QuoteForm from '../components/quote/QuoteForm'
import Reveal from '../components/ui/Reveal'
import { CheckIcon, ClockIcon, PhoneIcon } from '../components/ui/Icons'
import { PHONE_DISPLAY, PHONE_HREF } from '../config/site'

export default function Quote() {
  const { t } = useLanguage()
  usePageTitle(t('quotePage.title'))

  const points = [
    t('quotePage.formNote'),
    t('common.workingHours'),
    t('home.hero.badgeThree'),
  ]

  return (
    <>
      <PageHero
        eyebrow={t('quotePage.eyebrow')}
        title={t('quotePage.title')}
        subtitle={t('quotePage.subtitle')}
        breadcrumbs={[{ label: t('nav.quote') }]}
      />

      <section className="bg-white py-10 sm:py-14" aria-label={t('quotePage.title')}>
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-10">
            {/* Side notes */}
            <Reveal className="lg:sticky lg:top-24">
              <ul className="space-y-3">
                {points.map((point, index) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-navy/60">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                      <CheckIcon className="size-3" />
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl border border-navy/10 bg-navy/[0.02] p-4">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-navy/40">
                  <PhoneIcon className="size-3.5 text-gold" />
                  {t('contactPage.phoneLabel')}
                </p>
                <a
                  href={PHONE_HREF}
                  dir="ltr"
                  className="mt-1 block font-heading text-xl font-extrabold tracking-tight text-navy transition hover:text-brand-red"
                >
                  {PHONE_DISPLAY}
                </a>
                <p className="mt-2 flex items-start gap-1.5 text-xs text-navy/45">
                  <ClockIcon className="mt-0.5 size-3.5 shrink-0" />
                  {t('contactPage.hoursValue')}
                </p>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={80}>
              <QuoteForm />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
