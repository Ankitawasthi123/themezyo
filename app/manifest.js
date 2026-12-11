import { siteDescription, siteName } from '../lib/siteIdentity'

export default function manifest() {
  return {
    id: '/',
    name: siteName,
    short_name: siteName,
    description: siteDescription,
    start_url: '/',
    scope: '/',
    display: 'browser',
    icons: [
      { src: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { src: '/brand/themezyo-icon.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
