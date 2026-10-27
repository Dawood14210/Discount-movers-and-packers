import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from '../ui/Button'
import Photo from '../ui/Photo'
import Reveal from '../ui/Reveal'
import { ArrowRightIcon, CheckIcon, ClockIcon, PhoneIcon } from '../ui/Icons'

/**
 * Homepage hero: benefit headline, two actions, phone proof and a photo of a
 * real move in progress. Light background keeps it corporate; navy type carries
 * the hierarchy and orange is reserved for the primary action.
 */
export default function Hero() {
  const { t, lang } = useLanguage()

  const points = [t('home.trust.areas'), t('home.trust.hours'), t('home.trust.quote')]

  return (
    <section className="border-b border-line bg-surface" aria-labelledby="hero-heading">
      <div className="container-page grid items-center gap-10 py-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
        {/* Copy */}
        <div className="min-w-0">
          <Reveal>
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-6 bg-current" />
              {t('home.hero.eyebrow')}
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h1
              id="hero-heading"
              className="mt-3 text-[clamp(2rem,6.4vw,3.75rem)] leading-[1.06] text-navy"
            >
              {t('home.hero.headlineTop')}
              <span className="mt-1 block text-navy-700">{t('home.hero.headlineBottom')}</span>
            </h1>
          </Reveal>

          <Reveal delay={100}>
            <p
              lang="ar"
              dir="rtl"
              className="mt-4 font-arabic text-[clamp(1.15rem,3.4vw,1.4rem)] font-bold text-orange-700"
            >
              {t('home.hero.arabicLine')}
            </p>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {t('home.hero.lead')}
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Button to="/quote" variant="primary" size="lg" className="w-full sm:w-auto">
                {t('home.hero.quoteLabel')}
                <ArrowRightIcon className="size-4 rtl:rotate-180" />
              </Button>
              <Button to="/services" variant="outline" size="lg" className="w-full sm:w-auto">
                {t('home.hero.secondaryLabel')}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-line pt-5">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 font-heading text-[15px] font-extrabold text-navy transition-colors hover:text-orange-700"
              >
                <PhoneIcon className="size-[18px] text-orange-700" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {points.map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5 text-[13px] text-muted">
                    <CheckIcon className="size-3.5 text-success" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Photo */}
        <Reveal delay={120} className="min-w-0">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-raised)]">
              <Photo
                name="hero-truck"
                alt={t('home.hero.photoAlt', {}) || undefined}
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                aspect="4 / 3"
                objectPosition="60% 55%"
                className="w-full"
              />
            </div>

            {/* Phone card overlapping the photo */}
            <div className="mt-3 rounded-xl border border-line bg-white p-3.5 shadow-[var(--shadow-raised)] sm:absolute sm:-bottom-6 sm:start-4 sm:mt-0 sm:max-w-[17rem]">
              <p className="font-heading text-[10px] font-extrabold tracking-[0.16em] uppercase text-orange-700">
                {t('home.hero.phoneLabel')}
              </p>
              <a
                href={PHONE_HREF}
                dir="ltr"
                className="mt-1 flex items-center gap-2 font-heading text-xl font-extrabold tracking-tight text-navy transition-colors hover:text-orange-700"
              >
                <PhoneIcon className="size-4 shrink-0 text-navy" />
                {PHONE_DISPLAY}
              </a>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-muted">
                <ClockIcon className="size-3.5 shrink-0" />
                {t('home.hero.phoneNote')}
              </p>
            </div>
          </div>
          {lang === 'ar' && <span className="sr-only">{t('brand.name')}</span>}
        </Reveal>
      </div>
    </section>
  )
}
