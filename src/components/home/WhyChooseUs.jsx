import { useLanguage } from '../../i18n/LanguageContext'
import Photo from '../ui/Photo'
import Reveal from '../ui/Reveal'
import { CheckIcon } from '../ui/Icons'

const points = ['crew', 'handling', 'onTime', 'prices']

/**
 * Benefits block: photo one side, four short proof points the other.
 * Sits on the light surface to break up the white section rhythm.
 */
export default function WhyChooseUs() {
  const { t } = useLanguage()

  return (
    <section className="section border-y border-line bg-surface" aria-labelledby="why-heading">
      <div className="container-page grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal className="min-w-0">
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-raised)]">
            <Photo
              name="team"
              alt={t('home.why.imageAlt')}
              sizes="(min-width: 1024px) 46vw, 100vw"
              aspect="4 / 3"
              objectPosition="center 35%"
              className="w-full"
            />
          </div>
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-6 bg-current" />
              {t('home.why.eyebrow')}
            </p>
            <h2 id="why-heading" className="mt-2.5 text-[clamp(1.6rem,3.6vw,2.4rem)] text-navy">
              {t('home.why.title')}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
              {t('home.why.subtitle')}
            </p>
          </Reveal>

          <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {points.map((key, index) => (
              <Reveal as="li" key={key} delay={index * 60}>
                <div className="flex gap-2.5">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-success/10 text-success">
                    <CheckIcon className="size-3.5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-[15px] font-extrabold text-navy">
                      {t(`home.why.${key}Title`)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {t(`home.why.${key}Desc`)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
