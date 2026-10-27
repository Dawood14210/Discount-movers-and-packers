import { useState } from 'react'
import { GALLERY } from '../config/gallery'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import CtaBanner from '../components/sections/CtaBanner'
import PageHero from '../components/layout/PageHero'
import Lightbox from '../components/gallery/Lightbox'
import Reveal from '../components/ui/Reveal'
import { ArrowRightIcon } from '../components/ui/Icons'

export default function Gallery() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState(null)
  usePageMeta('gallery')

  const captions = t('galleryPage.captions')
  const photos = GALLERY.map((item) => ({
    ...item,
    caption: captions[item.captionIndex] ?? `${t('galleryPage.captionPrefix')} ${item.id}`,
    alt: captions[item.captionIndex] ?? `${t('galleryPage.captionPrefix')} ${item.id}`,
  }))

  return (
    <>
      <PageHero
        eyebrow={t('galleryPage.eyebrow')}
        title={t('galleryPage.title')}
        subtitle={t('galleryPage.subtitle')}
        breadcrumbs={[{ label: t('nav.gallery') }]}
      />

      <section className="bg-white py-10 sm:py-14 lg:py-16" aria-label={t('galleryPage.title')}>
        <div className="container-page">
          <ul className="grid grid-cols-2 gap-2.5 min-[400px]:gap-3 lg:grid-cols-3 lg:gap-4">
            {photos.map((photo, index) => (
              <Reveal as="li" key={photo.id} delay={(index % 3) * 60}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`${t('galleryPage.openPhoto')}: ${photo.caption}`}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-navy/10 bg-navy text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width="800"
                    height="600"
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />

                  {/* caption + hover cue */}
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent p-3">
                    <span className="line-clamp-2 text-[11px] leading-snug font-medium text-white/90 sm:text-xs">
                      {photo.caption}
                    </span>
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold/90 text-navy opacity-0 transition-opacity duration-200 group-hover:opacity-100 max-sm:opacity-100">
                      <ArrowRightIcon className="size-3.5 -rotate-45 rtl:rotate-45" />
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={80}>
            <p className="mt-6 flex items-start gap-2 rounded-xl border border-dashed border-azure/30 bg-azure/[0.04] px-4 py-3 text-xs leading-relaxed text-navy/55">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-azure" />
              {t('galleryPage.placeholderNote')}
            </p>
          </Reveal>
        </div>
      </section>

      <Lightbox
        items={photos}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />

      <CtaBanner />
    </>
  )
}
