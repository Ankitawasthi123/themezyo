'use client'

import Link from 'next/link'
import { Formik } from 'formik'
import { useState } from 'react'
import HeroWorkflow from './HeroWorkflow'
import { useI18n } from './I18nProvider'
import { readJsonResponse } from '../lib/readJsonResponse'
import { trackSiteEvent } from '../lib/siteAnalytics'
import { getTemplateCategories } from '../data/templates'
import { localizeTemplateCategory } from '../lib/templateLocalization'

const ideaInitialValues = {
  name: '',
  email: '',
  ideaTitle: '',
  category: 'SaaS',
  details: '',
}

export default function Hero(){
  const { language, t } = useI18n()
  const [isIdeaModalOpen, setIsIdeaModalOpen] = useState(false)
  const [isIdeaSubmitted, setIsIdeaSubmitted] = useState(false)
  const [ideaSubmitError, setIdeaSubmitError] = useState('')
  const popularCategories = getTemplateCategories().slice(0, 6)
  const translatedProofPoints = t('home.proofPoints')
  const proofPointLabels = Array.isArray(translatedProofPoints) ? translatedProofPoints : ['Product strategy', 'Full-stack build', 'AI integration', 'Launch & support']

  function openIdeaModal() {
    setIsIdeaSubmitted(false)
    setIdeaSubmitError('')
    setIsIdeaModalOpen(true)
  }

  function closeIdeaModal() {
    setIsIdeaModalOpen(false)
  }

  function validateIdeaForm(values) {
    const errors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!values.name.trim()) errors.name = t('ideaModal.nameRequired')
    if (!values.email.trim()) {
      errors.email = t('ideaModal.emailRequired')
    } else if (!emailPattern.test(values.email)) {
      errors.email = t('ideaModal.emailInvalid')
    }
    if (!values.ideaTitle.trim()) errors.ideaTitle = t('ideaModal.ideaTitleRequired')
    if (!values.details.trim()) {
      errors.details = t('ideaModal.detailsRequired')
    } else if (values.details.trim().length < 20) {
      errors.details = t('ideaModal.detailsShort')
    }

    return errors
  }

  async function handleIdeaSubmit(values, helpers) {
    setIdeaSubmitError('')

    try {
      const response = await fetch('/api/ideas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })

      const result = await readJsonResponse(response)

      if (!response.ok) {
        if (result.errors) {
          helpers.setErrors(result.errors)
        }

        throw new Error(result.message || t('ideaModal.submitError'))
      }

      trackSiteEvent('project_enquiry_submitted', { enquiry_type: 'project_idea' })
      helpers.resetForm()
      setIsIdeaSubmitted(true)
    } catch (error) {
      setIdeaSubmitError(error.message || t('ideaModal.submitError'))
    } finally {
      helpers.setSubmitting(false)
    }
  }

  return (
    <section className="studio-hero relative">
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0">
            <p className="text-sm font-bold text-cyan-200">{t('hero.eyebrow')}</p>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              {t('hero.titlePrefix')} <span className="studio-hero-accent">{t('hero.titleHighlight')}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">{t('hero.description')}</p>
            <p className="mt-3 max-w-xl leading-7 text-slate-300">{t('hero.requirement')}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={openIdeaModal} className="rounded-lg bg-cyan-200 px-6 py-3 font-bold text-slate-950 transition-colors hover:bg-cyan-100">{t('hero.shareIdea')}</button>
              <Link className="inline-flex items-center rounded-lg border border-white/30 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10" href="/services">{t('nav.services')}</Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
              {proofPointLabels.map((label) => (
                <li key={label} className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0 text-cyan-200" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <HeroWorkflow />
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/15 pt-6">
          <p className="text-sm font-bold text-slate-200">{t('home.industryExperience')}</p>
          <div className="flex flex-wrap gap-2">
            {popularCategories.map((category) => (
              <Link
                key={category.title}
                href={`/templates?category=${encodeURIComponent(category.title)}`}
                className="rounded-full border border-white/20 px-3 py-1.5 text-sm text-slate-100 transition-colors hover:bg-white/10"
              >
                {localizeTemplateCategory(category.title, language)}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {isIdeaModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/55 px-4 py-6">
          <div className="absolute inset-0" onClick={closeIdeaModal} />
          <div role="dialog" aria-modal="true" aria-labelledby="idea-modal-title" className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-blue-100 bg-white p-6 shadow-2xl sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-600 to-sky-500" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-bold uppercase tracking-wide text-blue-600">{t('ideaModal.eyebrow')}</p>
                <h2 id="idea-modal-title" className="mt-2 text-2xl font-extrabold text-slate-800 sm:text-3xl">{t('ideaModal.title')}</h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">{t('ideaModal.intro')}</p>
              </div>
              <button type="button" onClick={closeIdeaModal} aria-label={t('ideaModal.close')} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-blue-100 text-xl leading-none text-gray-500 transition hover:bg-blue-50 hover:text-blue-700">
                x
              </button>
            </div>

            {isIdeaSubmitted ? (
              <div className="mt-7 rounded-xl border border-blue-100 bg-blue-50 p-5 text-slate-800">
                <h3 className="text-lg font-bold text-blue-900">{t('ideaModal.successTitle')}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-700">{t('ideaModal.successText')}</p>
                <button type="button" onClick={closeIdeaModal} className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700">{t('ideaModal.done')}</button>
              </div>
            ) : (
              <Formik initialValues={ideaInitialValues} validate={validateIdeaForm} onSubmit={handleIdeaSubmit}>
                {({ values, errors, touched, isSubmitting, handleBlur, handleChange, handleSubmit }) => {
                  const fieldClass = (field) => {
                    const hasError = touched[field] && errors[field]
                    return `mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none transition focus:ring-4 ${hasError ? 'border-rose-300 bg-rose-50 focus:border-rose-400 focus:ring-rose-100' : 'border-gray-200 bg-white focus:border-blue-500 focus:ring-blue-100'}`
                  }
                  const showError = (field) => touched[field] && errors[field] ? <p className="mt-1.5 text-xs font-semibold text-rose-600">{errors[field]}</p> : null

                  return (
                    <form onSubmit={handleSubmit} noValidate className="mt-7 grid gap-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <label className="block">
                          <span className="text-sm font-semibold text-slate-800">{t('ideaModal.name')}</span>
                          <input name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} type="text" className={fieldClass('name')} placeholder={t('ideaModal.namePlaceholder')} />
                          {showError('name')}
                        </label>
                        <label className="block">
                          <span className="text-sm font-semibold text-slate-800">{t('ideaModal.email')}</span>
                          <input name="email" value={values.email} onChange={handleChange} onBlur={handleBlur} type="email" className={fieldClass('email')} placeholder={t('ideaModal.emailPlaceholder')} />
                          {showError('email')}
                        </label>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <label className="block">
                          <span className="text-sm font-semibold text-slate-800">{t('ideaModal.ideaTitle')}</span>
                          <input name="ideaTitle" value={values.ideaTitle} onChange={handleChange} onBlur={handleBlur} type="text" className={fieldClass('ideaTitle')} placeholder={t('ideaModal.ideaTitlePlaceholder')} />
                          {showError('ideaTitle')}
                        </label>
                        <label className="block">
                          <span className="text-sm font-semibold text-slate-800">{t('ideaModal.category')}</span>
                          <select name="category" value={values.category} onChange={handleChange} onBlur={handleBlur} className={fieldClass('category')}>
                            <option value="SaaS">{t('ideaModal.categorySaas')}</option>
                            <option value="E-commerce">{t('ideaModal.categoryEcommerce')}</option>
                            <option value="Business">{t('ideaModal.categoryBusiness')}</option>
                            <option value="Portfolio">{t('ideaModal.categoryPortfolio')}</option>
                            <option value="Other">{t('ideaModal.categoryOther')}</option>
                          </select>
                        </label>
                      </div>

                      <label className="block">
                        <span className="text-sm font-semibold text-slate-800">{t('ideaModal.details')}</span>
                        <textarea name="details" value={values.details} onChange={handleChange} onBlur={handleBlur} className={`${fieldClass('details')} min-h-32`} placeholder={t('ideaModal.detailsPlaceholder')}></textarea>
                        {showError('details')}
                      </label>

                      {ideaSubmitError ? (
                        <p className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{ideaSubmitError}</p>
                      ) : null}

                      <button type="submit" disabled={isSubmitting} className="rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70">
                        {isSubmitting ? t('ideaModal.submitting') : t('ideaModal.submit')}
                      </button>
                    </form>
                  )
                }}
              </Formik>
            )}
          </div>
        </div>
      ) : null}
    </section>
  )
}
