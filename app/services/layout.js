const title = 'Website & App Development and Repair Services'
const description = 'Themezyo rescues AI-built websites, completes unfinished apps, and improves design, security, hosting, and visibility in search engines and AI answers.'

export const metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: {
    title,
    description,
    url: '/services',
    siteName: 'Themezyo',
    type: 'website',
  },
  twitter: { card: 'summary', title, description },
}

export default function ServicesLayout({ children }) {
  return children
}
