import { useState } from 'react'
import { GALLERY } from '../config/gallery'
import { useLanguage } from '../i18n/LanguageContext'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/layout/PageHero'
import CtaBanner from '../components/sections/CtaBanner'
import Lightbox from '../components/gallery/Lightbox'
import Photo from '../components/ui/Photo'
import Reveal from '../components/ui/Reveal'
import { ArrowRightIcon } from '../components/ui/Icons'

export default function Gallery() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState(null)
  usePageMeta('gallery')

  const captions = t('galleryPage.captions')
  const photos = GALLERY.map((item) => ({
    ...item,
    src: `/images/${item.name}-900.webp`,
    caption: captions[item.captionIndex] ?? `${t('galleryPage.captionPrefix')} ${item.id}`,
  }))

  return (
    <>
      <PageHero
        eyebrow={t('galleryPage.eyebrow')}
        title={t('galleryPage.title')}
        subtitle={t('galleryPage.subtitle')}
        breadcrumbs={[{ label: t('nav.gallery') }]}
      />

      <section className="section" aria-label={t('galleryPage.title')}>
        <div className="container-page">
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
            {photos.map((photo, index) => (
              <Reveal as="li" key={photo.id} delay={(index % 3) * 50}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`${t('galleryPage.openPhoto')}: ${photo.caption}`}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-line bg-surface text-start transition-shadow duration-200 hover:shadow-[var(--shadow-raised)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <Photo
                    name={photo.name}
                    alt={photo.caption}
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    aspect="4 / 3"
                    className="w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent p-3">
                    <span className="line-clamp-2 text-[11.5px] font-medium leading-snug text-white sm:text-xs">
                      {photo.caption}
                    </span>
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-orange text-navy opacity-0 transition-opacity duration-200 group-hover:opacity-100 max-sm:opacity-100">
                      <ArrowRightIcon className="size-3.5 -rotate-45 rtl:rotate-45" />
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={60}>
            <p className="mt-5 rounded-lg border border-line bg-surface px-4 py-3 text-[12.5px] leading-relaxed text-muted">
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
