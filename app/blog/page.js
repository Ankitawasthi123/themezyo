import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { CatalogCategoryIndex } from '../../components/CatalogBlog'
import { blogPosts } from '../../data/blogPosts'
import { blogDescription, blogTitle, blogUrl, getPostImage } from '../../lib/blog'
import { getCatalogGuides } from '../../lib/catalogGuides'
import { EditorialText } from '../../components/EditorialLanguage'
import DiscoveryLink from '../../components/DiscoveryLink'

export const metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: { canonical: blogUrl },
  openGraph: { title: blogTitle, description: blogDescription, url: blogUrl, type: 'website', locale: 'en_US' },
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <section className="studio-hero">
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h1 className="max-w-4xl text-balance text-4xl font-extrabold text-white sm:text-5xl"><EditorialText label="hubTitle" /></h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-200"><EditorialText label="hubIntro" /></p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <DiscoveryLink className="inline-flex font-semibold text-cyan-200 underline" />
              <a href="/rss.xml" className="font-semibold text-cyan-200 underline">RSS</a>
            </div>
          </div>
        </section>
        <CatalogCategoryIndex guides={getCatalogGuides().map(({ title, path, count }) => ({ title, path, count }))} />
        <section aria-labelledby="blog-list-title" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 id="blog-list-title" className="text-2xl font-extrabold text-slate-900"><EditorialText label="allGuides" /></h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {blogPosts.map((post) => {
              const image = getPostImage(post)
              return (
                <article key={post.slug} className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-600 motion-reduce:transition-none">
                  <div className="relative aspect-video overflow-hidden bg-blue-50">
                    <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className={post.template ? 'object-cover object-top' : post.cover ? 'object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105' : 'object-contain'} />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-sm font-semibold text-blue-800">
                      <span lang="en" dir="ltr" className="inline-block rounded-full bg-blue-50 px-3 py-1">{post.category}</span>
                    </p>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-slate-900">
                      <Link href={blogUrl + '/' + post.slug} className="after:absolute after:inset-0 group-hover:text-blue-800 group-hover:underline focus-visible:outline-none"><EditorialText post={post.slug}>{post.title}</EditorialText></Link>
                    </h3>
                    <p className="mt-3 leading-7 text-slate-600"><EditorialText post={post.slug} summary>{post.description}</EditorialText></p>
                    <div className="mt-auto pt-5 text-sm font-semibold text-blue-800" aria-hidden="true">
                      <EditorialText label="view">Read guide</EditorialText> <span className="ms-1">→</span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
