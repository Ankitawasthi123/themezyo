import { templates } from '../data/templates'
import { serviceDetails } from '../data/serviceDetails'
import { serviceEditorial } from '../data/serviceEditorial'
import { blogPosts } from '../data/blogPosts'
import { blogUrl, getPostImage } from '../lib/blog'
import { getCatalogGuides } from '../lib/catalogGuides'

import { siteOrigin as siteUrl } from '../lib/siteIdentity'
import { discoveryLocales, getDiscoveryPath } from '../lib/discoveryLocales'

export default function sitemap() {
  const staticRoutes = ['', '/services', blogUrl, '/templates', '/categories', '/about', '/trust', '/contact', '/assessment', '/help', '/privacy', '/terms', '/refund', '/cookies', '/disclaimer']

  return [
    ...discoveryLocales.map((locale) => ({ url: new URL(getDiscoveryPath(locale), siteUrl).href })),
    ...getCatalogGuides().map(({ path, templates: ideas }) => ({
      url: new URL(path, siteUrl).href,
      images: ideas.filter(({ thumbnail }) => thumbnail).map(({ thumbnail }) => new URL(thumbnail, siteUrl).href),
    })),
    ...blogPosts.map((post) => ({
      url: new URL(blogUrl + '/' + post.slug, siteUrl).href,
      ...(post.authoredOn ? { lastModified: post.authoredOn } : {}),
      images: [new URL(getPostImage(post).src, siteUrl).href],
    })),
    ...serviceDetails.map(({ slug }) => ({
      url: new URL('/services/' + slug, siteUrl).href,
      images: [new URL('/service-' + serviceEditorial[slug].visual + '.webp', siteUrl).href],
    })),
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
    })),
    ...templates.map((template) => ({
      url: `${siteUrl}/templates/${template.id}`,
      images: template.thumbnail ? [`${siteUrl}${template.thumbnail}`] : undefined,
    })),
  ]
}
