import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { supportEmail } from '../../lib/siteIdentity'

export const metadata = {
  title: 'How Themezyo Works',
  description: 'Know what Themezyo templates, project enquiries, and custom development cover and how to contact support.',
  alternates: { canonical: '/trust' },
  openGraph: { title: 'How Themezyo Works', url: '/trust', type: 'website' },
}

export default function TrustPage() {
  return (
    <>
      <Header />
      <main lang="en" dir="ltr">
        <section className="studio-hero">
          <div className="relative mx-auto max-w-4xl px-6 py-14 text-white">
            <h1 className="text-4xl font-extrabold sm:text-5xl">How Themezyo works</h1>
            <p className="mt-4 text-lg leading-8 text-slate-200">What you can preview, what a download includes, and what to confirm when you plan a project with us.</p>
          </div>
        </section>
        <div className="mx-auto max-w-4xl space-y-8 px-6 py-12 text-slate-700">
          <section>
            <h2 className="text-2xl font-bold text-slate-900">Understand what you are opening</h2>
            <p className="mt-3 leading-8">Catalog previews are starting points for evaluating layouts and workflows. Example reviews, stats, business names, and customer records inside a demo are illustrative. Check the template page for the source files and features included. Ask separately about live integrations, hosting, accessibility, and production testing.</p>
            <Link href="/templates" className="mt-3 inline-block font-semibold text-blue-800 underline">Browse template details</Link>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900">Agree on the scope before work starts</h2>
            <p className="mt-3 leading-8">An enquiry starts a conversation. Before approving custom work, confirm the deliverables, who owns repository and hosting access, what will be tested, how handover works, and whether ongoing support is included. Share a public link or a description first. Arrange a separate approved channel if the project needs private access.</p>
            <Link href="/services" className="mt-3 inline-block font-semibold text-blue-800 underline">Explore project services</Link>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900">Get help or report a problem</h2>
            <p className="mt-3 leading-8">If a demo, download, or enquiry is failing, send the page URL, the steps you took, and what you expected. Leave out passwords, keys, full card numbers, and private customer records. You can use the <Link href="/contact" className="font-semibold text-blue-800 underline">contact form</Link> or email <a href={'mailto:' + supportEmail} className="font-semibold text-blue-800 underline">{supportEmail}</a>.</p>
            <nav aria-label="Site policies" className="mt-4 flex flex-wrap gap-4">
              <Link href="/privacy" className="font-semibold text-blue-800 underline">Privacy</Link>
              <Link href="/terms" className="font-semibold text-blue-800 underline">Terms</Link>
              <Link href="/refund" className="font-semibold text-blue-800 underline">Refunds</Link>
            </nav>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
