import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'

function Breadcrumbs({ items }) {
  const { t } = useLanguage()
  if (!items?.length) return null

  return (
    <nav aria-label={t('aria.breadcrumb')} className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/50">
        <li>
          <Link to="/" className="transition hover:text-gold-200">
            {t('nav.home')}
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            {item.to ? (
              <Link to={item.to} className="transition hover:text-gold-200">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white/80">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * Standard page hero used by every inner page: navy band, gold diagonals,
 * breadcrumbs, eyebrow, h1 and a short intro line.
 */
export default function PageHero({ eyebrow, title, subtitle, breadcrumbs, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_100%_0%,rgba(201,162,75,0.18),transparent_60%),radial-gradient(50%_100%_at_0%_100%,rgba(42,42,255,0.14),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -end-24 -top-28 -z-10 size-[360px] rotate-45 rounded-[3rem] bg-gold/[0.07] sm:size-[480px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="container-page pt-8 pb-10 sm:pt-10 sm:pb-12 lg:py-16">
        <Breadcrumbs items={breadcrumbs} />

        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-gold-200 sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            {eyebrow}
          </p>
        )}

        <h1 className="mt-3.5 max-w-3xl font-heading text-[clamp(1.9rem,6vw,3.25rem)] leading-[1.08] font-extrabold tracking-tight text-white">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-[15px]">
            {subtitle}
          </p>
        )}

        {children}
      </div>

      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  )
}
