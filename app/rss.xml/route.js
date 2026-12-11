import { blogPosts } from '../../data/blogPosts'
import { blogDescription, blogTitle, blogUrl, siteOrigin } from '../../lib/blog'

export const dynamic = 'force-static'

const xmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }
const escapeXml = (value) => value.replace(/[&<>"']/g, (character) => xmlEntities[character])

export function GET() {
  const items = blogPosts.map((post) => {
    const url = escapeXml(new URL(blogUrl + '/' + post.slug, siteOrigin).href)
    return [
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid>${url}</guid>`,
      `      <description>${escapeXml(post.description)}</description>`,
      `      <category>${escapeXml(post.category)}</category>`,
      ...(post.publishedOn ? [`      <pubDate>${new Date(post.publishedOn).toUTCString()}</pubDate>`] : []),
      '    </item>',
    ].join('\n')
  })

  const feed = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(blogTitle)} | Themezyo</title>`,
    `    <link>${escapeXml(new URL(blogUrl, siteOrigin).href)}</link>`,
    `    <description>${escapeXml(blogDescription)}</description>`,
    '    <language>en</language>',
    `    <atom:link href="${escapeXml(new URL('/rss.xml', siteOrigin).href)}" rel="self" type="application/rss+xml"/>`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')

  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
