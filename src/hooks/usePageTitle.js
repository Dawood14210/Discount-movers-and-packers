import { useEffect } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

/** Sets `document.title` for the current page and language. */
export default function usePageTitle(title) {
  const { t } = useLanguage()

  useEffect(() => {
    document.title = `${title} — ${t('brand.name')}`
  }, [title, t])
}
