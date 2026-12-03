import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import WebsiteAssessment from '../../components/WebsiteAssessment'
import { organizationId, siteOrigin } from '../../lib/siteIdentity'

export const metadata = {
  title: 'Website and AI App Launch Readiness Assessment',
  description: 'Check production builds, core user journeys, data access, discoverability, and deployment before launching your website or AI app.',
  alternates: { canonical: '/assessment' },
  openGraph: { title: 'Website and AI App Launch Readiness Assessment', url: '/assessment', type: 'website' },
}

export default function AssessmentPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': siteOrigin + '/assessment#tool',
    url: siteOrigin + '/assessment',
    name: 'Themezyo launch readiness self-assessment',
    description: metadata.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web browser',
    isAccessibleForFree: true,
    publisher: { '@id': organizationId },
  }
  return (
    <>
      <Header />
      <main lang="en" dir="ltr">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <section className="studio-hero">
          <div className="relative mx-auto max-w-4xl px-6 py-14 text-white">
            <h1 className="text-balance text-4xl font-extrabold sm:text-5xl">Is your website or AI app ready to launch?</h1>
            <p className="mt-4 text-lg leading-8 text-slate-200">Use five checks to identify what your team still needs to verify. The results are based on your answers and no website address or credentials are required.</p>
          </div>
        </section>
        <section className="mx-auto max-w-4xl px-6 py-10">
          <h2 className="mb-5 text-2xl font-bold text-slate-900">Production readiness checklist</h2>
          <WebsiteAssessment />
          <Link href="/contact?intent=assessment" className="mt-6 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">Request a website assessment</Link>
        </section>
      </main>
      <Footer />
    </>
  )
}
