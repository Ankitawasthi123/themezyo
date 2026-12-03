'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { getAiAttribution, trackSiteEvent } from '../lib/siteAnalytics'

export default function SiteAnalytics() {
  const pathname = usePathname()
  const landed = useRef(false)
  const previous = useRef(null)

  useEffect(() => {
    if (!landed.current) {
      landed.current = true
      if (getAiAttribution()) trackSiteEvent('ai_referral_landing')
    }
    if (pathname !== previous.current && pathname.startsWith('/services/')) {
      trackSiteEvent('service_view', { service_slug: pathname.slice('/services/'.length) })
    }
    previous.current = pathname
  }, [pathname])

  useEffect(() => {
    function trackLink(event) {
      const link = event.target instanceof Element && event.target.closest('a')
      if (!link) return
      const url = new URL(link.href, location.origin)
      if (url.origin === location.origin && url.pathname === '/contact') {
        trackSiteEvent('contact_click', { enquiry_type: url.searchParams.get('intent') === 'assessment' ? 'assessment' : 'general' })
      }
    }
    document.addEventListener('click', trackLink)
    return () => document.removeEventListener('click', trackLink)
  }, [])

  return null
}
