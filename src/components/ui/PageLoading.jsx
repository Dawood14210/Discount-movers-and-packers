import { useLanguage } from '../../i18n/LanguageContext'

/** Skeleton shown while a lazily-loaded route chunk downloads. */
export default function PageLoading() {
  const { t } = useLanguage()

  return (
    <div className="container-page section" role="status" aria-live="polite">
      <span className="sr-only">{t('common.loading')}</span>
      <div aria-hidden="true" className="animate-pulse space-y-3">
        <div className="h-3 w-24 rounded bg-line" />
        <div className="h-8 w-2/3 max-w-md rounded bg-line" />
        <div className="h-3 w-full max-w-lg rounded bg-line/70" />
        <div className="grid gap-3 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <div key={key} className="h-28 rounded-xl bg-surface" />
          ))}
        </div>
      </div>
    </div>
  )
}
