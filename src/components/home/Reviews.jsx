import { useLanguage } from '../../i18n/LanguageContext'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { QuoteIcon, StarIcon } from '../ui/ServiceIcons'

/** Sample reviews — clearly labelled as placeholders until real ones arrive. */
const reviews = [{ key: 'one' }, { key: 'two' }, { key: 'three' }]

export default function Reviews() {
  const { t } = useLanguage()

  return (
    <section className="section" aria-labelledby="reviews-heading">
      <div className="container-page">
        <SectionHeading
          headingId="reviews-heading"
          eyebrow={t('home.reviews.eyebrow')}
          title={t('home.reviews.title')}
          subtitle={t('home.reviews.subtitle')}
        />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {reviews.map((review, index) => (
            <Reveal as="li" key={review.key} delay={index * 60} className="h-full">
              <figure className="card card-hover flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-surface text-navy-700">
                    <QuoteIcon className="size-4" />
                  </span>
                  <span className="rounded-full bg-surface px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-wide text-muted">
                    {t('home.reviews.placeholderBadge')}
                  </span>
                </div>

                <div className="mt-3 flex gap-0.5 text-orange" aria-label="5 / 5">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <StarIcon key={star} className="size-3.5" />
                  ))}
                </div>

                <blockquote className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/85">
                  <p>{t(`home.reviews.${review.key}Quote`)}</p>
                </blockquote>

                <figcaption className="mt-4 border-t border-line pt-3">
                  <p className="font-heading text-sm font-extrabold text-navy">
                    {t(`home.reviews.${review.key}Name`)}
                  </p>
                  <p className="mt-0.5 text-[12px] text-muted">
                    {t(`home.reviews.${review.key}Meta`)}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={100}>
          <p className="mt-5 rounded-lg border border-line bg-surface px-4 py-3 text-[12.5px] leading-relaxed text-muted">
            {t('home.reviews.note')}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
