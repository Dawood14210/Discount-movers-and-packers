import { useEffect, useRef, useState } from 'react'

/**
 * Reveal-on-scroll wrapper.
 *
 * Adds `.is-visible` once the element scrolls into view (fires once), which
 * fades + lifts the content using the `.reveal` class in index.css. Kept
 * deliberately short (500ms) and subtle (14px) — and it does nothing at all for
 * users who prefer reduced motion, because the CSS media query forces the
 * visible state.
 *
 * @param {number} delay  ms of stagger between siblings (max 300 is plenty)
 * @param {string} as     wrapper element, defaults to a div
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // No observer (or reduced motion): show immediately.
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      // Start a little before the element is fully on screen.
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      className={['reveal', visible ? 'is-visible' : '', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  )
}
