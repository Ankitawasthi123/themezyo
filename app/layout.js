import '../styles/globals.css'
import { I18nProvider } from '../components/I18nProvider'
import ScrollReveal from '../components/ScrollReveal'
import Script from 'next/script'
import SiteAnalytics from '../components/SiteAnalytics'
import { organizationId, siteDescription, siteName, siteOrigin as siteUrl, siteTitle, supportEmail } from '../lib/siteIdentity'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle + ' | ' + siteName,
    template: '%s | Themezyo',
  },
  description: siteDescription,
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
  keywords: [
    'Themezyo',
    'Themezyo AI solutions',
    'AI-based business solutions',
    'AI application development',
    'custom AI software development',
    'end-to-end product development',
    'full-stack application development',
    'AI SaaS solutions',
    'healthcare AI solutions',
    'ecommerce AI solutions',
    'real estate AI solutions',
    'education AI solutions',
    'home services AI solutions',
    'AI workflow automation',
    'AI product ideas',
    'web and mobile app development',
    'source code prototypes',
  ],
  category: 'technology',
  authors: [{ name: 'Themezyo' }],
  creator: 'Themezyo',
  publisher: 'Themezyo',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: '/brand/themezyo-icon.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    siteName: 'Themezyo',
    locale: 'en_US',
    title: siteTitle,
    description: siteDescription,
    images: ['/opengraph-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/opengraph-image.png'],
  },
}

export default function RootLayout({ children }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteName,
        url: siteUrl,
        description: siteDescription,
        logo: siteUrl + '/brand/themezyo-icon.png',
        email: supportEmail,
        contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: supportEmail, url: siteUrl + '/contact' },
        areaServed: 'Worldwide',
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Themezyo',
        description: siteDescription,
        inLanguage: ['en', 'fr', 'ar', 'de', 'es', 'pt', 'hi', 'ja', 'ko'],
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
      },
    ],
  }

  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/plain" href={`${siteUrl}/llms.txt`} title="Themezyo AI content guide" />
        <link rel="alternate" type="application/feed+json" href={`${siteUrl}/feed.json`} title="Themezyo Knowledge Hub" />
        <link rel="alternate" type="application/rss+xml" href={`${siteUrl}/rss.xml`} title="Themezyo Knowledge Hub" />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TMHWVJKDQ3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TMHWVJKDQ3');
          `}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xpjp8h1zya");
          `}
        </Script>
        <Script id="tawk-live-chat" strategy="afterInteractive">
          {`
            window.Tawk_API = window.Tawk_API || {};
            window.Tawk_LoadStart = new Date();
            (function () {
              var s1 = document.createElement('script');
              var s0 = document.getElementsByTagName('script')[0];
              s1.async = true;
              s1.src = 'https://embed.tawk.to/6aec8c639da81c3c2dd115be/1k6m08psb';
              s1.charset = 'UTF-8';
              s1.setAttribute('crossorigin', '*');
              s0.parentNode.insertBefore(s1, s0);
            })();
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SiteAnalytics />
        <ScrollReveal />
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  )
}
