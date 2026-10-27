import { useLanguage } from '../../i18n/LanguageContext'

/** Lightweight skeleton shown while a lazily-loaded route chunk downloads. */
export default function PageLoading() {
  const { t } = useLanguage()

  return (
    <div className="container-page py-12 sm:py-16" role="status" aria-live="polite">
      <span className="sr-only">{t('common.loading')}</span>
      <div aria-hidden="true" className="animate-pulse space-y-3">
        <div className="h-3 w-24 rounded-full bg-navy/10" />
        <div className="h-8 w-2/3 max-w-md rounded-lg bg-navy/10" />
        <div className="h-3 w-full max-w-lg rounded-full bg-navy/5" />
        <div className="grid gap-3 pt-6 sm:grid-cols-2">
          <div className="h-24 rounded-2xl bg-navy/5" />
          <div className="h-24 rounded-2xl bg-navy/5" />
        </div>
      </div>
    </div>
  )
}
