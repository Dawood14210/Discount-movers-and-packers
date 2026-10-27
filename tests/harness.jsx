/**
 * Test harness — bundled by vite (see `npm run test:dom`) and used by the jsdom
 * test suite. Exports helpers to mount the real App at a given route.
 */
import { createRoot } from 'react-dom/client'
import { act } from 'react'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'
import { LanguageProvider } from '../src/i18n/LanguageContext'

export { act }

/** Mount <App/> at `path` inside `container`. */
export function mountApp(container, path = '/', lang = 'en') {
  const root = createRoot(container)
  act(() => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <LanguageProvider defaultLang={lang}>
          <App />
        </LanguageProvider>
      </MemoryRouter>,
    )
  })
  return {
    root,
    unmount: () => act(() => root.unmount()),
  }
}

/** Deterministic route list used by the link checker. */
export const ROUTES = [
  '/',
  '/services',
  '/services/packing',
  '/services/shifting',
  '/services/handyman',
  '/services/furniture-moving',
  '/areas',
  '/areas/abu-dhabi',
  '/areas/al-ain',
  '/areas/dubai',
  '/areas/sharjah',
  '/areas/ras-al-khaimah',
  '/areas/fujairah',
  '/areas/ruwais',
  '/gallery',
  '/about',
  '/quote',
  '/contact',
  '/this-page-does-not-exist',
]
