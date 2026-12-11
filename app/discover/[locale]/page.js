import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import { blogPosts } from '../../../data/blogPosts'
import { describeCatalogIdea } from '../../../data/catalogIdeaDescriptions'
import { blogSummaries, serviceSummaries } from '../../../data/editorialSummaries'
import { blogTitles, serviceTitles } from '../../../data/editorialTranslations'
import { serviceDetails } from '../../../data/serviceDetails'
import { templates } from '../../../data/templates'
import { discoveryLocales, getDiscoveryAlternates, getDiscoveryCopy, getDiscoveryPath, nativeLanguageNames } from '../../../lib/discoveryLocales'
import { localizeTemplateCategory } from '../../../lib/templateLocalization'
import { siteOrigin } from '../../../lib/siteIdentity'

export const dynamicParams = false

export function generateStaticParams() {
  return discoveryLocales.map((locale) => ({ locale }))
}

async function resolveLocale(params) {
  const { locale } = await params
  if (!discoveryLocales.includes(locale)) notFound()
  return locale
}

export async function generateMetadata({ params }) {
  const locale = await resolveLocale(params)
  const copy = getDiscoveryCopy(locale)
  const path = getDiscoveryPath(locale)
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: path, languages: getDiscoveryAlternates() },
    openGraph: { title: copy.title, description: copy.description, url: path, type: 'website' },
  }
}

function EntryList({ id, heading, items }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24">
      <h2 id={id} className="text-3xl font-extrabold text-slate-900">{heading}</h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {items.map(({ path, title, description, category, linkLanguage }) => (
          <li key={path} className="rounded-xl border border-blue-100 bg-white p-5">
            {category && <p className="mb-1 text-sm text-slate-600">{category}</p>}
            <h3 className="text-lg font-bold">
              <Link href={path} hrefLang={linkLanguage} className="text-blue-800 underline"><bdi>{title}</bdi></Link>
            </h3>
            <p className="mt-2 leading-7 text-slate-700">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default async function DiscoveryPage({ params }) {
  const locale = await resolveLocale(params)
  const copy = getDiscoveryCopy(locale)
  const index = discoveryLocales.indexOf(locale) - 1
  const path = getDiscoveryPath(locale)
  const url = siteOrigin + path
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage', '@id': url + '#page', url, name: copy.title,
        description: copy.description, inLanguage: locale, isPartOf: { '@id': siteOrigin + '/#website' },
      },
      {
        '@type': 'FAQPage', '@id': url + '#faq', inLanguage: locale,
        mainEntity: copy.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
      },
    ],
  }

  return (
    <>
      <Header />
      <main lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <section className="studio-hero">
          <div className="relative mx-auto max-w-6xl px-6 py-14 text-white">
            <h1 className="text-balance text-4xl font-extrabold sm:text-5xl">{copy.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">{copy.description}</p>
            <nav aria-label={copy.languages} className="mt-6 flex flex-wrap gap-2">
              {discoveryLocales.map((code) => (
                <Link key={code} href={getDiscoveryPath(code)} hrefLang={code} lang={code} aria-current={code === locale ? 'page' : undefined} className={code === locale ? 'rounded-full bg-cyan-200 px-4 py-2 text-sm font-bold text-slate-950' : 'rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10'}>
                  <bdi>{nativeLanguageNames[code]}</bdi>
                </Link>
              ))}
            </nav>
          </div>
        </section>
        <div className="mx-auto max-w-6xl space-y-12 px-6 py-12">
          {locale !== 'en' && <p className="rounded-xl bg-blue-50 p-4 leading-7 text-slate-700">{copy.detailNote}</p>}
          <section aria-labelledby="discovery-faq" className="rounded-2xl border border-blue-100 bg-white p-6">
            <h2 id="discovery-faq" className="text-2xl font-extrabold text-slate-900">{copy.questions}</h2>
            {copy.faq.map(([question, answer]) => (
              <div key={question} className="mt-5">
                <h3 className="font-bold text-slate-900">{question}</h3>
                <p className="mt-1 leading-7 text-slate-700">{answer}</p>
              </div>
            ))}
            <Link href="/contact" className="mt-5 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">{copy.contact}</Link>
          </section>
          <EntryList id="discovery-services" heading={copy.services} items={serviceDetails.map((service) => ({
            path: '/services/' + service.slug, title: serviceTitles[service.slug]?.[index] || service.title,
            description: serviceSummaries[service.slug]?.[index] || service.description, linkLanguage: 'en',
          }))} />
          <EntryList id="discovery-guides" heading={copy.articles} items={blogPosts.map((post) => ({
            path: '/blog/' + post.slug, title: blogTitles[post.slug]?.[index] || post.title,
            description: blogSummaries[post.slug]?.[index] || post.description, linkLanguage: 'en',
          }))} />
          <EntryList id="discovery-templates" heading={copy.templates} items={templates.map((template) => ({
            path: '/templates/' + template.id, title: template.title,
            description: describeCatalogIdea(template, locale), category: localizeTemplateCategory(template.category, locale),
          }))} />
        </div>
      </main>
      <Footer />
    </>
  )
}
