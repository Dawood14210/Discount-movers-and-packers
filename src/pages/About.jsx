import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import Button from '../components/ui/Button'
import Photo from '../components/ui/Photo'
import Reveal from '../components/ui/Reveal'
import { CheckIcon } from '../components/ui/Icons'
import { CrewIcon, HandlingIcon, OnTimeIcon, PriceIcon } from '../components/ui/ServiceIcons'

const crewIcons = [CrewIcon, HandlingIcon, OnTimeIcon, PriceIcon]

export default function About() {
  const { t, lang } = useLanguage()
  usePageMeta('about')

  const crew = t('aboutPage.crew')
  const values = t('aboutPage.values')
  const teamAlt = lang === 'ar' ? 'فريق النقل في المستودع' : 'The moving crew in the warehouse'

  return (
    <>
      <PageHero
        eyebrow={t('aboutPage.eyebrow')}
        title={t('aboutPage.title')}
        subtitle={t('aboutPage.subtitle')}
        breadcrumbs={[{ label: t('nav.about') }]}
      />

      {/* Story + photo */}
      <section className="section" aria-labelledby="story-heading">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal className="min-w-0">
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-6 bg-current" />
              {t('aboutPage.eyebrow')}
            </p>
            <h2 id="story-heading" className="mt-2.5 text-[clamp(1.5rem,3.4vw,2.1rem)] text-navy">
              {t('aboutPage.storyTitle')}
            </h2>
            <div className="mt-3.5 space-y-3.5 text-[15px] leading-relaxed text-muted">
              <p>{t('aboutPage.storyOne')}</p>
              <p>{t('aboutPage.storyTwo')}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/quote" variant="primary" size="md">
                {t('common.getQuote')}
              </Button>
              <Button to="/services" variant="outline" size="md">
                {t('nav.services')}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={80} className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-raised)]">
              <Photo
                name="team"
                alt={teamAlt}
                sizes="(min-width: 1024px) 46vw, 100vw"
                aspect="4 / 3"
                className="w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Crew */}
      <section className="section border-y border-line bg-surface" aria-labelledby="crew-heading">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-6 bg-current" />
              {t('aboutPage.crewTitle')}
            </p>
            <h2 id="crew-heading" className="mt-2.5 text-[clamp(1.5rem,3.4vw,2.1rem)] text-navy">
              {t('aboutPage.crewTitle')}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              {t('aboutPage.crewSubtitle')}
            </p>
          </Reveal>

          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {crew.map(([title, description], index) => {
              const Icon = crewIcons[index % crewIcons.length]
              return (
                <Reveal as="li" key={title} delay={index * 55} className="h-full">
                  <div className="card card-hover flex h-full flex-col p-5">
                    <span className="grid size-10 place-items-center rounded-lg bg-navy text-orange">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-3.5 font-heading text-[15px] font-extrabold text-navy">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="section" aria-labelledby="values-heading">
        <div className="container-page grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-6 bg-current" />
              {t('aboutPage.valuesTitle')}
            </p>
            <h2 id="values-heading" className="mt-2.5 text-[clamp(1.5rem,3.4vw,2.1rem)] text-navy">
              {t('aboutPage.valuesTitle')}
            </h2>
            <p className="mt-2.5 text-[15px] text-muted">{t('aboutPage.valuesSubtitle')}</p>
          </Reveal>

          <Reveal delay={70}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {values.map(([title, description]) => (
                <li key={title} className="rounded-lg border border-line bg-white p-4">
                  <p className="flex items-center gap-2 font-heading text-sm font-extrabold text-navy">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-success/10 text-success">
                      <CheckIcon className="size-3" />
                    </span>
                    {title}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{description}</p>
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
