import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import { createIndexNowPayload } from '../lib/indexNow.mjs'
import { classifyAiReferral } from '../lib/siteAnalytics.js'
import { aiGuidePosts } from '../data/aiGuidePosts.js'
import { aiGuideTitles } from '../data/aiGuideEditorial.js'

function htmlDecode(value) {
  return value.replaceAll('&amp;', '&').replaceAll('&quot;', '"')
}

const reservation = createServer()
await new Promise((resolve, reject) => {
  reservation.once('error', reject)
  reservation.listen(0, '127.0.0.1', resolve)
})
const { port } = reservation.address()
await new Promise((resolve, reject) => reservation.close((error) => error ? reject(error) : resolve()))

const child = spawn(process.execPath, ['.next/standalone/server.js'], {
  // Placeholder credentials force the notification helper down the no-delivery path.
  env: { ...process.env, HOSTNAME: '127.0.0.1', PORT: String(port), SMTP_USER: 'your-audit-user', SMTP_PASS: 'your-audit-password' },
  stdio: ['ignore', 'ignore', 'inherit'],
})
const exit = once(child, 'exit')
const base = 'http://127.0.0.1:' + port
const request = (path, init = {}) => fetch(base + path, { signal: AbortSignal.timeout(8000), redirect: 'manual', ...init })

