'use client'

import { useI18n } from './I18nProvider'
import { blogTitles, editorialLabels, editorialLocales, serviceTitles } from '../data/editorialTranslations'
import { blogSummaries, serviceSummaries } from '../data/editorialSummaries'

export function EditorialText({ label, service, post, summary = false, children }) {
  const { language } = useI18n()
  const index = editorialLocales.indexOf(language)
  const services = summary ? serviceSummaries : serviceTitles
  const posts = summary ? blogSummaries : blogTitles
  const translation = label ? editorialLabels[label]?.[index] : (service ? services[service] : posts[post])?.[index - 1]
  return translation || <span lang="en" dir="ltr">{children || editorialLabels[label]?.[0]}</span>
}

export function EditorialMain({ children, ...props }) {
  const { language, languageMeta } = useI18n()
  return <main {...props} lang={language} dir={languageMeta.dir}>{children}</main>
}

export function EditorialEnglishNotice({ className }) {
  const { language } = useI18n()
  if (language === 'en') return null
  return <p className={className}><EditorialText label="englishNote" /></p>
}

export function EditorialDate({ date }) {
  const { language } = useI18n()
  return <time dateTime={date}>{new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))}</time>
}
