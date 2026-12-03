import { notFound } from 'next/navigation'
import Header from '../../../../components/Header'
import Footer from '../../../../components/Footer'
import { CatalogCategoryGuide } from '../../../../components/CatalogBlog'
import { getCatalogGuides } from '../../../../lib/catalogGuides'
import { siteOrigin } from '../../../../lib/blog'
import { describeCatalogIdea } from '../../../../data/catalogIdeaDescriptions'
import { catalogArticleTitle, catalogServiceNotes } from '../../../../lib/catalogArticle'
import { catalogProjectGuidance } from '../../../../data/catalogProjectGuidance'

export const dynamicParams = false

export function generateStaticParams() {
  return getCatalogGuides().map(({ slug }) => ({ slug }))
}

async function getGuide(params) {
  const { slug } = await params
  const guide = getCatalogGuides().find((item) => item.slug === slug)
  if (!guide) notFound()
  return guide
}

export async function generateMetadata({ params }) {
  const guide = await getGuide(params)
  const title = catalogArticleTitle(guide)
  const description = guide.count === 1
    ? describeCatalogIdea(guide.templates[0])
    : 'Compare ' + guide.count + ' ' + guide.title + ' solutions from Themezyo with project screenshots and practical use cases.'
  const thumbnail = guide.templates[0].thumbnail
  return {
    title,
    description,
    alternates: { canonical: guide.path },
    openGraph: { title, description, url: guide.path, type: 'article', images: thumbnail ? [thumbnail] : [] },
  }
}

export default async function CategoryBlogPage({ params }) {
  const guide = await getGuide(params)
  const url = siteOrigin + guide.path
  const title = catalogArticleTitle(guide)
  const single = guide.count === 1 ? guide.templates[0] : null
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    url,
    headline: title,
    inLanguage: 'en',
    author: { '@id': siteOrigin + '/#organization' },
    ...(guide.templates[0].thumbnail ? { image: siteOrigin + guide.templates[0].thumbnail } : {}),
    ...(single ? { about: { '@id': siteOrigin + '/templates/' + single.id } } : { mainEntity: {
      '@type': 'ItemList',
      numberOfItems: guide.count,
      itemListElement: guide.templates.map((idea, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: idea.title,
        description: describeCatalogIdea(idea),
        url: siteOrigin + '/templates/' + idea.id,
      })),
    } }),
  }

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <CatalogCategoryGuide
        category={guide.title}
        title={title}
        ideas={guide.templates.map(({ id, title: ideaTitle, thumbnail, summary, description, features, images }) => ({
          id,
          title: ideaTitle,
          thumbnail,
          summary,
          description,
          features: [...new Set(features || [])].slice(0, 4),
          launchNote: catalogServiceNotes[id],
          guidance: catalogProjectGuidance[id],
          secondaryImage: single ? images?.find((image) => image !== thumbnail) : undefined,
        }))}
      />
      <Footer />
    </>
  )
}
