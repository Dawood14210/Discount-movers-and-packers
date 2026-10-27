import { useLanguage } from '../i18n/LanguageContext'
import PagePlaceholder from '../components/ui/PagePlaceholder'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <PagePlaceholder
      eyebrow={t('pages.notFound.eyebrow')}
      title={t('pages.notFound.title')}
      subtitle={t('pages.notFound.subtitle')}
      breadcrumbs={[{ label: t('pages.notFound.title') }]}
    />
  )
}
