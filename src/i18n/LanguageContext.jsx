import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LANG_STORAGE_KEY, translations } from './translations'

export const SUPPORTED_LANGS = Object.keys(translations) // ['en', 'ar']
export const RTL_LANGS = ['ar']

const LanguageContext = createContext(null)

const ARABIC_FONT_ID = 'dmp-arabic-font'

/**
 * Cairo (the Arabic display face) is only worth downloading for Arabic readers,
 * so the stylesheet is injected on first use instead of blocking every visitor.
 */
function ensureArabicFont() {
  if (typeof document === 'undefined' || document.getElementById(ARABIC_FONT_ID)) return
  const link = document.createElement('link')
  link.id = ARABIC_FONT_ID
  link.rel = 'stylesheet'
  link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap'
  document.head.appendChild(link)
}

/** Resolve a dotted path like `nav.services` inside a dictionary. */
function lookup(dictionary, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dictionary)
}

/** Pick the best starting language: saved choice → browser language → English. */
function getInitialLang() {
  if (typeof window === 'undefined') return 'en'

  const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved

  const browserLangs = window.navigator.languages ?? [window.navigator.language]
  const arabic = browserLangs.find((lang) => typeof lang === 'string' && lang.toLowerCase().startsWith('ar'))
  return arabic ? 'ar' : 'en'
}

export function LanguageProvider({ children, defaultLang }) {
  const [lang, setLangState] = useState(defaultLang ?? getInitialLang)
  const dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr'
  const isRTL = dir === 'rtl'

  // Keep <html> in sync so native RTL layout, fonts and a11y all follow along.
  useEffect(() => {
    if (lang === 'ar') ensureArabicFont()
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    root.dataset.lang = lang
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // Storage can be unavailable in private mode — language still works.
    }
  }, [lang, dir])

  const setLang = useCallback((next) => {
    if (SUPPORTED_LANGS.includes(next)) setLangState(next)
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((current) => (current === 'ar' ? 'en' : 'ar'))
  }, [])

  /**
   * Translate a dotted key. Optional `vars` are interpolated as {{name}}.
   * Falls back to English, then to the key itself.
   */
  const t = useCallback(
    (path, vars) => {
      let value = lookup(translations[lang], path)
      if (value === undefined) value = lookup(translations.en, path)
      if (value === undefined) return path

      if (typeof value === 'string' && vars) {
        return value.replace(/\{\{(\w+)\}\}/g, (match, name) =>
          vars[name] !== undefined ? String(vars[name]) : match,
        )
      }
      return value
    },
    [lang],
  )

  /** Translate a list-style key (services, areas…) with a per-item key. */
  const tItem = useCallback(
    (group, itemKey) => t(`${group}.${itemKey}`),
    [t],
  )

  const value = useMemo(
    () => ({ lang, dir, isRTL, setLang, toggleLang, t, tItem }),
    [lang, dir, isRTL, setLang, toggleLang, t, tItem],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside a <LanguageProvider>')
  return context
}

/** Convenience hook when only the translator is needed. */
export function useT() {
  return useLanguage().t
}
