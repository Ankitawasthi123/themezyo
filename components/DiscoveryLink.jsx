'use client'

import Link from 'next/link'
import { useI18n } from './I18nProvider'
import { getDiscoveryCopy, getDiscoveryPath } from '../lib/discoveryLocales'

export default function DiscoveryLink({ className }) {
  const { language } = useI18n()
  return <Link href={getDiscoveryPath(language)} className={className}>{getDiscoveryCopy(language).link}</Link>
}
