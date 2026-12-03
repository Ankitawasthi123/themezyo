import Link from 'next/link'

const services = [
  ["ai-rescue","AI website and application rescue","Recover projects built with Lovable, Bolt, Replit, Cursor, ChatGPT, Claude, or v0. We diagnose broken React and Next.js code, dependency conflicts, build failures, and features that work in preview but fail in production."],
  ["project-completion","Incomplete project completion","Take over stalled websites, mobile apps, SaaS products, and dashboards. We finish forms and business workflows, connect real data, and prepare prototypes and MVPs for launch."],
  ["repair","Website and application repair","Fix blank screens, crashes, broken navigation, missing media, search failures, mobile layouts, hydration errors, and integrations that stopped working after an update."],
  ["design","UI/UX and design improvements","Improve responsive layouts, accessibility, branding, typography, navigation, dashboards, and checkout. We also implement design systems and turn Figma files into working interfaces."],
  ["backend","Backend, database, and API solutions","Replace dummy data, connect databases, implement CRUD and business logic, and fix migrations, slow queries, uploads, validation, real-time updates, and webhooks."],
  ["authentication","Authentication and user management","Repair registration, sign-in, email verification, password resets, sessions, and redirects. We implement social login, account recovery, role-based access, and multi-factor authentication."],
  ["payments","Payments and ecommerce","Fix carts, checkout, subscriptions, recurring billing, payment webhooks, and status updates. We integrate Stripe, PayPal, and Razorpay and improve orders, inventory, discounts, and invoices."],
  ["hosting","Deployment and hosting","Resolve production builds, hosting configuration, DNS, SSL, and environment issues. We can set up staging and CI/CD, deploy application servers and databases, or migrate to a new host."],
  ["migration","AI platform migration and code ownership","Move eligible Lovable, Bolt, or Replit projects to repositories and hosting you control. We review export rights and technical limits, migrate data, and replace platform-specific dependencies where practical."],
  ["performance","Website and app performance","Improve mobile loading, Core Web Vitals, dashboards, and API response times. We address large bundles, slow queries, redundant requests, unoptimized media, and caching."],
  ["seo-geo","Technical SEO and AI search visibility","Improve discoverability with crawlable pages, clear service descriptions, structured data, metadata, sitemaps, canonical URLs, redirects, and internal links. We also help diagnose indexing issues and configure Search Console and local SEO."],
  ["security","Security review and remediation","With customer authorization, we review exposed credentials, dependencies, security headers, database permissions, access controls, input validation, and uploads. We prioritize fixes based on risk."],
]

const serviceIcons = {
  'ai-rescue': 'm8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14',
  'project-completion': 'M8 5H5v15h14V5h-3M9 3h6v4H9zM8 13l2 2 5-5',
  repair: 'M14 6a4 4 0 0 0-5 5l-5 5a2 2 0 0 0 3 3l5-5a4 4 0 0 0 5-5l-3 3-2-2 2-4Z',
  design: 'M3 5h18v14H3zM3 9h18M9 9v10m4-6h5m-5 3h3',
  backend: 'M20 6c0 2-3.6 3-8 3S4 8 4 6s3.6-3 8-3 8 1 8 3ZM4 6v12c0 2 3.6 3 8 3s8-1 8-3V6M4 12c0 2 3.6 3 8 3s8-1 8-3',
  authentication: 'M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3',
  payments: 'M3 5h18v14H3zM3 10h18M7 15h4',
  hosting: 'M7 18H6a4 4 0 1 1 .7-7.9 5.5 5.5 0 0 1 10.7 1.4 3.3 3.3 0 1 1 .6 6.5h-1m-5 3V12m-3 3 3-3 3 3',
  migration: 'M3 6h13m-3-3 3 3-3 3m8 9H8m3-3-3 3 3 3',
  performance: 'M4 18a9 9 0 1 1 16 0H4Zm8-3 4-4M8 10l1 1m3-3v1',
  'seo-geo': 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 4 6 6M8 10h4m-2-2v4',
  security: 'M12 3 4 6v5c0 5 4 8 8 10 4-2 8-5 8-10V6l-8-3Zm-3 9 2 2 4-4',
}

function ServiceIcon({ id }) {
  return (
    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-100 transition-colors group-hover:bg-blue-100 group-focus-within:bg-blue-100">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d={serviceIcons[id]} />
      </svg>
    </span>
  )
}

const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://themezyo.com').origin
const pageUrl = origin + '/services'

export default function ProjectSupport() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Themezyo project support services',
    itemListElement: services.map(([id, name, description], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name,
        description,
        url: pageUrl + '/' + id,
        provider: { '@id': origin + '/#organization' },
      },
    })),
  }

  return (
    <section id="project-support" lang="en" dir="ltr" className="scroll-mt-24 border-y border-blue-100 bg-gradient-to-b from-blue-50 to-slate-50 py-14 sm:py-20" aria-labelledby="project-support-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="project-support-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Fix, finish, and improve your website or app</h2>
          <p className="mt-4 leading-7 text-slate-600">Bring us an existing codebase or a project that got stuck. We can diagnose the problem, finish the build, get it running in production, and support it after launch.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([id, name, description]) => (
            <article key={id} id={id} className="group flex scroll-mt-24 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-blue-300 focus-within:border-blue-300 sm:p-6">
              <div className="flex items-center gap-4">
                <ServiceIcon id={id} />
                <h3 className="text-lg font-bold leading-snug text-slate-900">{name}</h3>
              </div>
              <p className="mb-5 mt-4 leading-7 text-slate-600">{description}</p>
              <div className="mt-auto border-t border-slate-100 pt-4">
                <Link href={'/services/' + id} aria-label={'View details about ' + name} className="inline-flex min-h-11 items-center rounded-md bg-blue-50 px-3 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                  View service details
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start gap-5 rounded-2xl border border-blue-100 bg-white p-6 sm:flex-row sm:gap-8">
          <ServiceIcon id="seo-geo" />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-900">What is GEO?</h3>
            <p className="mt-2 max-w-3xl leading-7 text-slate-600">Generative engine optimization (GEO) helps AI search systems discover and interpret public content. Clear, factual answers and crawlable pages support discovery. Search platforms determine indexing, rankings, and citations.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 self-start rounded-lg bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Discuss your project</Link>
        </div>
      </div>
    </section>
  )
}
