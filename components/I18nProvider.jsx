'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultLanguage, dictionaries, getNestedValue, languages } from '../lib/i18n'
import { usePathname, useRouter } from 'next/navigation'

const I18nContext = createContext(null)

function detectPreferredLanguage() {
  const browserLocales = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]

  for (const locale of browserLocales) {
    const languageCode = locale?.toLowerCase().split('-')[0]
    if (languages.some((item) => item.code === languageCode)) {
      return languageCode
    }
  }

  return defaultLanguage
}

export function I18nProvider({ children }) {
  const pathname = usePathname()
  const router = useRouter()
  const [preferredLanguage, setPreferredLanguage] = useState(defaultLanguage)
  const routeLocale = pathname?.match(/^\/discover\/([a-z]{2})\/?$/)?.[1]
  const candidate = languages.some(({ code }) => code === routeLocale) ? routeLocale : null
  const language = candidate || preferredLanguage

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('themezyo-language')
      if (languages.some((item) => item.code === stored)) {
        setPreferredLanguage(stored)
        return
      }
    } catch {
      // Language selection remains usable if browser storage is disabled.
    }
    setPreferredLanguage(detectPreferredLanguage())
  }, [])

  useEffect(() => {
    if (!candidate) return
    setPreferredLanguage(candidate)
    try { window.localStorage.setItem('themezyo-language', candidate) } catch {}
  }, [candidate])

  const languageMeta = languages.find((item) => item.code === language) || languages[0]

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = languageMeta.dir
  }, [language, languageMeta.dir])

  function setLanguage(nextLanguage) {
    if (!dictionaries[nextLanguage]) return
    setPreferredLanguage(nextLanguage)
    try { window.localStorage.setItem('themezyo-language', nextLanguage) } catch {}
    if (candidate && nextLanguage !== candidate) router.push('/discover/' + nextLanguage)
  }

  const value = useMemo(() => {
    const dictionary = dictionaries[language] || dictionaries[defaultLanguage]

    function t(path, fallback = path) {
      const translated = getNestedValue(dictionary, path)
      const defaultValue = getNestedValue(dictionaries[defaultLanguage], path)
      return translated ?? defaultValue ?? fallback
    }

    return { language, languageMeta, languages, setLanguage, t }
  }, [language, languageMeta, candidate, router])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider')
  }
  return context
}
