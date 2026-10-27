import { useLanguage } from '../../i18n/LanguageContext'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { QuoteIcon, StarIcon } from '../ui/ServiceIcons'

/** Sample reviews — clearly labelled as placeholders until real ones arrive. */
const reviews = [
  { key: 'one', rating: 5 },
  { key: 'two', rating: 5 },
  { key: 'three', rating: 5 },
]

export default function Reviews() {
  const { t } = useLanguage()

  return (
    <section className="bg-navy/[0.03] py-12 sm:py-16 lg:py-20" aria-labelledby="reviews-heading">
      <div className="container-page">
        <SectionHeading
          headingId="reviews-heading"
          eyebrow={t('home.reviews.eyebrow')}
          title={t('home.reviews.title')}
          subtitle={t('home.reviews.subtitle')}
        />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {reviews.map((review, index) => (
            <Reveal as="li" key={review.key} delay={index * 70} className="h-full">
              <figure className="relative flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-gold/12 text-gold">
                    <QuoteIcon className="size-4" />
                  </span>
                  <span className="rounded-full bg-azure/8 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-azure">
                    {t('home.reviews.placeholderBadge')}
                  </span>
                </div>

                <div className="mt-3 flex gap-0.5 text-gold" aria-label={`${review.rating} / 5`}>
                  {Array.from({ length: review.rating }).map((_, starIndex) => (
                    <StarIcon key={starIndex} className="size-3.5" />
                  ))}
                </div>

                <blockquote className="mt-2.5 flex-1 text-sm leading-relaxed text-navy/70">
                  <p>{t(`home.reviews.${review.key}Quote`)}</p>
                </blockquote>

                <figcaption className="mt-4 border-t border-navy/8 pt-3">
                  <p className="font-heading text-sm font-bold text-navy">
                    {t(`home.reviews.${review.key}Name`)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-navy/45">
                    {t(`home.reviews.${review.key}Meta`)}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120}>
          <p className="mt-6 flex items-start gap-2 rounded-xl border border-dashed border-azure/30 bg-azure/[0.04] px-4 py-3 text-xs leading-relaxed text-navy/55">
            <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-azure" />
            {t('home.reviews.note')}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
