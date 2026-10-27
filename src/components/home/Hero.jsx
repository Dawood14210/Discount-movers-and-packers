import { Link } from 'react-router-dom'
import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import CallButton from '../ui/CallButton'
import Reveal from '../ui/Reveal'
import WhatsAppButton from '../ui/WhatsAppButton'
import { ArrowRightIcon, CheckIcon, MapPinIcon, PhoneIcon } from '../ui/Icons'

/** Gold diagonal shapes used across the dark sections. */
function GoldShapes({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="absolute -end-24 -top-28 size-[380px] rotate-45 rounded-[3rem] bg-gold/[0.07] sm:size-[520px]" />
      <div className="absolute -end-6 top-1/3 hidden h-[260px] w-[120px] rotate-[26deg] bg-gradient-to-b from-gold/25 via-gold/10 to-transparent sm:block" />
      <div className="absolute -start-20 -bottom-24 size-[280px] -rotate-12 rounded-[2.5rem] bg-gold/[0.05]" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_90%_at_10%_0%,rgba(42,42,255,0.12),transparent_60%)]" />
    </div>
  )
}

export default function Hero() {
  const { t } = useLanguage()

  const highlights = [t('home.hero.badgeOne'), t('home.hero.badgeTwo'), t('home.hero.badgeThree')]
  const featuredAreas = ['abuDhabi', 'dubai', 'sharjah']

  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <GoldShapes />

      <div className="container-page grid items-start gap-10 pt-10 pb-14 sm:pt-14 sm:pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:py-20">
        {/* Copy + primary actions */}
        <div className="min-w-0">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-gold-200 sm:text-[11px]">
              <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
              {t('home.hero.eyebrow')}
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-4 font-heading text-[clamp(2.1rem,8vw,3.75rem)] leading-[1.05] font-extrabold tracking-tight text-white">
              {t('home.hero.title')}
            </h1>
          </Reveal>

          <Reveal delay={110}>
            <p
              lang="ar"
              dir="rtl"
              className="mt-3 font-arabic text-[clamp(1.35rem,5vw,1.9rem)] leading-tight font-bold text-gold-200"
            >
              {t('home.hero.arabicLine')}
            </p>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">
              {t('home.hero.lead')}
            </p>
          </Reveal>

          {/* Big phone number — the main conversion point on mobile */}
          <Reveal delay={190}>
            <div className="mt-7 inline-flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 backdrop-blur-sm sm:px-5">
              <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-gold">
                {t('home.hero.phoneLabel')}
              </span>
              <a
                href={PHONE_HREF}
                dir="ltr"
                className="mt-1 inline-flex items-center gap-2.5 font-heading text-[clamp(1.6rem,7vw,2.4rem)] leading-none font-extrabold tracking-tight text-white transition-colors hover:text-gold-200"
              >
                <PhoneIcon className="size-5 shrink-0 text-gold sm:size-6" />
                {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>

          <Reveal delay={230}>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <CallButton size="lg" className="w-full sm:w-auto" />
              <Link
                to="/quote"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gold px-7 font-heading text-[15px] font-semibold text-navy transition duration-200 hover:-translate-y-0.5 hover:bg-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
              >
                {t('home.hero.quoteLabel')}
                <ArrowRightIcon className="size-4 rtl:rotate-180" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={270}>
            <p className="mt-4 text-xs text-white/45">{t('home.hero.phoneNote')}</p>
          </Reveal>
        </div>

        {/* Highlight card */}
        <Reveal delay={140} className="w-full">
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-5 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-6">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
            />

            <p className="font-heading text-lg font-bold text-white">{t('brand.tagline')}</p>

            <ul className="mt-4 flex flex-col gap-2.5">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/70">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <CheckIcon className="size-3" />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-white/40">
                <MapPinIcon className="size-3.5 text-gold" />
                {t('home.areas.eyebrow')}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {featuredAreas.map((key) => (
                  <Link
                    key={key}
                    to="/areas"
                    className="rounded-full border border-white/12 px-2.5 py-1 text-xs font-medium text-white/70 transition hover:border-gold/60 hover:text-gold-200"
                  >
                    {t(`areas.${key}`)}
                  </Link>
                ))}
                <Link
                  to="/areas"
                  className="rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold-200 transition hover:bg-gold/25"
                >
                  + {t('areas.allUae')}
                </Link>
              </div>
            </div>

            <WhatsAppButton variant="ghost" size="sm" label={t('home.hero.whatsapp')} className="mt-5 w-full" />
          </div>
        </Reveal>
      </div>

      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  )
}
