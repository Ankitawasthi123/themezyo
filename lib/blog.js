import { templates } from '../data/templates'

export const blogUrl = '/blog'
export const blogTitle = 'Knowledge Hub: AI, Website & App Guides'
export const blogDescription = 'Practical Themezyo guides for building AI apps, improving websites, finishing template projects, and fixing production issues.'
export const siteOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://themezyo.com').origin

export function getPostQuestions(post) {
  return post.questions || (post.faq ? [post.faq] : [])
}

export function getPostImage(post) {
  if (post.cover) return post.cover

  const template = templates.find(({ id }) => id === post.template)

  if (template?.thumbnail) {
    return {
      src: template.thumbnail,
      alt: template.title + ' template screenshot',
    }
  }

  return { src: '/service-' + post.art + '.webp', alt: '' }
}
