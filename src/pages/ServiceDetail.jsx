import { useParams } from 'react-router-dom'
import { SERVICES } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PagePlaceholder from '../components/ui/PagePlaceholder'
import NotFound from './NotFound'

/** Detail route for a single service, e.g. /services/packing */
export default function ServiceDetail() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const service = SERVICES.find((item) => item.slug === slug)
  usePageMeta(service ? `service:${service.slug}` : 'notFound')

  if (!service) return <NotFound />

  const name = t(`services.${service.key}`)

  return (
    <PagePlaceholder
      eyebrow={t('pages.serviceDetail.eyebrow')}
      title={name}
      subtitle={t('pages.serviceDetail.subtitle')}
      breadcrumbs={[{ label: t('nav.services'), to: '/services' }, { label: name }]}
    />
  )
}
