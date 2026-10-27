import { MAPS_HREF, PHONE_DISPLAY, PHONE_HREF, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import Button from '../components/ui/Button'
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
    <span className="rounded-full border border-line bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wide text-muted">
      {label}
    </span>
  )
}

function Tile({ children, className = '' }) {
  return <div className={`card flex h-full flex-col p-5 ${className}`}>{children}</div>
}

const tileTitle = 'mt-3.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted'

export default function Contact() {
  const { t } = useLanguage()
  usePageMeta('contact')

  return (
    <>
      <PageHero
        eyebrow={t('contactPage.eyebrow')}
        title={t('contactPage.title')}
        subtitle={t('contactPage.subtitle')}
        breadcrumbs={[{ label: t('nav.contact') }]}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
          <Button href={PHONE_HREF} variant="primary" size="lg" className="w-full sm:w-auto">
            <PhoneIcon className="size-[18px]" />
            <span dir="ltr">{PHONE_DISPLAY}</span>
          </Button>
          <Button
            href={whatsappHref(t('contactPage.whatsappMessage'))}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            <WhatsAppIcon className="size-[18px]" />
            {t('contactPage.whatsappCta')}
          </Button>
        </div>
      </PageHero>

      <section className="section" aria-label={t('contactPage.title')}>
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Phone */}
            <Reveal className="h-full">
              <Tile>
                <span className="grid size-10 place-items-center rounded-lg bg-navy text-orange">
                  <PhoneIcon className="size-5" />
                </span>
                <h2 className={tileTitle}>{t('contactPage.phoneLabel')}</h2>
                <a
                  href={PHONE_HREF}
                  dir="ltr"
                  className="mt-1 font-heading text-lg font-extrabold text-navy transition-colors hover:text-orange-700"
                >
                  {PHONE_DISPLAY}
                </a>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{t('contactPage.phoneNote')}</p>
              </Tile>
            </Reveal>

            {/* WhatsApp */}
            <Reveal delay={50} className="h-full">
              <Tile>
                <span className="grid size-10 place-items-center rounded-lg bg-whatsapp text-white">
                  <WhatsAppIcon className="size-5" />
                </span>
                <h2 className={tileTitle}>{t('contactPage.whatsappLabel')}</h2>
                <a
                  href={whatsappHref(t('contactPage.whatsappMessage'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-heading text-sm font-extrabold text-navy transition-colors hover:text-[#128C4A]"
                >
                  {t('contactPage.whatsappCta')}
                  <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                </a>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {t('contactPage.whatsappNote')}
                </p>
              </Tile>
            </Reveal>

            {/* Email (placeholder) */}
            <Reveal delay={100} className="h-full">
              <Tile>
                <div className="flex items-start justify-between gap-2">
                  <span className="grid size-10 place-items-center rounded-lg bg-surface text-navy-700">
                    <MailIcon className="size-5" />
                  </span>
                  <PlaceholderBadge label={t('contactPage.placeholder')} />
                </div>
                <h2 className={tileTitle}>{t('contactPage.emailLabel')}</h2>
                <a
                  href={`mailto:${t('contactPage.emailValue')}`}
                  dir="ltr"
                  className="mt-1 break-all font-heading text-sm font-extrabold text-navy transition-colors hover:text-orange-700"
                >
                  {t('contactPage.emailValue')}
                </a>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{t('contactPage.emailNote')}</p>
              </Tile>
            </Reveal>

            {/* Hours (placeholder) */}
            <Reveal delay={150} className="h-full">
              <Tile>
                <div className="flex items-start justify-between gap-2">
                  <span className="grid size-10 place-items-center rounded-lg bg-surface text-navy-700">
                    <ClockIcon className="size-5" />
                  </span>
                  <PlaceholderBadge label={t('contactPage.placeholder')} />
                </div>
                <h2 className={tileTitle}>{t('contactPage.hoursLabel')}</h2>
                <p className="mt-1 font-heading text-sm font-extrabold text-navy">
                  {t('contactPage.hoursValue')}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{t('contactPage.hoursNote')}</p>
              </Tile>
            </Reveal>
          </div>

          {/* Map placeholder */}
          <Reveal delay={80}>
            <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
                <h2 className="inline-flex items-center gap-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy">
                  <MapPinIcon className="size-3.5 text-orange-700" />
                  {t('contactPage.mapLabel')}
                </h2>
                <PlaceholderBadge label={t('contactPage.placeholder')} />
              </div>

              <div className="relative isolate flex min-h-[240px] flex-col items-center justify-center overflow-hidden bg-surface px-5 py-10 text-center sm:min-h-[300px]">
                {/* stylised street grid */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 opacity-70 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:44px_44px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(112deg,transparent_46%,#fff_46%,#fff_48%,transparent_48%),linear-gradient(24deg,transparent_62%,#fff_62%,#fff_63.4%,transparent_63.4%)]"
                />

                <span className="grid size-12 place-items-center rounded-full border border-line bg-white text-orange-700 shadow-sm">
                  <MapPinIcon className="size-5" />
                </span>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {t('contactPage.mapPlaceholder')}
                </p>
                <Button href={MAPS_HREF} variant="secondary" size="sm" className="mt-4">
                  {t('contactPage.mapCta')}
                  <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
