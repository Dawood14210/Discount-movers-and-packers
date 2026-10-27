import { Link } from 'react-router-dom'
import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import CallButton from '../ui/CallButton'
import Reveal from '../ui/Reveal'
import WhatsAppButton from '../ui/WhatsAppButton'
import { ArrowRightIcon, PhoneIcon } from '../ui/Icons'

/**
 * Closing call-to-action banner — the last section on every page.
 * Copy defaults to the `cta` translation group; pages can override it if needed.
 */
export default function CtaBanner({
  eyebrow,
  title,
  subtitle,
  phoneLabel,
  callNowLabel,
  showQuoteLink = true,
}) {
  const { t } = useLanguage()

  return (
    <section className="relative isolate overflow-hidden bg-navy" aria-labelledby="cta-banner-heading">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -end-20 -top-24 size-[340px] rotate-45 rounded-[2.5rem] bg-gold/[0.08] sm:size-[460px]" />
        <div className="absolute -start-16 -bottom-20 size-[240px] -rotate-12 rounded-[2rem] bg-gold/[0.05]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(42,42,255,0.14),transparent_65%)]" />
      </div>

      <div className="container-page py-12 text-center sm:py-16 lg:py-20">
        <Reveal>
          <p className="eyebrow justify-center text-gold-200">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            {eyebrow ?? t('cta.eyebrow')}
            <span className="h-px w-6 bg-current" aria-hidden="true" />
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2
            id="cta-banner-heading"
            className="mx-auto mt-3 max-w-2xl font-heading text-[clamp(1.75rem,5.5vw,2.9rem)] leading-[1.12] font-extrabold tracking-tight text-white"
          >
            {title ?? t('cta.title')}
          </h2>
        </Reveal>

        <Reveal delay={110}>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
            {subtitle ?? t('cta.subtitle')}
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-7 flex flex-col items-center">
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-gold">
              {phoneLabel ?? t('cta.phoneLabel')}
            </span>
            <a
              href={PHONE_HREF}
              dir="ltr"
              className="mt-2 inline-flex items-center gap-3 font-heading text-[clamp(1.9rem,8vw,3rem)] leading-none font-extrabold tracking-tight text-white transition-colors hover:text-gold-200"
            >
              <PhoneIcon className="size-6 shrink-0 text-gold sm:size-7" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>

        <Reveal delay={210}>
          <div className="mx-auto mt-7 flex max-w-sm flex-col items-stretch gap-2.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            <CallButton size="lg" label={callNowLabel ?? t('cta.callNow')} className="w-full sm:w-auto" />
            <WhatsAppButton variant="ghost" size="lg" className="w-full sm:w-auto" />
            {showQuoteLink && (
              <Link
                to="/quote"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full border border-gold/40 px-6 font-heading text-[15px] font-semibold text-gold-200 transition duration-200 hover:-translate-y-0.5 hover:bg-gold/10 sm:w-auto"
              >
                {t('common.getQuote')}
                <ArrowRightIcon className="size-4 rtl:rotate-180" />
              </Link>
            )}
          </div>
        </Reveal>
      </div>

      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
    </section>
  )
}
