import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import CtaBanner from '../sections/CtaBanner'
import CallButton from '../ui/CallButton'
import PageHero from '../layout/PageHero'

/**
 * Temporary shell for pages whose content is not written yet.
 * Uses the shared page hero, then shows a note and the closing CTA banner.
 */
export default function PagePlaceholder({ eyebrow, title, subtitle, breadcrumbs }) {
  const { t } = useLanguage()

  useEffect(() => {
    document.title = `${title} — ${t('brand.name')}`
  }, [title, t])

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} breadcrumbs={breadcrumbs} />

      <section className="container-page py-10 sm:py-14">
        <div className="rounded-2xl border border-dashed border-navy/15 bg-navy/[0.02] px-5 py-8 text-center sm:px-8">
          <p className="font-heading text-sm font-semibold text-navy/60">{t('common.comingSoon')}</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-navy/45">{t('placeholderNote')}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex h-11 items-center justify-center rounded-full bg-navy px-6 font-heading text-sm font-semibold text-white transition hover:bg-navy-600"
            >
              {t('common.backHome')}
            </Link>
            <CallButton size="md" />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
