import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'

function Breadcrumbs({ items }) {
  const { t } = useLanguage()
  if (!items?.length) return null

  return (
    <nav aria-label={t('aria.breadcrumb')} className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted">
        <li>
          <Link to="/" className="transition-colors hover:text-navy">
            {t('nav.home')}
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-line">
              /
            </span>
            {item.to ? (
              <Link to={item.to} className="transition-colors hover:text-navy">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-navy/70">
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
 * Inner-page header band: breadcrumbs, eyebrow, h1, intro.
 * Light, corporate and compact — the photography does the talking on content
 * sections below rather than behind the title.
 */
export default function PageHero({ eyebrow, title, subtitle, breadcrumbs, children }) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-page py-8 sm:py-10 lg:py-14">
        <Breadcrumbs items={breadcrumbs} />

        {eyebrow && (
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-6 bg-current" />
            {eyebrow}
          </p>
        )}

        <h1 className="mt-3 max-w-3xl text-[clamp(1.9rem,4.6vw,3rem)] text-navy">{title}</h1>

        {subtitle && (
          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            {subtitle}
          </p>
        )}

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  )
}
