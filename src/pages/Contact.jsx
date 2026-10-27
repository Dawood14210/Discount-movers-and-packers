import { MAPS_HREF, PHONE_DISPLAY, PHONE_HREF, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageTitle from '../hooks/usePageTitle'
import CtaBanner from '../components/sections/CtaBanner'
import PageHero from '../components/layout/PageHero'
import Reveal from '../components/ui/Reveal'
import {
  ArrowRightIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../components/ui/Icons'

function PlaceholderBadge({ label }) {
  return (
    <span className="rounded-full bg-azure/8 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-azure">
      {label}
    </span>
  )
}

export default function Contact() {
  const { t } = useLanguage()
  usePageTitle(t('contactPage.title'))

  return (
    <>
      <PageHero
        eyebrow={t('contactPage.eyebrow')}
        title={t('contactPage.title')}
        subtitle={t('contactPage.subtitle')}
        breadcrumbs={[{ label: t('nav.contact') }]}
      />

      <section className="bg-white py-10 sm:py-14 lg:py-16" aria-label={t('contactPage.title')}>
        <div className="container-page">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {/* Phone */}
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)]">
                <span className="grid size-10 place-items-center rounded-lg bg-navy text-gold">
                  <PhoneIcon className="size-5" />
                </span>
                <h2 className="mt-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-navy/40">
                  {t('contactPage.phoneLabel')}
                </h2>
                <a
                  href={PHONE_HREF}
                  dir="ltr"
                  className="mt-1 font-heading text-lg font-extrabold tracking-tight text-navy transition hover:text-brand-red"
                >
                  {PHONE_DISPLAY}
                </a>
                <p className="mt-2 text-xs leading-relaxed text-navy/50">{t('contactPage.phoneNote')}</p>
              </div>
            </Reveal>

            {/* WhatsApp */}
            <Reveal delay={60} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)]">
                <span className="grid size-10 place-items-center rounded-lg bg-whatsapp/12 text-[#128C4A]">
                  <WhatsAppIcon className="size-5" />
                </span>
                <h2 className="mt-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-navy/40">
                  {t('contactPage.whatsappLabel')}
                </h2>
                <a
                  href={whatsappHref(t('contactPage.whatsappMessage'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-navy transition hover:text-[#128C4A]"
                >
                  {t('contactPage.whatsappCta')}
                  <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                </a>
                <p className="mt-2 text-xs leading-relaxed text-navy/50">{t('contactPage.whatsappNote')}</p>
              </div>
            </Reveal>

            {/* Email */}
            <Reveal delay={120} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-10 place-items-center rounded-lg bg-navy/[0.05] text-navy/60">
                    <MailIcon />
                  </span>
                  <PlaceholderBadge label={t('contactPage.placeholder')} />
                </div>
                <h2 className="mt-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-navy/40">
                  {t('contactPage.emailLabel')}
                </h2>
                <a
                  href={`mailto:${t('contactPage.emailValue')}`}
                  dir="ltr"
                  className="mt-1 break-all font-heading text-sm font-bold text-navy transition hover:text-gold"
                >
                  {t('contactPage.emailValue')}
                </a>
                <p className="mt-2 text-xs leading-relaxed text-navy/50">{t('contactPage.emailNote')}</p>
              </div>
            </Reveal>

            {/* Hours */}
            <Reveal delay={180} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-10 place-items-center rounded-lg bg-navy/[0.05] text-navy/60">
                    <ClockIcon className="size-5" />
                  </span>
                  <PlaceholderBadge label={t('contactPage.placeholder')} />
                </div>
                <h2 className="mt-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-navy/40">
                  {t('contactPage.hoursLabel')}
                </h2>
                <p className="mt-1 font-heading text-sm font-bold text-navy">{t('contactPage.hoursValue')}</p>
                <p className="mt-2 text-xs leading-relaxed text-navy/50">{t('contactPage.hoursNote')}</p>
              </div>
            </Reveal>
          </div>

          {/* Map placeholder */}
          <Reveal delay={100}>
            <div className="mt-4 overflow-hidden rounded-2xl border border-dashed border-navy/20 bg-navy/[0.02] lg:mt-5">
              <div className="flex items-center justify-between gap-3 border-b border-navy/8 px-4 py-3 sm:px-5">
                <h2 className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-navy/45">
                  <MapPinIcon className="size-3.5 text-gold" />
                  {t('contactPage.mapLabel')}
                </h2>
                <PlaceholderBadge label={t('contactPage.placeholder')} />
              </div>

              <div className="relative isolate flex min-h-[220px] flex-col items-center justify-center overflow-hidden px-5 py-10 text-center sm:min-h-[280px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(var(--color-navy)_0.7px,transparent_0.7px)] [background-size:20px_20px] [mask-image:radial-gradient(60%_70%_at_50%_50%,#000,transparent)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,transparent_47%,rgba(201,162,75,0.35)_47%,rgba(201,162,75,0.35)_49%,transparent_49%),linear-gradient(65deg,transparent_60%,rgba(11,22,48,0.12)_60%,rgba(11,22,48,0.12)_61%,transparent_61%)]"
                />

                <span className="grid size-12 place-items-center rounded-full border border-gold/40 bg-white text-gold shadow-sm">
                  <MapPinIcon className="size-5" />
                </span>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-navy/60">
                  {t('contactPage.mapPlaceholder')}
                </p>
                <a
                  href={MAPS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-navy px-5 font-heading text-xs font-semibold text-white transition hover:bg-navy-600"
                >
                  {t('contactPage.mapCta')}
                  <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