try {
  let ready = false
  for (let attempt = 0; attempt < 35; attempt++) {
    if (child.exitCode !== null) break
    try {
      ready = (await request('/robots.txt')).ok
      if (ready) break
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 150))
  }
  assert(ready, 'Start with a successful standalone production build')

  const robots = await request('/robots.txt').then((response) => response.text())
  for (const crawler of ['OAI-SearchBot', 'GPTBot', 'Claude-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Googlebot', 'Google-Extended', 'bingbot']) {
    assert(robots.includes('User-Agent: ' + crawler), crawler)
  }
  assert.match(robots, /Disallow: \/api\//)
  const sitemapResponse = await request('/sitemap.xml')
  assert.equal(sitemapResponse.status, 200)
  const sitemap = await sitemapResponse.text()
  assert.match(sitemap, /<urlset\b/)
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(htmlDecode(match[1])))
  assert(urls.length > 100)
  assert.equal(new Set(urls.map((url) => url.href)).size, urls.length)
  assert(urls.every((url) => url.origin === urls[0].origin && !url.search && !url.hash && !/^\/(?:api|downloads)\//.test(url.pathname)))
  assert(robots.includes('Sitemap: ' + urls[0].origin + '/sitemap.xml'))

  for (let offset = 0; offset < urls.length; offset += 8) {
    await Promise.all(urls.slice(offset, offset + 8).map(async (url) => {
      const response = await request(url.pathname)
      assert.equal(response.status, 200, url.pathname)
      assert(!/noindex/i.test(response.headers.get('x-robots-tag') || ''), url.pathname)
      const html = await response.text()
      assert(!/<meta[^>]+(?:name="robots"|name="googlebot")[^>]+noindex/i.test(html), url.pathname)
      assert.match(html, /<h1(?:>|\s)/, url.pathname + ' missing rendered heading')
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"\s*\/?>/)
      assert.equal(canonical && new URL(htmlDecode(canonical[1])).href, url.href, url.pathname + ' canonical')
      for (const json of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
        JSON.parse(json[1])
      }
    }))
  }

  const manifest = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'))
  const indexedPaths = new Set(urls.map(({ pathname }) => pathname))
  const otherPaths = Object.keys(manifest.routes).filter((path) => !path.startsWith('/_') && !indexedPaths.has(path))
  for (const path of otherPaths) {
    const response = await request(path)
    assert.equal(response.status, 200, path)
    await response.body?.cancel()
  }
  console.log('Verified ' + otherPaths.length + ' additional prerendered routes outside the sitemap.')

  const guide = await request('/llms.txt').then((response) => response.text())
  const rssResponse = await request('/rss.xml')
  assert.equal(rssResponse.status, 200)
  assert.match(rssResponse.headers.get('content-type'), /^application\/rss\+xml\b/)
  const rss = await rssResponse.text()
  assert.match(rss, /<rss version="2\.0"/)
  const rssItems = [...rss.matchAll(/<item>\s*<title>[^<]+<\/title>\s*<link>([^<]+)<\/link>/g)]
  const articleUrls = urls.filter(({ pathname }) => /^\/blog\/[^/]+$/.test(pathname))
  assert.deepEqual(rssItems.map(([, url]) => htmlDecode(url)).sort(), articleUrls.map(({ href }) => href).sort())
  const blogHtml = await request('/blog').then((response) => response.text())
  assert(blogHtml.includes('type="application/rss+xml"'))
  assert(blogHtml.includes('href="/rss.xml"'))
  assert(guide.includes('/rss.xml'))
  const jsonFeedResponse = await request('/feed.json')
  assert.equal(jsonFeedResponse.status, 200)
  assert.match(jsonFeedResponse.headers.get('content-type'), /^application\/feed\+json\b/)
  const jsonFeed = await jsonFeedResponse.json()
  assert.equal(jsonFeed.version, 'https://jsonfeed.org/version/1.1')
  assert.deepEqual(jsonFeed.items.map(({ url }) => url).sort(), articleUrls.map(({ href }) => href).sort())
  assert(jsonFeed.items.every(({ id, url, content_text }) => id === url && content_text.trim()))
  assert(blogHtml.includes('type="application/feed+json"'))
  const fullResponse = await request('/llms-full.txt')
  assert.equal(fullResponse.status, 200)
  assert.match(fullResponse.headers.get('content-type'), /^text\/plain\b/)
  const fullGuide = await fullResponse.text()
  for (const { href, pathname } of urls.filter(({ pathname }) => /^\/(?:services|templates|discover|blog)\/[^/]+$/.test(pathname))) {
    assert(fullGuide.includes(href), pathname + ' missing from extended guide')
  }
  assert(guide.includes('/llms-full.txt'))
  assert.equal(new Set(aiGuidePosts.map(({ category }) => category)).size, 15)
  for (const src of new Set(aiGuidePosts.map(({ cover }) => cover.src))) {
    const response = await request(src)
    assert.equal(response.status, 200, src)
    assert.match(response.headers.get('content-type'), /^image\/webp\b/)
    await response.body.cancel()
  }
  for (const post of aiGuidePosts) {
    const path = '/blog/' + post.slug
    assert.equal(aiGuideTitles[post.slug]?.filter(Boolean).length, 8, path + ' missing a localized title')
    assert(blogHtml.includes('href="' + path + '"'), path + ' missing from the blog index')
    assert(guide.includes(path), path + ' missing from the discovery guide')
    const item = jsonFeed.items.find(({ url }) => new URL(url).pathname === path)
    assert(item?.date_published, path + ' missing its dated feed entry')
    const html = await request(path).then((response) => response.text())
    assert(html.includes('id="part-4"'), path + ' missing the practical exercise')
    assert(html.includes(post.cover.src) && html.includes(post.cover.alt), path + ' missing its editorial cover')
    assert(html.includes('id="common-question"'), path + ' missing the visible questions section')
    for (const [question, answer] of post.questions) {
      assert(htmlDecode(html).includes(question), path + ' missing question: ' + question)
      assert(item.content_text.includes(question + '\n' + answer), path + ' missing a feed answer')
      assert(fullGuide.includes(question + '\n\n' + answer), path + ' missing a discovery answer')
    }
  }
  const manifestResponse = await request('/manifest.webmanifest')
  assert.equal(manifestResponse.status, 200)
  assert.equal((await manifestResponse.json()).name, 'Themezyo')
  assert(blogHtml.includes('rel="manifest"'))
  const ogResponse = await request('/opengraph-image.png')
  assert.equal(ogResponse.status, 200)
  assert.match(ogResponse.headers.get('content-type'), /^image\/png\b/)
  const og = Buffer.from(await ogResponse.arrayBuffer())
  assert.deepEqual([og.readUInt32BE(16), og.readUInt32BE(20)], [1200, 630])
  const security = await request('/.well-known/security.txt')
  assert.equal(security.status, 200)
  assert.match(security.headers.get('content-type'), /^text\/plain\b/)
  const securityText = await security.text()
  assert.match(securityText, /^Contact: mailto:\S+/m)
  const expires = Date.parse(securityText.match(/^Expires: (.+)$/m)?.[1])
  assert(expires > Date.now(), 'Review and renew security.txt')
  for (const path of ['/favicon.ico', '/indexnow-key.txt']) {
    assert.equal((await request(path)).status, 200, path)
  }
  assert(guide.includes('/services/nextjs-application-repair'))
  assert(guide.includes('/assessment'))
  assert(guide.includes('/blog/why-nextjs-login-works-locally-but-fails-in-production'))

  const locales = ['en', 'fr', 'de', 'ar', 'es', 'pt', 'hi', 'ja', 'ko']
  const titleSet = new Set()
  const homeHtml = await request('/').then((response) => response.text())
  for (const locale of locales) {
    assert([...homeHtml.matchAll(/<a[^>]+>/gi)].some(([tag]) => tag.toLowerCase().includes('hreflang="' + locale + '"') && tag.includes(' href="/discover/' + locale + '"')), 'Missing homepage language link for ' + locale)
  }
  const serviceImages = [...sitemap.matchAll(/<url>\s*<loc>[^<]+\/services\/[^<]+<\/loc>\s*<image:image>\s*<image:loc>([^<]+)<\/image:loc>/g)]
  assert.equal(serviceImages.length, urls.filter(({ pathname }) => pathname.startsWith('/services/')).length)
  for (const image of new Set(serviceImages.map(([, url]) => new URL(htmlDecode(url)).pathname))) {
    const response = await request(image)
    assert.equal(response.status, 200, image)
    assert.match(response.headers.get('content-type'), /^image\//)
    await response.body.cancel()
  }
  for (const locale of locales) {
    const page = '/discover/' + locale
    assert(urls.some(({ pathname }) => pathname === page), page + ' missing from sitemap')
    assert(guide.includes(page), page + ' missing from AI discovery guide')
    const html = await request(page).then((response) => response.text())
    assert(html.includes('<main lang="' + locale + '" dir="' + (locale === 'ar' ? 'rtl' : 'ltr') + '">'))
    assert(html.includes('"inLanguage":"' + locale + '"'))
    assert(html.includes('id="discovery-services"') && html.includes('id="discovery-guides"') && html.includes('id="discovery-templates"'))
    titleSet.add(html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1])
    for (const target of [...locales, 'x-default']) {
      const alternate = '/discover/' + (target === 'x-default' ? 'en' : target)
      assert(html.includes('hrefLang="' + target + '" href="' + urls[0].origin + alternate + '"'), page + ' missing alternate ' + target)
    }
  }
  assert.equal(titleSet.size, locales.length, 'The localized directory titles must differ')
  assert(!titleSet.has(undefined))
  assert.equal((await request('/discover/xx')).status, 404)
  for (const agent of ['Googlebot', 'bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'ChatGPT-User', 'Claude-User', 'Perplexity-User']) {
    const response = await request('/discover/ar', { headers: { 'User-Agent': agent } })
    assert.equal(response.status, 200, agent)
    assert((await response.text()).includes('<main lang="ar" dir="rtl">'), agent)
  }

  const key = (await readFile('public/indexnow-key.txt', 'utf8')).trim()
  assert.equal((await request('/indexnow-key.txt').then((response) => response.text())).trim(), key)
  assert.equal(createIndexNowPayload(urls[0].origin, key, ['/services', '/services']).urlList.length, 1)
  assert.throws(() => createIndexNowPayload(urls[0].origin, key, ['https://example.net/services']))
  assert.throws(() => createIndexNowPayload(urls[0].origin, key, ['/api/contact']))

  assert.deepEqual(classifyAiReferral('https://chatgpt.com/', ''), { source: 'chatgpt', signal: 'referrer' })
  assert.deepEqual(classifyAiReferral('', 'claude.ai'), { source: 'claude', signal: 'utm_source' })
  assert.equal(classifyAiReferral('https://example.com/?ref=chatgpt.com', ''), null)
  assert.equal(classifyAiReferral('', ''), null)
  assert.equal(classifyAiReferral('', '__proto__'), null)

  const service = await request('/services/nextjs-application-repair').then((response) => response.text())
  assert(service.includes('Why this problem happens') && service.includes('FAQPage') && service.includes('BreadcrumbList'))
  const assessment = await request('/assessment').then((response) => response.text())
  assert(assessment.includes('/contact?intent=assessment') && assessment.includes('SoftwareApplication'))
  assert.equal((await request('/unpublished-search-check')).status, 404)
  assert.equal((await request('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status, 422)
  const post = (path, body) => request(path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  })
  assert.equal((await post('/api/contact', null)).status, 400)
  assert.equal((await post('/api/ideas', { details: 'x'.repeat(33000) })).status, 413)
  for (const [route, data] of [
    ['/api/contact', { name: 'Audit only', email: 'audit@example.invalid', subject: 'Review', message: 'This must not send an email.' }],
    ['/api/ideas', { name: 'Audit only', email: 'audit@example.invalid', ideaTitle: 'Test idea', category: 'SaaS', details: 'This local audit must not send an email.' }],
    ['/api/newsletter', { email: 'audit@example.invalid' }],
  ]) {
    const response = await post(route, data)
    assert.equal(response.status, 503, route + ' must not claim success without delivery')
    assert.equal(response.headers.get('cache-control'), 'no-store')
    assert(!(await response.text()).includes('audit@example.invalid'), route + ' echoed user data')
  }
  assert.equal((await request('/downloads/cloudcrave')).status, 400)
  const archive = await request('/downloads/cloudcrave?city=Audit')
  assert.equal(archive.status, 200)
  assert.equal(archive.headers.get('content-type'), 'application/zip')
  assert.match(archive.headers.get('cache-control'), /no-store/)
  assert.equal(Buffer.from(await archive.arrayBuffer()).subarray(0, 2).toString(), 'PK')
  const trust = await request('/trust')
  assert.equal(trust.status, 200)
  assert((await trust.text()).includes('How Themezyo works'))
  assert(urls.some(({ pathname }) => pathname === '/trust'))
  console.log('Validated ' + urls.length + ' indexable pages over HTTP, canonical URLs, public metadata, robots, JSON-LD, IndexNow dry-run rules, referral attribution, and contact validation.')
} finally {
  child.kill()
  await exit
}
