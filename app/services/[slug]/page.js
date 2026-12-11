import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import { serviceDetails } from '../../../data/serviceDetails'
import { serviceEditorial } from '../../../data/serviceEditorial'
import Image from 'next/image'
import { blogPosts } from '../../../data/blogPosts'
import { organizationId, siteOrigin as origin } from '../../../lib/siteIdentity'
import { EditorialEnglishNotice, EditorialMain, EditorialText } from '../../../components/EditorialLanguage'

export const dynamicParams = false

export function generateStaticParams() {
  return serviceDetails.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = serviceDetails.find((item) => item.slug === slug)
  if (!service) notFound()

  const { title, description } = service
  const url = '/services/' + slug
  const image = '/service-' + serviceEditorial[slug].visual + '.webp'
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', locale: 'en_US', siteName: 'Themezyo', images: [image] },
    twitter: { card: 'summary', title, description, images: [image] },
  }
}

export default async function ServicePage({ params }) {
  const { slug } = await params
  const service = serviceDetails.find((item) => item.slug === slug)
  if (!service) notFound()

  const editorial = serviceEditorial[slug]
  const relatedServices = serviceDetails.filter((item) => item.slug !== slug && serviceEditorial[item.slug].visual === editorial.visual).slice(0, 3)
  const url = origin + '/services/' + slug
  const guides = blogPosts.filter((post) => post.service === slug || post.slug === service.guide).slice(0, 3)
  const demo = blogPosts.find((post) => post.template && (post.service === slug || post.slug === service.guide))
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    url,
    image: origin + '/service-' + editorial.visual + '.webp',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
      inLanguage: 'en',
    },
    '@id': url + '#service',
    provider: { '@id': organizationId },
  }
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      serviceSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumbs',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: origin + '/services' },
          { '@type': 'ListItem', position: 3, name: service.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        mainEntity: [{ '@type': 'Question', name: editorial.question, acceptedAnswer: { '@type': 'Answer', text: editorial.answer } }],
      },
    ],
  }

  return (
    <>
      <Header />
      <EditorialMain className="min-h-screen bg-gray-50">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <section className="studio-hero">
          <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-6 py-14 md:grid-cols-[1fr_15rem]">
            <div>
              <Link href="/services" className="font-semibold text-cyan-200 underline"><EditorialText label="allServices" /></Link>
              <h1 className="mt-5 text-balance text-4xl font-extrabold text-white sm:text-5xl"><EditorialText service={slug}>{service.title}</EditorialText></h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200"><EditorialText service={slug} summary>{service.description}</EditorialText></p>
              <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-cyan-200 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-100"><EditorialText label="discuss" /></Link>
            </div>
            <Image
              src={'/service-' + editorial.visual + '.webp'}
              alt=""
              width={480}
              height={480}
              unoptimized
              className="h-auto w-44 rounded-2xl border border-blue-100 md:w-full"
            />
          </div>
        </section>
        <section className="mx-auto max-w-5xl px-6 pt-12">
          <EditorialEnglishNotice className="mb-5 text-sm text-slate-600" />
          <h2 className="text-2xl font-bold text-slate-900"><EditorialText label="why" /></h2>
          <p lang="en" dir="ltr" className="mt-3 max-w-3xl leading-8 text-slate-700">{editorial.why}</p>
          <h2 className="mt-8 text-2xl font-bold text-slate-900"><EditorialText label="how" /></h2>
          <p lang="en" dir="ltr" className="mt-3 max-w-3xl leading-8 text-slate-700">{editorial.how}</p>
        </section>
        <div className="mx-auto grid max-w-5xl gap-6 px-6 py-10 md:grid-cols-2">
          {[
            ['symptoms', service.problems, 'list-disc'],
            ['deliverables', service.deliverables, 'list-decimal'],
          ].map(([heading, items, listStyle]) => (
            <section key={heading} className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="text-2xl font-bold text-slate-900"><EditorialText label={heading} /></h2>
              <ul lang="en" dir="ltr" className={`mt-4 space-y-3 ps-5 leading-7 text-slate-700 ${listStyle}`}>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <section className="mx-auto max-w-5xl px-6 pb-14">
          <h2 lang="en" dir="ltr" className="text-2xl font-bold text-slate-900">{editorial.question}</h2>
          <p lang="en" dir="ltr" className="mt-3 max-w-3xl leading-8 text-slate-700">{editorial.answer}</p>
          <div className="mt-7 flex flex-wrap gap-4">
            {guides.map((guide) => <Link key={guide.slug} href={'/blog/' + guide.slug} className="font-semibold text-blue-800 underline"><EditorialText post={guide.slug}>{guide.title}</EditorialText></Link>)}
            {demo && <Link href={'/templates/' + demo.template} className="font-semibold text-blue-800 underline"><EditorialText label="demo" /></Link>}
            <Link href="/assessment" className="font-semibold text-blue-800 underline"><EditorialText label="assessment" /></Link>
          </div>
          <nav aria-label="Related services" className="mt-8 border-t border-blue-100 pt-6">
            <h2 className="text-xl font-bold text-slate-900"><EditorialText label="relatedServices" /></h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              {relatedServices.map((item) => (
                <li key={item.slug}><Link className="font-semibold text-blue-700 underline" href={'/services/' + item.slug}><EditorialText service={item.slug}>{item.title}</EditorialText></Link></li>
              ))}
            </ul>
          </nav>
        </section>
      </EditorialMain>
      <Footer />
    </>
  )
}
