import { readFile } from 'node:fs/promises'
import { createIndexNowPayload } from '../lib/indexNow.mjs'

const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://themezyo.com'

async function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const paths = args.filter((arg) => arg !== '--dry-run')
  const key = (await readFile(new URL('../public/indexnow-key.txt', import.meta.url), 'utf8')).trim()
  const payload = createIndexNowPayload(site, key, paths)
  if (dryRun) {
    console.log(JSON.stringify({ host: payload.host, urlList: payload.urlList }, null, 2))
    return
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error('IndexNow rejected the submission with HTTP ' + response.status)
  console.log('IndexNow received ' + payload.urlList.length + ' distinct URL(s); HTTP ' + response.status + (response.status === 202 ? ' pending key validation' : ''))
}

main().catch((error) => {
  console.error('IndexNow notification failed: ' + error.message)
  process.exitCode = 1
})
