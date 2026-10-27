import { useLanguage } from '../../i18n/LanguageContext'
import Reveal from '../ui/Reveal'
import { BoxIcon, ClockIcon, MapPinIcon, WhatsAppIcon } from '../ui/Icons'

/**
 * Factual trust strip — only claims the business can stand behind:
 * coverage, opening hours, how quotes work, and what we do.
 * (No invented statistics, ratings or certifications.)
 */
const items = [
  { key: 'areas', Icon: MapPinIcon },
  { key: 'hours', Icon: ClockIcon },
  { key: 'quote', Icon: WhatsAppIcon },
  { key: 'services', Icon: BoxIcon },
]

export default function TrustStrip() {
  const { t } = useLanguage()

  return (
    <section className="bg-white py-7 sm:py-8" aria-label={t('home.trust.areas')}>
      <div className="container-page">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-6 lg:grid-cols-4">
          {items.map(({ key, Icon }, index) => (
            <Reveal as="li" key={key} delay={index * 50}>
              <div className="flex items-start gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-orange-100 text-orange-700">
                  <Icon className="size-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-[13.5px] font-extrabold leading-snug text-navy">
                    {t(`home.trust.${key}`)}
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-muted">
                    {t(`home.trust.${key}Note`)}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
