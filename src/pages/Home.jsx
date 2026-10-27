import { useLanguage } from '../i18n/LanguageContext'
import PagePlaceholder from '../components/ui/PagePlaceholder'

export default function Home() {
  const { t } = useLanguage()

  return (
    <PagePlaceholder
      eyebrow={t('pages.home.eyebrow')}
      title={t('pages.home.title')}
      subtitle={t('pages.home.subtitle')}
    />
  )
}
