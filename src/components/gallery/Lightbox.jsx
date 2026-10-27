import { useCallback, useEffect, useRef } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import Photo from '../ui/Photo'
import { ArrowRightIcon, CloseIcon } from '../ui/Icons'

/**
 * Image lightbox: click a photo to open, ← / → to browse, Esc or backdrop to
 * close. Locks background scroll and returns focus to the thumbnail.
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const { t } = useLanguage()
  const closeRef = useRef(null)
  const restoreFocusRef = useRef(null)
  const isOpen = index !== null && index !== undefined

  const onCloseRef = useRef(onClose)
  const navigateRef = useRef(() => {})
  onCloseRef.current = onClose
  navigateRef.current = (delta) => onNavigate((index + delta + items.length) % items.length)

  useEffect(() => {
    if (!isOpen) return

    restoreFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current()
      if (event.key === 'ArrowRight') navigateRef.current(1)
      if (event.key === 'ArrowLeft') navigateRef.current(-1)
    }
    document.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      if (restoreFocusRef.current instanceof HTMLElement) restoreFocusRef.current.focus()
    }
  }, [isOpen])

  if (!isOpen) return null
  const item = items[index]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      className="fixed inset-0 z-[80] flex flex-col bg-navy/95"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="font-heading text-xs font-semibold text-white/60 tabular-nums">
          {t('galleryPage.counter', { current: index + 1, total: items.length })}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t('galleryPage.closeLightbox')}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-6" onClick={onClose}>
        <figure
          className="flex max-h-full min-w-0 flex-col items-center"
          onClick={(event) => event.stopPropagation()}
        >
          <Photo
            name={item.name}
            alt={item.caption}
            priority
            fit="contain"
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="max-h-[68vh] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-2xl"
          />
          <figcaption className="mt-3 max-w-xl text-center text-sm text-white/80">
            {item.caption}
          </figcaption>
        </figure>
      </div>

      <div
        className="flex items-center justify-center gap-3 pb-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => navigateRef.current(-1)}
          aria-label={t('galleryPage.previous')}
          className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-white/25 px-4 font-heading text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
        >
          <ArrowRightIcon className="size-4 rotate-180 rtl:rotate-0" />
          <span className="hidden sm:inline">{t('galleryPage.previous')}</span>
        </button>
        <button
          type="button"
          onClick={() => navigateRef.current(1)}
          aria-label={t('galleryPage.next')}
          className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-white/25 px-4 font-heading text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
        >
          <span className="hidden sm:inline">{t('galleryPage.next')}</span>
          <ArrowRightIcon className="size-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  )
}
