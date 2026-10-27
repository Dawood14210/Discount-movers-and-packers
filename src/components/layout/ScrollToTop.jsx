import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Restores the scroll position on navigation (react-router does not). */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
