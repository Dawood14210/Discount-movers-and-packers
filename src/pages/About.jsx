import { useLanguage } from '../i18n/LanguageContext'
import PagePlaceholder from '../components/ui/PagePlaceholder'

export default function About() {
  const { t } = useLanguage()

  return (
    <PagePlaceholder
      eyebrow={t('pages.about.eyebrow')}
      title={t('pages.about.title')}
      subtitle={t('pages.about.subtitle')}
      breadcrumbs={[{ label: t('nav.about') }]}
    />
  )
}
