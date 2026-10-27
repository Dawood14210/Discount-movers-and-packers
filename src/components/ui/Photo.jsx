import { PHOTOS } from '../../config/images'

/**
 * Responsive photo.
 *
 * Renders a <picture> with WebP sources plus a JPEG fallback, a full srcset for
 * each, intrinsic width/height (so space is reserved — no layout shift) and
 * lazy loading by default. The hero passes `priority` to load eagerly.
 *
 * @param {string} name   key in src/config/images.js
 * @param {string} alt    accessible description (empty string = decorative)
 * @param {string} sizes  HTML sizes attribute — describe the rendered width
 * @param {boolean} priority  eager + high priority (above-the-fold images)
 */
/** "16 / 10" | "16/10" | 1.6 → 1.6 */
function toRatio(value) {
  if (typeof value === 'number') return value
  const [w, h] = String(value).split('/').map((part) => Number(part.trim()))
  return w && h ? Number((w / h).toFixed(4)) : undefined
}

export default function Photo({
  name,
  alt,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  className = '',
  priority = false,
  aspect,
  objectPosition,
  fit = 'cover',
  loading,
  ...rest
}) {
  const photo = PHOTOS[name]
  if (!photo) return null

  const { sources } = photo
  const largest = sources[0]
  const fallback = sources[Math.min(1, sources.length - 1)]
  // Aspect can be "16 / 10", "16/10" or 1.6 — normalise to a single number.
  const ratio = aspect ? toRatio(aspect) : photo.aspect

  const webpSrcSet = sources.map((s) => `${s.webp} ${s.width}w`).join(', ')
  const jpgSrcSet = sources.map((s) => `${s.jpg} ${s.width}w`).join(', ')

  return (
    <picture>
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <source type="image/jpeg" srcSet={jpgSrcSet} sizes={sizes} />
      <img
        src={fallback.jpg}
        alt={alt ?? ''}
        width={largest.width}
        height={largest.height}
        loading={loading ?? (priority ? 'eager' : 'lazy')}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        className={className}
        style={{
          aspectRatio: ratio,
          objectFit: fit,
          objectPosition: objectPosition ?? 'center',
        }}
        {...rest}
      />
    </picture>
  )
}

/** Small helper for components that only need the alt text. */
export function photoAlt(name, lang = 'en') {
  return PHOTOS[name]?.alt?.[lang] ?? PHOTOS[name]?.alt?.en ?? ''
}
