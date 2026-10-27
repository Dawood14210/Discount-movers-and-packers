import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import CallButton from './CallButton'
import WhatsAppButton from './WhatsAppButton'

/**
 * Temporary page shell used by every route while the real content is being
 * written. It keeps typography, spacing and CTAs consistent so page content can
 * simply replace the `children` slot later.
 */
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

export default function PagePlaceholder({ eyebrow, title, subtitle, breadcrumbs, children }) {
  const { t } = useLanguage()

  // Keep the browser tab in sync with the current page and language.
  useEffect(() => {
    document.title = `${title} — ${t('brand.name')}`
  }, [title, t])

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy">
        {/* Decorative brand glow + grid, purely visual */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_100%_0%,rgba(201,162,75,0.18),transparent_60%),radial-gradient(50%_100%_at_0%_100%,rgba(42,42,255,0.16),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px]"
        />

        <div className="container-page pt-10 pb-14 sm:pt-12 sm:pb-16 lg:py-20">
          <Breadcrumbs items={breadcrumbs} />

          {eyebrow && (
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-gold-200">
              <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
              {eyebrow}
            </p>
          )}

          <h1 className="mt-4 max-w-3xl font-heading text-[clamp(2rem,7vw,3.5rem)] leading-[1.08] font-extrabold text-white">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/65 sm:text-base">
              {subtitle}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <CallButton size="md" />
            <WhatsAppButton variant="ghost" size="md" />
          </div>
        </div>

        <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      </section>

      <section className="container-page py-10 sm:py-14">
        {children ?? (
          <div className="rounded-2xl border border-dashed border-navy/15 bg-navy/[0.02] px-5 py-8 text-center sm:px-8">
            <p className="font-heading text-sm font-semibold text-navy/60">
              {t('common.comingSoon')}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-navy/45">{t('placeholderNote')}</p>
            <div className="mt-5 flex justify-center">
              <Link
                to="/"
                className="text-sm font-semibold text-azure underline-offset-4 transition hover:underline"
              >
                {t('common.backHome')}
              </Link>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
