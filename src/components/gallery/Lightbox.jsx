import { useCallback, useEffect, useRef } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import { CloseIcon } from '../ui/Icons'

/**
 * Minimal image lightbox.
 * Opens with the selected photo and supports keyboard navigation
 * (Esc to close, ← / → to move), backdrop click, scroll lock and focus return.
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const { t } = useLanguage()
  const closeRef = useRef(null)
  const restoreFocusRef = useRef(null)
  const isOpen = index !== null && index !== undefined

  // Keep the latest callbacks in refs so the open/close effect runs once per
  // open state (not on every photo change) and focus is restored correctly.
  const onCloseRef = useRef(onClose)
  const navigateRef = useRef(() => {})
  onCloseRef.current = onClose
  navigateRef.current = (delta) => onNavigate((index + delta + items.length) % items.length)

  const go = useCallback((delta) => navigateRef.current(delta), [])

  // Keyboard handling + scroll lock while open.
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
      // Return focus to the thumbnail that opened the lightbox.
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
      className="fixed inset-0 z-[80] flex flex-col bg-navy/95 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6" onClick={(e) => e.stopPropagation()}>
        <p className="text-xs font-medium text-white/60 tabular-nums">
          {t('galleryPage.counter', { current: index + 1, total: items.length })}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t('galleryPage.closeLightbox')}
          className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      {/* Image */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-6" onClick={onClose}>
        <figure className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
          <img
            src={item.src}
            alt={item.alt}
            width="800"
            height="600"
            decoding="async"
            data-eager="lightbox: shown only after the user opens it"
            className="max-h-[68vh] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-2xl"
          />
          <figcaption className="mt-3 max-w-xl text-center text-sm text-white/75">
            {item.caption}
          </figcaption>
        </figure>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 pb-6" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t('galleryPage.previous')}
          className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm font-semibold text-white transition hover:border-gold/60 hover:text-gold-200"
        >
          <span aria-hidden="true" className="text-base leading-none">←</span>
          <span className="hidden sm:inline">{t('galleryPage.previous')}</span>
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t('galleryPage.next')}
          className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm font-semibold text-white transition hover:border-gold/60 hover:text-gold-200"
        >
          <span className="hidden sm:inline">{t('galleryPage.next')}</span>
          <span aria-hidden="true" className="text-base leading-none">→</span>
        </button>
      </div>
    </div>
  )
}
