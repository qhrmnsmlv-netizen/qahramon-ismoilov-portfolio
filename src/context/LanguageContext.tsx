import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { isLanguage, translations, type Language, type Translation } from '../data/i18n'

const STORAGE_KEY = 'qahramon-portfolio-language'

const LOCALES: Record<Language, string> = {
  uz: 'uz_UZ',
  ru: 'ru_RU',
  en: 'en_US',
}

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: Translation
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isLanguage(stored)) return stored
  } catch {
    // Storage may be unavailable in private browsing — default to Uzbek.
  }
  return 'uz'
}

function setMetaContent(selector: string, value: string) {
  const element = document.querySelector<HTMLMetaElement>(selector)
  if (element) element.content = value
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readStoredLanguage)

  useEffect(() => {
    const t = translations[language]
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Ignore storage errors; language still works for this session.
    }

    document.documentElement.lang = language
    document.title = t.meta.title
    setMetaContent('meta[name="description"]', t.meta.description)
    setMetaContent('meta[name="keywords"]', t.meta.keywords)
    setMetaContent('meta[property="og:title"]', t.meta.title)
    setMetaContent('meta[property="og:description"]', t.meta.description)
    setMetaContent('meta[property="og:locale"]', LOCALES[language])
    setMetaContent('meta[name="twitter:title"]', t.meta.title)
    setMetaContent('meta[name="twitter:description"]', t.meta.description)
  }, [language])

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t: translations[language] }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
