import { useLanguage } from '../../i18n/LanguageContext'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { CrewIcon, HandlingIcon, OnTimeIcon, PriceIcon } from '../ui/ServiceIcons'

const points = [
  { key: 'crew', Icon: CrewIcon },
  { key: 'handling', Icon: HandlingIcon },
  { key: 'onTime', Icon: OnTimeIcon },
  { key: 'prices', Icon: PriceIcon },
]

export default function WhyChooseUs() {
  const { t } = useLanguage()

  return (
    <section className="relative isolate overflow-hidden bg-navy py-12 sm:py-16 lg:py-20" aria-labelledby="why-heading">
      {/* subtle gold diagonals + faint grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -end-32 top-0 size-[420px] rotate-45 rounded-[3rem] bg-gold/[0.06]" />
        <div className="absolute -start-24 bottom-0 size-[300px] -rotate-12 rounded-[2.5rem] bg-gold/[0.04]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px]" />
      </div>

      <div className="container-page">
        <SectionHeading
          headingId="why-heading"
          tone="dark"
          eyebrow={t('home.why.eyebrow')}
          title={t('home.why.title')}
          subtitle={t('home.why.subtitle')}
        />

        <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:gap-5">
          {points.map(({ key, Icon }, index) => (
            <Reveal as="li" key={key} delay={index * 70}>
              <div className="flex h-full gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-200 hover:border-gold/30 hover:bg-white/[0.05] sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold-200">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-[15px] font-bold text-white sm:text-base">
                    {t(`home.why.${key}Title`)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                    {t(`home.why.${key}Desc`)}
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
