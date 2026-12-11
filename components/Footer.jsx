'use client'

import Link from 'next/link'
import { useI18n } from './I18nProvider'
import { localizeTemplateCategory } from '../lib/templateLocalization'
import { trustCopy } from '../lib/trustCopy'
import { EditorialText } from './EditorialLanguage'
import { discoveryLocales, getDiscoveryPath, nativeLanguageNames } from '../lib/discoveryLocales'

export default function Footer(){
  const { language, t } = useI18n()
  const categoryLinks = ['SaaS', 'E-commerce', 'Healthcare', 'Education', 'Real Estate']

  return (
    <footer className="studio-footer mt-12 border-t">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/brand/themezyo-icon.png"
                alt="Themezyo"
                className="h-12 w-12 object-contain"
              />
              <span className="text-2xl font-extrabold text-slate-800">Themezyo</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-gray-600">{t('footer.tagline')}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {categoryLinks.map((category) => (
                <Link
                  key={category}
                  href={`/templates?category=${encodeURIComponent(category)}`}
                  className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-bold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {localizeTemplateCategory(category, language)}
                </Link>
              ))}
            </div>

          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <h5 className="text-sm font-extrabold uppercase tracking-[0.14em] text-slate-800">{t('footer.quick')}</h5>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li><Link href="/" className="transition hover:text-blue-600">{t('nav.home')}</Link></li>
                <li><Link href="/services" className="transition hover:text-blue-600">{t('nav.services')}</Link></li>
                <li><Link href="/templates" className="transition hover:text-blue-600">{t('nav.templates')}</Link></li>
                <li><Link href="/categories" className="transition hover:text-blue-600">{t('nav.categories')}</Link></li>
                <li><Link href="/templates?category=SaaS" className="transition hover:text-blue-600">{t('footer.saasSolutions')}</Link></li>
                <li><Link href="/templates?category=Healthcare" className="transition hover:text-blue-600">{t('footer.healthcareSolutions')}</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="text-sm font-extrabold uppercase tracking-[0.14em] text-slate-800">{t('footer.resources')}</h5>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li><Link href="/blog" className="transition hover:text-blue-600"><EditorialText label="blog" /></Link></li>
                <li><Link href="/help" className="transition hover:text-blue-600">{t('footer.documentation')}</Link></li>
                <li><Link href="/help" className="transition hover:text-blue-600">{t('footer.help')}</Link></li>
                <li><Link href="/templates" className="transition hover:text-blue-600">{t('footer.releases')}</Link></li>
                <li><Link href="/contact" className="transition hover:text-blue-600">{t('common.requestPaidSupport')}</Link></li>
                <li><Link href="/terms" className="transition hover:text-blue-600">{t('footer.license')}</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="text-sm font-extrabold uppercase tracking-[0.14em] text-slate-800">{t('footer.company')}</h5>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li><Link href="/about" className="transition hover:text-blue-600">{t('nav.about')}</Link></li>
                <li><Link href="/trust" className="transition hover:text-blue-600">{(trustCopy[language] || trustCopy.en)[5]}</Link></li>
                <li><Link href="/contact" className="transition hover:text-blue-600">{t('nav.contact')}</Link></li>
                <li><Link href="/privacy" className="transition hover:text-blue-600">{t('footer.privacy')}</Link></li>
                <li><Link href="/terms" className="transition hover:text-blue-600">{t('footer.terms')}</Link></li>
                <li><Link href="/refund" className="transition hover:text-blue-600">{t('footer.refund', 'Refund Policy')}</Link></li>
                <li><Link href="/cookies" className="transition hover:text-blue-600">{t('footer.cookies', 'Cookie Policy')}</Link></li>
                <li><Link href="/disclaimer" className="transition hover:text-blue-600">{t('footer.disclaimer', 'Disclaimer')}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <nav aria-label={t('nav.language')} className="mt-8">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-gray-700">
            {discoveryLocales.map((locale) => (
              <li key={locale}>
                <Link href={getDiscoveryPath(locale)} hrefLang={locale} lang={locale} prefetch={false} className="underline underline-offset-4 hover:text-blue-600">
                  <bdi>{nativeLanguageNames[locale]}</bdi>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 px-5 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">&copy; 2026 Themezyo. {t('footer.rights')}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/services" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700">
                {t('footer.exploreServices')}
              </Link>
              <Link href="/contact" className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">
                {t('nav.support')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
