import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import { createIndexNowPayload } from '../lib/indexNow.mjs'
import { classifyAiReferral } from '../lib/siteAnalytics.js'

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
  env: { ...process.env, HOSTNAME: '127.0.0.1', PORT: String(port) },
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

  const guide = await request('/llms.txt').then((response) => response.text())
  assert(guide.includes('/services/nextjs-application-repair'))
  assert(guide.includes('/assessment'))
  assert(guide.includes('/blog/why-nextjs-login-works-locally-but-fails-in-production'))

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
  console.log('Validated ' + urls.length + ' indexable pages over HTTP, canonical URLs, public metadata, robots, JSON-LD, IndexNow dry-run rules, referral attribution, and contact validation.')
} finally {
  child.kill()
  await exit
}
