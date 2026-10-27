import { useEffect } from 'react'
import { OG_IMAGE, getPageMeta, SITE_URL } from '../lib/seo'
import { useLanguage } from '../i18n/LanguageContext'

/** Create or update a <meta> tag, either by name= or property=. */
function setMetaTag({ attr = 'name', key, content }) {
  if (!content) return
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setLinkTag({ rel, href, hreflang }) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', rel)
    if (hreflang) tag.setAttribute('hreflang', hreflang)
    document.head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

/**
 * Sets the document title plus description, keywords, canonical, Open Graph and
 * Twitter tags for a page, and keeps them in sync with the active language.
 *
 * @param {string} pageKey key from PAGE_META, e.g. 'home', 'area:dubai'
 */
export default function usePageMeta(pageKey) {
  const { lang } = useLanguage()

  useEffect(() => {
    const meta = getPageMeta(pageKey, lang)

    document.title = meta.title
    setMetaTag({ key: 'description', content: meta.description })
    setMetaTag({ key: 'keywords', content: meta.keywords })
    setMetaTag({
      key: 'robots',
      content: meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    })

    // Canonical + language alternates
    setLinkTag({ rel: 'canonical', href: meta.canonical })
    setLinkTag({ rel: 'alternate', href: meta.canonical, hreflang: lang === 'ar' ? 'ar-AE' : 'en-AE' })
    setLinkTag({ rel: 'alternate', href: meta.canonical, hreflang: 'x-default' })

    // Open Graph
    setMetaTag({ attr: 'property', key: 'og:type', content: 'website' })
    setMetaTag({ attr: 'property', key: 'og:site_name', content: 'Discount Movers & Packers' })
    setMetaTag({ attr: 'property', key: 'og:title', content: meta.title })
    setMetaTag({ attr: 'property', key: 'og:description', content: meta.description })
    setMetaTag({ attr: 'property', key: 'og:url', content: meta.canonical })
    setMetaTag({ attr: 'property', key: 'og:locale', content: lang === 'ar' ? 'ar_AE' : 'en_AE' })
    setMetaTag({
      attr: 'property',
      key: 'og:locale:alternate',
      content: lang === 'ar' ? 'en_AE' : 'ar_AE',
    })
    setMetaTag({ attr: 'property', key: 'og:image', content: OG_IMAGE })
    setMetaTag({ attr: 'property', key: 'og:image:width', content: '1200' })
    setMetaTag({ attr: 'property', key: 'og:image:height', content: '630' })
    setMetaTag({
      attr: 'property',
      key: 'og:image:alt',
      content: `${meta.title}`,
    })

    // Twitter
    setMetaTag({ key: 'twitter:card', content: 'summary_large_image' })
    setMetaTag({ key: 'twitter:title', content: meta.title })
    setMetaTag({ key: 'twitter:description', content: meta.description })
    setMetaTag({ key: 'twitter:image', content: OG_IMAGE })

    // Structured-data URL reference stays accurate if the domain changes.
    document.documentElement.dataset.siteUrl = SITE_URL
  }, [pageKey, lang])
}

export { SITE_URL }
