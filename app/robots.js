import { siteOrigin } from '../lib/siteIdentity'

export default function robots() {
  const publicContent = { allow: '/', disallow: ['/api/', '/downloads/'] }
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'],
        ...publicContent,
      },
      {
        // Preserve the existing permissions for training and separately controlled uses.
        userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'Meta-ExternalAgent', 'Bytespider', 'cohere-ai'],
        ...publicContent,
      },
      { userAgent: ['Applebot'], ...publicContent },
      { userAgent: '*', ...publicContent },
    ],
    sitemap: siteOrigin + '/sitemap.xml',
  }
}
