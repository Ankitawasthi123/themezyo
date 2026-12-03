'use client'

import { useState } from 'react'
import Link from 'next/link'
import { trackSiteEvent } from '../lib/siteAnalytics'

const checks = [
  ['build', 'A production build passes from a clean checkout', '/services/ai-production-readiness'],
  ['flows', 'Login, forms, and other critical journeys are tested', '/services/repair'],
  ['data', 'Data persists correctly and access is checked on the server', '/services/backend'],
  ['search', 'Canonical pages can be crawled and found through internal links', '/services/seo-geo'],
  ['release', 'Someone owns deployment, monitoring, and rollback', '/services/hosting'],
]

export default function WebsiteAssessment() {
  const [confirmed, setConfirmed] = useState([])
  const [result, setResult] = useState(null)

  function submit(event) {
    event.preventDefault()
    const gaps = checks.filter(([id]) => !confirmed.includes(id))
    setResult(gaps)
    trackSiteEvent('assessment_completed', { confirmed_count: confirmed.length })
  }

  return (
    <>
      <form onSubmit={submit} className="space-y-4 rounded-2xl border border-blue-100 bg-white p-6">
        <fieldset>
          <legend className="font-bold text-slate-900">Check only the items your team has already verified.</legend>
          <div className="mt-4 grid gap-3">
            {checks.map(([id, text]) => (
              <label key={id} className="flex items-start gap-3 rounded-lg border border-blue-100 p-3">
                <input type="checkbox" className="mt-1 h-5 w-5" checked={confirmed.includes(id)} onChange={({ target }) => {
                  setConfirmed((current) => target.checked ? [...current, id] : current.filter((item) => item !== id))
                  setResult(null)
                }} />
                <span>{text}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="rounded-lg bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">Show my gaps</button>
      </form>
      {result && <section aria-live="polite" className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-6">
        <h2 className="text-xl font-bold">Your assessment results</h2>
        <p className="mt-2">{checks.length - result.length} of {checks.length} checks confirmed. This self-assessment uses your answers. It does not scan your site.</p>
        {result.length > 0 && <ul className="mt-3 list-disc space-y-2 ps-5">
          {result.map(([id, text, href]) => <li key={id}><Link className="font-semibold text-blue-800 underline" href={href}>{text}</Link></li>)}
        </ul>}
      </section>}
    </>
  )
}
