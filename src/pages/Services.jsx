import { PHONE_DISPLAY, PHONE_HREF, SERVICES } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageTitle from '../hooks/usePageTitle'
import CtaBanner from '../components/sections/CtaBanner'
import PageHero from '../components/layout/PageHero'
import Reveal from '../components/ui/Reveal'
import WhatsAppButton from '../components/ui/WhatsAppButton'
import { CheckIcon, PhoneIcon } from '../components/ui/Icons'
import {
  FurnitureIcon,
  HandymanIcon,
  PackingIcon,
  ShiftingIcon,
} from '../components/ui/ServiceIcons'

const iconByService = {
  packing: PackingIcon,
  shifting: ShiftingIcon,
  handyman: HandymanIcon,
  furnitureMoving: FurnitureIcon,
}

export default function Services() {
  const { t } = useLanguage()
  usePageTitle(t('servicesPage.title'))

  return (
    <>
      <PageHero
        eyebrow={t('servicesPage.eyebrow')}
        title={t('servicesPage.title')}
        subtitle={t('servicesPage.subtitle')}
        breadcrumbs={[{ label: t('nav.services') }]}
      />

      {/* Quick jump */}
      <div className="border-b border-navy/8 bg-white">
        <div className="container-page flex flex-wrap items-center gap-2 py-3.5">
          <span className="me-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-navy/40">
            {t('servicesPage.quickLinksLabel')}
          </span>
          {SERVICES.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="rounded-full border border-navy/12 px-3 py-1.5 text-xs font-medium text-navy/70 transition hover:border-gold/60 hover:text-navy"
            >
              {t(`services.${service.key}`)}
            </a>
          ))}
        </div>
      </div>

      {SERVICES.map((service, index) => {
        const Icon = iconByService[service.key]
        const name = t(`services.${service.key}`)
        const included = t(`servicesContent.${service.key}.included`)
        const reversed = index % 2 === 1

        return (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-heading`}
            className={`scroll-mt-24 py-10 sm:py-12 lg:py-16 ${
              reversed ? 'bg-navy/[0.02]' : 'bg-white'
            }`}
          >
            <div className="container-page grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-12">
              {/* Description + request button */}
              <Reveal className={reversed ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-navy text-gold">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-heading text-xs font-bold tracking-[0.16em] uppercase text-gold">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2
                  id={`${service.slug}-heading`}
                  className="mt-4 font-heading text-[clamp(1.5rem,4.5vw,2.1rem)] leading-tight font-extrabold tracking-tight text-navy"
                >
                  {name}
                </h2>

                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-navy/60 sm:text-[15px]">
                  {t(`servicesContent.${service.key}.short`)}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <WhatsAppButton
                    variant="solid"
                    size="md"
                    label={t('servicesPage.requestButton')}
                    message={t('servicesPage.requestMessage', { service: name })}
                  />
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-brand-red"
                  >
                    <PhoneIcon className="size-4 text-navy/40" />
                    <span dir="ltr">{PHONE_DISPLAY}</span>
                  </a>
                </div>
              </Reveal>

              {/* What's included */}
              <Reveal delay={80} className={reversed ? 'lg:order-1' : ''}>
                <div className="rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
                  <h3 className="font-heading text-xs font-bold tracking-[0.16em] uppercase text-navy/45">
                    {t('servicesPage.includedLabel')}
                  </h3>
                  <ul className="mt-3.5 flex flex-col gap-2.5">
                    {included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-navy/70">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                          <CheckIcon className="size-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </section>
        )
      })}

      <CtaBanner />
    </>
  )
}
