import Header from '../components/Header'
import Hero from '../components/Hero'
import SmartTemplatePicker from '../components/SmartTemplatePicker'
import Categories from '../components/Categories'
import TemplatesGrid from '../components/TemplatesGrid'
import Features from '../components/Features'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'
import Link from 'next/link'
import { siteDescription, siteTitle } from '../lib/siteIdentity'

const featuredServices = [
  {
    title: 'Build an AI application',
    description: 'Put AI search, recommendations, or a document assistant into a product with the UX, data, and evaluation it needs.',
    href: '/services/ai-applications',
  },
  {
    title: 'Automate a business workflow',
    description: 'Connect your tools, automate repeatable tasks, and route exceptions to the people who can resolve them.',
    href: '/services/ai-automation',
  },
  {
    title: 'Rescue an AI-built project',
    description: 'Recover broken builds, complete missing integrations, and prepare your existing app for production.',
    href: '/services/ai-rescue',
  },
]

export const metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: { title: siteTitle, description: siteDescription, url: '/', type: 'website' },
  alternates: {
    canonical: '/',
  },  
}

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <section lang="en" dir="ltr" className="border-b border-blue-100 bg-white/75 py-14 sm:py-16" aria-labelledby="featured-services-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="featured-services-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">What can we help you build?</h2>
              <Link href="/services" className="rounded-lg border border-blue-200 bg-white px-4 py-2.5 font-semibold text-blue-800 hover:bg-blue-50">View all services</Link>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {featuredServices.map(({ title, description, href }) => (
                <Link key={href} href={href} className="group flex h-full flex-col rounded-2xl border border-blue-100 bg-white p-6 transition-colors hover:border-blue-400 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                  <span aria-hidden="true" className="mb-4 h-1 w-10 rounded-full bg-gradient-to-r from-blue-600 to-sky-500" />
                  <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section lang="en" dir="ltr" className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 pt-8 sm:px-6 lg:px-8" aria-label="Project resources">
          <Link href="/assessment" className="font-semibold text-blue-800 underline">Check website launch readiness</Link>
          <Link href="/blog" className="font-semibold text-blue-800 underline">Browse the technical Knowledge Hub</Link>
        </section>
        <SmartTemplatePicker />
        <Categories />
        <TemplatesGrid />
        <Features />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
