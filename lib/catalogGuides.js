import { getTemplateCategories } from '../data/templates'

export const catalogGuideRoot = '/blog/category'

export function getCatalogGuideSlug(category) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function getCatalogGuidePath(category) {
  return catalogGuideRoot + '/' + getCatalogGuideSlug(category)
}

export function getCatalogGuides() {
  return getTemplateCategories().map((category) => ({
    ...category,
    slug: getCatalogGuideSlug(category.title),
    path: getCatalogGuidePath(category.title),
  }))
}

const catalogIcons = {
  SaaS: 'dashboard',
  'AI Apps': 'customize',
  'Digital Agency': 'portfolio',
  'E-commerce': 'ecommerce',
  Finance: 'dashboard',
  Career: 'portfolio',
  Education: 'blog',
  Healthcare: 'responsive',
  Cybersecurity: 'updates',
  Energy: 'performance',
  Automotive: 'customize',
  Industrial: 'business',
}

export function getCatalogIcon(category) {
  return '/icons/' + (catalogIcons[category] || 'landing') + '.svg'
}
