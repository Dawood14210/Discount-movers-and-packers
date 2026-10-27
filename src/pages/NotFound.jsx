import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import CallButton from '../components/ui/CallButton'
import PagePlaceholder from '../components/ui/PagePlaceholder'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <PagePlaceholder
      eyebrow={t('pages.notFound.eyebrow')}
      title={t('pages.notFound.title')}
      subtitle={t('pages.notFound.subtitle')}
      breadcrumbs={[{ label: t('pages.notFound.title') }]}
    >
      <div className="rounded-2xl border border-navy/10 bg-navy/[0.02] px-5 py-8 text-center sm:px-8">
        <p className="mx-auto max-w-md text-sm leading-relaxed text-navy/55">
          {t('pages.notFound.subtitle')}
        </p>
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
    </PagePlaceholder>
  )
}
