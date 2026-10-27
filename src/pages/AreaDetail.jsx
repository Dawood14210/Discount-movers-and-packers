import { useParams } from 'react-router-dom'
import { AREAS } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PagePlaceholder from '../components/ui/PagePlaceholder'
import NotFound from './NotFound'

/** Detail route for a single area, e.g. /areas/dubai */
export default function AreaDetail() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const area = AREAS.find((item) => item.slug === slug)
  usePageMeta(area ? `area:${area.slug}` : 'notFound')

  if (!area) return <NotFound />

  const name = t(`areas.${area.key}`)

  return (
    <PagePlaceholder
      eyebrow={t('pages.areaDetail.eyebrow')}
      title={name}
      subtitle={t('pages.areaDetail.subtitle')}
      breadcrumbs={[{ label: t('nav.areas'), to: '/areas' }, { label: name }]}
    />
  )
}
