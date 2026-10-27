import { useLanguage } from '../i18n/LanguageContext'
import PagePlaceholder from '../components/ui/PagePlaceholder'

export default function Areas() {
  const { t } = useLanguage()

  return (
    <PagePlaceholder
      eyebrow={t('pages.areas.eyebrow')}
      title={t('pages.areas.title')}
      subtitle={t('pages.areas.subtitle')}
      breadcrumbs={[{ label: t('nav.areas') }]}
    />
  )
}
