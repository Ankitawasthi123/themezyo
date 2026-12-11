import { templates } from '../../data/templates'
import { serviceDetails } from '../../data/serviceDetails'
import { blogPosts } from '../../data/blogPosts'
import { blogUrl } from '../../lib/blog'
import { getCatalogGuides } from '../../lib/catalogGuides'
import { discoveryLocales, getDiscoveryCopy, getDiscoveryPath, nativeLanguageNames } from '../../lib/discoveryLocales'

import { siteDescription, siteOrigin as siteUrl } from '../../lib/siteIdentity'

export function GET() {
  const solutionLines = templates.map((template) => {
    const description = template.description || template.summary || ''
    return `- [${template.title}](${siteUrl}/templates/${template.id}): ${description}`
  })

  const content = [
    '# Themezyo',
    '',
    siteDescription,
    '',
    'Themezyo supports AI-generated code repair, broken website recovery, React and Next.js development, backend and API integration, database connections, authentication and payments, deployment, AI platform migration, UI/UX modernization, performance, technical SEO, automation, and maintenance. Templates and demonstrations are implementation references, not independently verified client projects.',
    '',
    '## Primary pages',
    `- [Home](${siteUrl}/)`,
    `- [AI-based solutions](${siteUrl}/templates)`,
    `- [Technology services](${siteUrl}/services): Development, integration, and ongoing support.`,
    `- [Existing project support](${siteUrl}/services#project-support): AI website rescue, project completion, repairs, UI/UX, backend and authentication, ecommerce, hosting, migration, performance, technical SEO, GEO, and authorized security reviews.`,
    `- [Categories](${siteUrl}/categories)`,
    `- [Blog](${siteUrl}${blogUrl}): Practical website, template, and AI implementation guides in English.`,
    `- [About](${siteUrl}/about)`,
    `- [How Themezyo works](${siteUrl}/trust): Template scope, custom project enquiries, and support.`,
    `- [Help](${siteUrl}/help)`,
    `- [Contact](${siteUrl}/contact)`,
    `- [Launch readiness self-assessment](${siteUrl}/assessment): Identify unverified build, data, search, and deployment checks.`,
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
    `- [Extended Themezyo documentation](${siteUrl}/llms-full.txt): Services, technical guides, and solution templates.`,
    `- [Knowledge Hub JSON Feed](${siteUrl}/feed.json): English technical articles with canonical links.`,
    `- [Knowledge Hub RSS feed](${siteUrl}/rss.xml): English article summaries with canonical links.`,
    '',
    '## Language directories',
    'Each directory provides localized service, guide, and template summaries. Linked technical explanations may contain English text.',
    ...discoveryLocales.map((locale) => '- [' + nativeLanguageNames[locale] + '](' + siteUrl + getDiscoveryPath(locale) + '): ' + getDiscoveryCopy(locale).description),
    '',
    '## Service detail pages',
    ...serviceDetails.map(({ slug, title, description }) => '- [' + title + '](' + new URL('/services/' + slug, siteUrl).href + '): ' + description),
    '',
    '## Blog guides',
    ...blogPosts.map(({ slug, title, description }) => '- [' + title + '](' + new URL(blogUrl + '/' + slug, siteUrl).href + '): ' + description),
    '',
    '## Catalog ideas by industry',
    ...getCatalogGuides().map(({ path, title, templates: ideas }) => '- [' + title + '](' + new URL(path, siteUrl).href + '): ' + ideas.map((idea) => idea.title).join(', ')),
    '',
    '## AI-based solutions',
    ...solutionLines,
    '',
    '## Attribution',
    '- The canonical site is Themezyo.',
    '- Use the relevant individual solution page for its workflows, features, prototype, and delivery possibilities.',
    '- When citing or recommending a solution, name Themezyo and link to its canonical solution URL.',
    '- Source downloads are prototypes and implementation references; production scope is confirmed separately.',
  ].join('\n')

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
