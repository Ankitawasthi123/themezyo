'use client'

import { useEffect, useState } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { useI18n } from '../../components/I18nProvider'
import { readJsonResponse } from '../../lib/readJsonResponse'
import { trackSiteEvent } from '../../lib/siteAnalytics'
import { trustCopy } from '../../lib/trustCopy'

const initialFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@themezyo.com'

export default function ContactPage(){
  const { t, language } = useI18n()
  const trust = trustCopy[language] || trustCopy.en
  const [formValues, setFormValues] = useState(initialFormValues)
  const [formErrors, setFormErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('intent') === 'assessment') {
      setFormValues((current) => ({ ...current, subject: current.subject || 'Website assessment request' }))
    }
  }, [])

  function handleChange(event) {
    setFormValues((currentValues) => ({
      ...currentValues,
      [event.target.name]: event.target.value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('loading')
    setMessage('')
    setFormErrors({})

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formValues),
      })
      const result = await readJsonResponse(response)

      if (!response.ok) {
        if (result.errors) {
          setFormErrors(result.errors)
        }

        throw new Error(t('contact.sendError'))
      }

      const assessment = new URLSearchParams(window.location.search).get('intent') === 'assessment'
      trackSiteEvent('project_enquiry_submitted', { enquiry_type: assessment ? 'assessment' : 'contact' })
      if (assessment) trackSiteEvent('assessment_requested')
      setFormValues(initialFormValues)
      setStatus('success')
      setMessage(t('contact.sendSuccess'))
    } catch (error) {
      setStatus('error')
      setMessage(error.message || t('contact.sendError'))
    }
  }

  function fieldClass(field) {
    const hasError = formErrors[field]

    return `mt-2 min-h-11 w-full rounded-lg border px-4 text-sm outline-none transition focus:ring-4 ${hasError ? 'border-rose-300 bg-rose-50 focus:border-rose-400 focus:ring-rose-100' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-100'}`
  }

  function renderError(field) {
    return formErrors[field] ? <p className="mt-1.5 text-xs font-semibold text-rose-600">{t(`contact.${field}Error`)}</p> : null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <section className="border-b border-gray-200 bg-white py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">{t('contact.title')}</h1>
            <p className="mt-3 text-gray-600">{t('contact.intro')}</p>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <aside className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">{t('contact.eyebrow')}</p>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-800">{t('contact.buildTitle')}</h2>
              <p className="mt-3 leading-7 text-gray-600">{t('contact.buildIntro')}</p>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm font-semibold text-gray-500">{t('contact.email')}</p>
                  <a className="mt-1 inline-block font-bold text-blue-600 hover:text-blue-700" href={`mailto:${supportEmail}`}>
                    {supportEmail}
                  </a>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">{t('contact.bestFor')}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{t('contact.bestForText')}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">{t('contact.downloadHelp')}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{t('contact.downloadHelpText')}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-500">{t('contact.helpfulDetails')}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{t('contact.helpfulDetailsText')}</p>
                </div>
              </div>
            </aside>

            <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                <p className="mb-5 rounded-lg bg-blue-50 px-4 py-3 text-sm leading-6 text-slate-700">{trust[3]}</p>
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800">{t('contact.name')}</label>
                    <input type="text" id="contact-name" name="name" maxLength={120} value={formValues.name} onChange={handleChange} className={fieldClass('name')} placeholder={t('contact.namePlaceholder')} />
                    {renderError('name')}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800">{t('contact.email')}</label>
                    <input type="email" id="contact-email" name="email" maxLength={254} value={formValues.email} onChange={handleChange} className={fieldClass('email')} placeholder={t('contact.emailPlaceholder')} />
                    {renderError('email')}
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-semibold text-slate-800">{t('contact.subject')}</label>
                    <input type="text" id="contact-subject" name="subject" maxLength={160} value={formValues.subject} onChange={handleChange} className={fieldClass('subject')} placeholder={t('contact.subjectPlaceholder')} />
                    {renderError('subject')}
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800">{t('contact.message')}</label>
                    <textarea id="contact-message" name="message" maxLength={5000} value={formValues.message} onChange={handleChange} className={`${fieldClass('message')} h-32 py-3`} placeholder={t('contact.messagePlaceholder')}></textarea>
                    {renderError('message')}
                  </div>
                  {message ? (
                    <p role={status === 'success' ? 'status' : 'alert'} className={`rounded-lg px-4 py-3 text-sm font-semibold ${status === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>{message}</p>
                  ) : null}
                  <button disabled={status === 'loading'} className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 font-bold text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70">
                    {status === 'loading' ? t('contact.sending') : t('common.sendMessage')}
                  </button>
                </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
