export const siteOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://themezyo.com').origin
export const siteName = 'Themezyo'
export const siteTitle = 'AI Website Repair & Application Development'
export const siteDescription = 'Themezyo repairs AI-built websites, completes unfinished projects, and builds, deploys, and maintains web, mobile, and AI applications.'
export const organizationId = siteOrigin + '/#organization'
export const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@themezyo.com'
