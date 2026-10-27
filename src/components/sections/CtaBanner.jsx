import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site'
import { useLanguage } from '../../i18n/LanguageContext'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { ArrowRightIcon, ClockIcon, PhoneIcon } from '../ui/Icons'

/**
 * Closing call-to-action, used as the last section on every page.
 * Navy block with a single orange action — the conversion end-point.
 */
export default function CtaBanner({ eyebrow, title, subtitle, phoneLabel, callNowLabel, showQuoteLink = true }) {
  const { t } = useLanguage()

  return (
    <section className="bg-navy" aria-labelledby="cta-banner-heading">
      <div className="container-page py-12 sm:py-14 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <Reveal>
            <p className="eyebrow text-orange">
              <span aria-hidden="true" className="h-px w-6 bg-current" />
              {eyebrow ?? t('cta.eyebrow')}
            </p>
            <h2
              id="cta-banner-heading"
              className="mt-2.5 max-w-xl text-[clamp(1.6rem,3.6vw,2.4rem)] text-white"
            >
              {title ?? t('cta.title')}
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/65">
              {subtitle ?? t('cta.subtitle')}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Button href={PHONE_HREF} variant="primary" size="lg" className="w-full sm:w-auto">
                <PhoneIcon className="size-[18px]" />
                {callNowLabel ?? t('cta.callNow')}
              </Button>
              {showQuoteLink && (
                <Button to="/quote" variant="outline-light" size="lg" className="w-full sm:w-auto">
                  {t('common.getQuote')}
                  <ArrowRightIcon className="size-4 rtl:rotate-180" />
                </Button>
              )}
            </div>
          </Reveal>

          {/* Phone block */}
          <Reveal delay={100}>
            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-5 sm:p-6">
              <p className="font-heading text-[11px] font-extrabold tracking-[0.16em] uppercase text-orange">
                {phoneLabel ?? t('cta.phoneLabel')}
              </p>
              <a
                href={PHONE_HREF}
                dir="ltr"
                className="mt-1.5 flex items-center gap-2.5 font-heading text-[clamp(1.5rem,6vw,2rem)] font-extrabold tracking-tight text-white transition-colors hover:text-orange"
              >
                <PhoneIcon className="size-5 shrink-0 text-orange" />
                {PHONE_DISPLAY}
              </a>
              <p className="mt-3 flex items-center gap-1.5 text-[13px] text-white/55">
                <ClockIcon className="size-4 shrink-0 text-orange" />
                {t('common.workingHours')}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
