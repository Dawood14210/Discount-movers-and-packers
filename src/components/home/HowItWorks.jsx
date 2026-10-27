import { useLanguage } from '../../i18n/LanguageContext'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { PhoneIcon } from '../ui/Icons'
import { PriceIcon, ShiftingIcon, FurnitureIcon } from '../ui/ServiceIcons'

const steps = [
  { key: 'step1', Icon: PhoneIcon },
  { key: 'step2', Icon: PriceIcon },
  { key: 'step3', Icon: ShiftingIcon },
  { key: 'step4', Icon: FurnitureIcon },
]

export default function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section className="section" aria-labelledby="how-heading">
      <div className="container-page">
        <SectionHeading
          headingId="how-heading"
          eyebrow={t('home.how.eyebrow')}
          title={t('home.how.title')}
          subtitle={t('home.how.subtitle')}
        />

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {steps.map(({ key, Icon }, index) => (
            <Reveal as="li" key={key} delay={index * 60} className="h-full">
              <div className="card card-hover relative flex h-full flex-col p-5">
                <span
                  aria-hidden="true"
                  className="absolute end-4 top-4 font-heading text-[28px] font-extrabold leading-none text-line"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="grid size-10 place-items-center rounded-lg bg-navy text-orange">
                  <Icon className="size-5" />
                </span>

                <h3 className="mt-4 font-heading text-[15px] font-extrabold text-navy">
                  {t(`home.how.${key}Title`)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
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
