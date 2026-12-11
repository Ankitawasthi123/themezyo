import { blogPosts } from '../../data/blogPosts'
import { serviceDetails } from '../../data/serviceDetails'
import { templates } from '../../data/templates'
import { blogUrl, getPostQuestions } from '../../lib/blog'
import { discoveryLocales, getDiscoveryPath, nativeLanguageNames } from '../../lib/discoveryLocales'
import { siteDescription, siteName, siteOrigin } from '../../lib/siteIdentity'

export const dynamic = 'force-static'

export function GET() {
  const heading = (title, path) => '### [' + title + '](' + new URL(path, siteOrigin).href + ')'
  const sections = [
    '# ' + siteName,
    siteDescription,
    'This document is in English. The language directories below provide translated summaries.',
    '## Language directories',
    discoveryLocales.map((locale) => '- [' + nativeLanguageNames[locale] + '](' + new URL(getDiscoveryPath(locale), siteOrigin).href + ')').join('\n'),
    '## Services',
    ...serviceDetails.map((service) => [
      heading(service.title, '/services/' + service.slug),
      service.description,
      'Common problems: ' + service.problems.join('; '),
      'Typical deliverables:\n' + service.deliverables.map((item) => '- ' + item).join('\n'),
    ].join('\n\n')),
    '## Knowledge Hub',
    ...blogPosts.map((post) => [
      heading(post.title, blogUrl + '/' + post.slug),
      post.description,
      ...post.sections.map(([title, body]) => '#### ' + title + '\n\n' + body),
      ...getPostQuestions(post).map(([question, answer]) => '#### ' + question + '\n\n' + answer),
    ].join('\n\n')),
    '## Solution templates',
    'Templates illustrate implementation possibilities. Production scope is confirmed separately.',
    ...templates.map((template) => [
      heading(template.title, '/templates/' + template.id),
      template.description || template.summary,
    ].filter(Boolean).join('\n\n')),
  ]

  return new Response(sections.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
