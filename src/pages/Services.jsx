import { useLanguage } from '../i18n/LanguageContext'
import PagePlaceholder from '../components/ui/PagePlaceholder'

export default function Services() {
  const { t } = useLanguage()
  return (
    <PagePlaceholder
      eyebrow={t('pages.services.eyebrow')}
      title={t('pages.services.title')}
      subtitle={t('pages.services.subtitle')}
      breadcrumbs={[{ label: t('nav.services') }]}
    />
  )
}
