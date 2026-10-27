import { useLanguage } from '../../i18n/LanguageContext'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { PhoneIcon } from '../ui/Icons'
import { FurnitureIcon, PriceIcon, ShiftingIcon } from '../ui/ServiceIcons'

const steps = [
  { key: 'step1', Icon: PhoneIcon },
  { key: 'step2', Icon: PriceIcon },
  { key: 'step3', Icon: ShiftingIcon },
  { key: 'step4', Icon: FurnitureIcon },
]

export default function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section className="relative bg-navy/[0.02] py-12 sm:py-16 lg:py-20" aria-labelledby="how-heading">
      <div className="container-page">
        <SectionHeading
          headingId="how-heading"
          eyebrow={t('home.how.eyebrow')}
          title={t('home.how.title')}
          subtitle={t('home.how.subtitle')}
          align="center"
        />

        <ol className="relative mt-9 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {/* connector line behind the steps (desktop only) */}
          <span
            aria-hidden="true"
            className="absolute inset-x-10 top-7 hidden h-px bg-[repeating-linear-gradient(to_right,var(--color-gold)_0_6px,transparent_6px_14px)] opacity-40 lg:block"
          />

          {steps.map(({ key, Icon }, index) => (
            <Reveal as="li" key={key} delay={index * 80} className="relative">
              <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:border-gold/40 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-navy text-gold ring-4 ring-white">
                    <Icon className="size-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-heading text-3xl font-extrabold text-navy/10 tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-[15px] font-bold text-navy sm:text-base">
                  {t(`home.how.${key}Title`)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy/55">
                  {t(`home.how.${key}Desc`)}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
