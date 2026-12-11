'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useI18n } from './I18nProvider'

const dictionaries = {
  ar: () => import('../data/blogLocales/ar.json'),
  de: () => import('../data/blogLocales/de.json'),
  es: () => import('../data/blogLocales/es.json'),
  fr: () => import('../data/blogLocales/fr.json'),
  hi: () => import('../data/blogLocales/hi.json'),
  ja: () => import('../data/blogLocales/ja.json'),
  pt: () => import('../data/blogLocales/pt.json'),
}

const BlogLanguageContext = createContext(null)

export function BlogLanguage({ children }) {
  const { language } = useI18n()
  const [loaded, setLoaded] = useState(null)

  useEffect(() => {
    const load = dictionaries[language]
    if (!load) return
    let active = true
    load().then(({ default: messages }) => {
      if (active) setLoaded({ language, messages })
    }).catch((error) => {
      console.error('Could not load blog translations', error)
    })
    return () => { active = false }
  }, [language])

  return (
    <BlogLanguageContext.Provider value={loaded?.language === language ? loaded.messages : null}>
      {children}
    </BlogLanguageContext.Provider>
  )
}

export function BlogText({ children }) {
  const messages = useContext(BlogLanguageContext)
  const translated = messages && Object.hasOwn(messages, children) ? messages[children] : null
  return translated && translated !== children ? translated : <span lang="en" dir="ltr">{children}</span>
}
