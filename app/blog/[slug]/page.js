import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import { blogPosts } from '../../../data/blogPosts'
import { blogImplementationSections } from '../../../data/blogImplementationSections'
import { serviceDetails } from '../../../data/serviceDetails'
import { templates } from '../../../data/templates'
import { blogUrl, getPostImage, getPostQuestions, siteOrigin } from '../../../lib/blog'
import { BlogText } from '../../../components/BlogLanguage'
import { EditorialDate, EditorialMain, EditorialText } from '../../../components/EditorialLanguage'

export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }))
}

async function getPost(params) {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)
  if (!post) notFound()
  return post
}

export async function generateMetadata({ params }) {
  const post = await getPost(params)
  const url = blogUrl + '/' + post.slug
  const { title, description } = post
  const { src } = getPostImage(post)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article', locale: 'en_US', siteName: 'Themezyo', images: [src], section: post.category, publishedTime: post.publishedOn },
    twitter: { card: 'summary_large_image', title, description, images: [src] },
  }
}

export default async function BlogArticle({ params }) {
  const post = await getPost(params)
  const implementation = blogImplementationSections[post.slug]
  const sections = implementation ? [...post.sections, implementation] : post.sections
  const questions = getPostQuestions(post)
  const url = siteOrigin + blogUrl + '/' + post.slug
  const image = getPostImage(post)
  const service = serviceDetails.find(({ slug }) => slug === post.service)
  const template = templates.find(({ id }) => id === post.template)
  const relevance = (item) => 2 * Number(item.category === post.category) + Number(item.service === post.service)
  const related = blogPosts.filter((item) => item.slug !== post.slug)
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 3)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': url + '#article',
        mainEntityOfPage: url,
        url,
        headline: post.title,
        description: post.description,
        articleSection: post.category,
        inLanguage: 'en',
        ...(post.authoredOn ? { dateCreated: post.authoredOn } : {}),
        ...(post.publishedOn ? { datePublished: post.publishedOn } : {}),
        image: siteOrigin + image.src,
        author: { '@id': siteOrigin + '/#organization' },
        publisher: { '@id': siteOrigin + '/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteOrigin + '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: siteOrigin + blogUrl },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <Header />
      <EditorialMain className="min-h-screen bg-gray-50">
        <article>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
          <section className="studio-hero">
            <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8">
              <div>
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-200">
                  <Link href="/" className="underline"><EditorialText label="home">Home</EditorialText></Link>
                  <span aria-hidden="true">/</span>
                  <Link href={blogUrl} className="underline"><EditorialText label="blog" /></Link>
                </nav>
                <p className="mt-5 text-sm font-semibold text-cyan-200"><BlogText>{post.category}</BlogText></p>
                <h1 className="mt-3 text-balance text-4xl font-extrabold text-white sm:text-5xl"><EditorialText post={post.slug}>{post.title}</EditorialText></h1>
                <p className="mt-5 text-lg leading-8 text-slate-200"><EditorialText post={post.slug} summary>{post.description}</EditorialText></p>
                {post.questions && <p className="mt-3 text-sm text-slate-200"><BlogText>This guide is currently available in English.</BlogText></p>}
                <p className="mt-5 text-sm text-slate-200">
                  <EditorialText label="by" />{post.authoredOn && <> · <EditorialText label="written" /> <EditorialDate date={post.authoredOn} /></>}
                </p>
              </div>
              <figure className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-2">
                <div className="relative aspect-video">
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className={template ? 'rounded-lg object-cover object-top' : post.cover ? 'rounded-lg object-cover' : 'object-contain'} />
                </div>
                {template && <figcaption className="px-2 pb-1 pt-2 text-sm text-slate-200"><bdi>{template.title}</bdi> · <BlogText>Template preview</BlogText></figcaption>}
              </figure>
            </div>
          </section>

          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:px-8" lang={post.questions ? 'en' : undefined} dir={post.questions ? 'ltr' : undefined}>
            <div className="rounded-2xl border border-blue-100 bg-white p-6 sm:p-9">
              {sections.map(([heading, paragraph], index) => (
                <section key={heading} id={'part-' + (index + 1)} className="mb-8 scroll-mt-28">
                  <h2 className="text-2xl font-extrabold leading-snug text-slate-900"><BlogText>{heading}</BlogText></h2>
                  <p className="mt-3 leading-8 text-slate-700"><BlogText>{paragraph}</BlogText></p>
                </section>
              ))}
              {questions.length > 0 && (
                <section id="common-question" className="scroll-mt-28 space-y-6 border-t border-blue-100 pt-7">
                  {questions.length > 1 && <h2 className="text-2xl font-extrabold text-slate-900">Frequently asked questions</h2>}
                  {questions.map(([question, answer]) => {
                    const Heading = questions.length > 1 ? 'h3' : 'h2'
                    return (
                      <div key={question}>
                        <Heading className="text-xl font-extrabold leading-snug text-slate-900"><BlogText>{question}</BlogText></Heading>
                        <p className="mt-3 leading-8 text-slate-700"><BlogText>{answer}</BlogText></p>
                      </div>
                    )
                  })}
                </section>
              )}
              {post.sources && (
                <section className="mt-8 border-t border-blue-100 pt-7">
                  <h2 className="text-lg font-bold text-slate-900"><EditorialText label="references" /></h2>
                  <ul className="mt-3 space-y-2">
                    {post.sources.map(([label, href]) => <li key={href}><a href={href} className="font-semibold text-blue-800 underline"><BlogText>{label}</BlogText></a></li>)}
                  </ul>
                </section>
              )}
            </div>

            <aside className="self-start rounded-2xl border border-blue-100 bg-white p-5 lg:sticky lg:top-28">
              <nav aria-label="In this guide">
                <p className="font-bold text-slate-900"><EditorialText label="inGuide" /></p>
                <ul className="mt-3 space-y-3 text-sm">
                  {sections.map(([heading], index) => (
                    <li key={heading}><a href={'#part-' + (index + 1)} className="text-blue-800 underline"><BlogText>{heading}</BlogText></a></li>
                  ))}
                  {questions.length > 0 && <li><a href="#common-question" className="text-blue-800 underline">{questions.length > 1 ? 'Frequently asked questions' : <EditorialText label="question" />}</a></li>}
                </ul>
              </nav>
              <div className="mt-6 space-y-3 border-t border-blue-100 pt-5">
                {template && <Link href={'/templates/' + template.id} className="block font-semibold text-blue-800 underline"><EditorialText label="template" /> <bdi>{template.title}</bdi></Link>}
                <Link href={'/services/' + service.slug} className="block font-semibold text-blue-800 underline"><EditorialText service={service.slug}>{service.title}</EditorialText></Link>
                <Link href="/contact" className="inline-flex rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800"><EditorialText label="discuss" /></Link>
              </div>
            </aside>
          </div>
        </article>
        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8" aria-labelledby="related-guides">
          <h2 id="related-guides" className="text-2xl font-extrabold text-slate-900"><EditorialText label="relatedGuides" /></h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={blogUrl + '/' + item.slug} className="block h-full rounded-xl border border-blue-100 bg-white p-4 font-semibold text-blue-800 hover:underline"><EditorialText post={item.slug}>{item.title}</EditorialText></Link>
              </li>
            ))}
          </ul>
        </section>
      </EditorialMain>
      <Footer />
    </>
  )
}
