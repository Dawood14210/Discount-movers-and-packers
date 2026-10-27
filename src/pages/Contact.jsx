import { useLanguage } from '../i18n/LanguageContext'
import PagePlaceholder from '../components/ui/PagePlaceholder'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <PagePlaceholder
      eyebrow={t('pages.contact.eyebrow')}
      title={t('pages.contact.title')}
      subtitle={t('pages.contact.subtitle')}
      breadcrumbs={[{ label: t('nav.contact') }]}
    />
  )
}
