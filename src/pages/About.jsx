import { useLanguage } from '../i18n/LanguageContext'
import usePageTitle from '../hooks/usePageTitle'
import CtaBanner from '../components/sections/CtaBanner'
import PageHero from '../components/layout/PageHero'
import Reveal from '../components/ui/Reveal'
import { CheckIcon } from '../components/ui/Icons'
import { CrewIcon, HandlingIcon, OnTimeIcon, PriceIcon } from '../components/ui/ServiceIcons'

const crewIcons = [CrewIcon, HandlingIcon, OnTimeIcon, PriceIcon]

export default function About() {
  const { t } = useLanguage()
  usePageTitle(t('aboutPage.title'))

  const crew = t('aboutPage.crew')
  const values = t('aboutPage.values')

  return (
    <>
      <PageHero
        eyebrow={t('aboutPage.eyebrow')}
        title={t('aboutPage.title')}
        subtitle={t('aboutPage.subtitle')}
        breadcrumbs={[{ label: t('nav.about') }]}
      />

      {/* Story */}
      <section className="bg-white py-10 sm:py-14 lg:py-16" aria-labelledby="story-heading">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <h2
              id="story-heading"
              className="font-heading text-[clamp(1.5rem,4.5vw,2.1rem)] leading-tight font-extrabold tracking-tight text-navy"
            >
              {t('aboutPage.storyTitle')}
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-navy/65 sm:text-[15px]">
              <p>{t('aboutPage.storyOne')}</p>
              <p>{t('aboutPage.storyTwo')}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Crew */}
      <section className="bg-navy/[0.025] py-10 sm:py-14 lg:py-16" aria-labelledby="crew-heading">
        <div className="container-page">
          <Reveal>
            <h2
              id="crew-heading"
              className="font-heading text-[clamp(1.5rem,4.5vw,2.1rem)] leading-tight font-extrabold tracking-tight text-navy"
            >
              {t('aboutPage.crewTitle')}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-navy/55 sm:text-[15px]">
              {t('aboutPage.crewSubtitle')}
            </p>
          </Reveal>

          <ul className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {crew.map(([title, description], index) => {
              const Icon = crewIcons[index % crewIcons.length]
              return (
                <Reveal as="li" key={title} delay={index * 60} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5">
                    <span className="grid size-10 place-items-center rounded-lg bg-navy text-gold">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-3.5 font-heading text-sm font-bold text-navy">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy/55">{description}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-10 sm:py-14 lg:py-16" aria-labelledby="values-heading">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <h2
              id="values-heading"
              className="font-heading text-[clamp(1.5rem,4.5vw,2.1rem)] leading-tight font-extrabold tracking-tight text-navy"
            >
              {t('aboutPage.valuesTitle')}
            </h2>
            <p className="mt-2.5 text-sm text-navy/55">{t('aboutPage.valuesSubtitle')}</p>
          </Reveal>

          <Reveal delay={80}>
            <ul className="divide-y divide-navy/8 border-y border-navy/8">
              {values.map(([title, description]) => (
                <li key={title} className="flex items-start gap-3 py-3.5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <CheckIcon className="size-3" />
                  </span>
                  <p className="text-sm leading-relaxed text-navy/70">
                    <span className="font-heading font-bold text-navy">{title}.</span>{' '}
                    {description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
