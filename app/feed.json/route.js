import { blogPosts } from '../../data/blogPosts'
import { blogDescription, blogTitle, blogUrl, getPostImage, getPostQuestions, siteOrigin } from '../../lib/blog'

export const dynamic = 'force-static'

export function GET() {
  const absolute = (path) => new URL(path, siteOrigin).href
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: blogTitle + ' | Themezyo',
    home_page_url: absolute(blogUrl),
    feed_url: absolute('/feed.json'),
    description: blogDescription,
    language: 'en',
    items: blogPosts.map((post) => {
      const url = absolute(blogUrl + '/' + post.slug)
      return {
        id: url,
        url,
        title: post.title,
        summary: post.description,
        content_text: [
          post.description,
          ...post.sections.map(([heading, body]) => heading + '\n' + body),
          ...getPostQuestions(post).map(([question, answer]) => question + '\n' + answer),
        ].join('\n\n'),
        image: absolute(getPostImage(post).src),
        tags: [post.category],
        ...(post.publishedOn ? { date_published: new Date(post.publishedOn).toISOString() } : {}),
      }
    }),
  }

  return Response.json(feed, { headers: { 'Content-Type': 'application/feed+json; charset=utf-8' } })
}
