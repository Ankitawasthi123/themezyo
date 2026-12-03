export function createIndexNowPayload(site, key, paths) {
  const origin = new URL(site)
  if (origin.protocol !== 'https:' || origin.username || origin.password) throw new Error('IndexNow needs a public HTTPS origin')
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw new Error('Invalid IndexNow key')
  const urlList = [...new Set(paths.map((input) => {
    const url = new URL(input, origin)
    if (url.origin !== origin.origin || url.username || url.password || url.search || url.hash ||
      !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(url.pathname) ||
      /^\/(?:api|downloads|admin|account)(?:\/|$)/.test(url.pathname)) {
      throw new Error('Expected a canonical, public page path: ' + input)
    }
    return url.href
  }))]
  if (!urlList.length || urlList.length > 100) throw new Error('Provide between 1 and 100 distinct changed URLs')
  return { host: origin.hostname, key, keyLocation: origin.origin + '/indexnow-key.txt', urlList }
}
