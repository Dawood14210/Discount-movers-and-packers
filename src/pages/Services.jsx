import { PHONE_DISPLAY, PHONE_HREF, SERVICES } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import Button from '../components/ui/Button'
import Photo from '../components/ui/Photo'
import Reveal from '../components/ui/Reveal'
import WhatsAppButton from '../components/ui/WhatsAppButton'
import { CheckIcon, PhoneIcon } from '../components/ui/Icons'
import { PackingIcon, ShiftingIcon, HandymanIcon, FurnitureIcon } from '../components/ui/ServiceIcons'

const mediaByService = {
  packing: { photo: 'packing', Icon: PackingIcon },
  shifting: { photo: 'hero-truck', Icon: ShiftingIcon },
  handyman: { photo: 'handyman', Icon: HandymanIcon },
  furnitureMoving: { photo: 'furniture', Icon: FurnitureIcon },
}

export default function Services() {
  const { t } = useLanguage()
  usePageMeta('services')

  return (
    <>
      <PageHero
        eyebrow={t('servicesPage.eyebrow')}
        title={t('servicesPage.title')}
        subtitle={t('servicesPage.subtitle')}
        breadcrumbs={[{ label: t('nav.services') }]}
      >
        {/* Quick jump */}
        <div className="flex flex-wrap items-center gap-2">
          {SERVICES.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="inline-flex min-h-10 items-center rounded-lg border border-line bg-white px-3.5 font-heading text-[13px] font-semibold text-navy transition-colors hover:border-navy/40"
            >
              {t(`services.${service.key}`)}
            </a>
          ))}
        </div>
      </PageHero>

      {SERVICES.map((service, index) => {
        const { photo, Icon } = mediaByService[service.key]
        const name = t(`services.${service.key}`)
        const included = t(`servicesContent.${service.key}.included`)
        const reversed = index % 2 === 1

        return (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-heading`}
            className={`section scroll-mt-24 ${reversed ? 'border-y border-line bg-surface' : ''}`}
          >
            <div className="container-page grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-12">
              {/* Copy + request */}
              <div className={`min-w-0 ${reversed ? 'lg:order-2' : ''}`}>
                <Reveal>
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-navy text-orange">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-heading text-xs font-extrabold tracking-[0.16em] uppercase text-muted">
                      {String(index + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h2
                    id={`${service.slug}-heading`}
                    className="mt-3 text-[clamp(1.5rem,3.4vw,2.1rem)] text-navy"
                  >
                    {name}
                  </h2>
                  <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-muted">
                    {t(`servicesContent.${service.key}.short`)}
                  </p>

                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                    <WhatsAppButton
                      variant="solid"
                      size="md"
                      label={t('servicesPage.requestButton')}
                      message={t('servicesPage.requestMessage', { service: name })}
                      className="w-full sm:w-auto"
                    />
                    <a
                      href={PHONE_HREF}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 font-heading text-sm font-bold text-navy transition-colors hover:text-orange-700"
                    >
                      <PhoneIcon className="size-4 text-orange-700" />
                      <span dir="ltr">{PHONE_DISPLAY}</span>
                    </a>
                  </div>
                </Reveal>

                {/* Mobile/tablet photo */}
                <Reveal delay={60} className="mt-6 lg:hidden">
                  <div className="overflow-hidden rounded-xl border border-line bg-white">
                    <Photo
                      name={photo}
                      alt={t(`servicesContent.${service.key}.short`)}
                      sizes="(min-width: 640px) 90vw, 100vw"
                      aspect="16 / 10"
                      className="w-full"
                    />
                  </div>
                </Reveal>
              </div>

              {/* Included list + desktop photo */}
              <Reveal delay={80} className={`min-w-0 ${reversed ? 'lg:order-1' : ''}`}>
                <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[var(--shadow-card)]">
                  <div className="hidden lg:block">
                    <Photo
                      name={photo}
                      alt=""
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      aspect="16 / 7"
                      className="w-full"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="font-heading text-[11px] font-extrabold tracking-[0.16em] uppercase text-muted">
                      {t('servicesPage.includedLabel')}
                    </h3>
                    <ul className="mt-3.5 flex flex-col gap-2.5">
                      {included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ink/85">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success/10 text-success">
                            <CheckIcon className="size-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        )
      })}

      <section className="border-t border-line bg-surface py-8">
        <div className="container-page flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">{t('home.hero.phoneNote')}</p>
          <Button to="/quote" variant="primary" size="md">
            {t('common.getQuote')}
          </Button>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
