const aiHosts = {
  'chatgpt.com': 'chatgpt',
  'chat.openai.com': 'chatgpt',
  'gemini.google.com': 'gemini',
  'grok.com': 'grok',
  'claude.ai': 'claude',
  'perplexity.ai': 'perplexity',
  'copilot.microsoft.com': 'copilot',
  'search.brave.com': 'brave_search',
}

const campaignSources = {
  chatgpt: 'chatgpt',
  gemini: 'gemini',
  grok: 'grok',
  claude: 'claude',
  perplexity: 'perplexity',
  copilot: 'copilot',
  brave_search: 'brave_search',
}

export function classifyAiReferral(referrer, utmSource) {
  let host = ''
  try { host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, '') } catch {}
  const campaign = (utmSource || '').trim().toLowerCase()
  if (Object.hasOwn(aiHosts, host)) return { source: aiHosts[host], signal: 'referrer' }
  if (Object.hasOwn(aiHosts, campaign)) return { source: aiHosts[campaign], signal: 'utm_source' }
  if (Object.hasOwn(campaignSources, campaign)) return { source: campaignSources[campaign], signal: 'utm_source' }
  return null
}

export function getAiAttribution() {
  if (typeof window === 'undefined') return null
  const query = new URLSearchParams(window.location.search)
  const current = classifyAiReferral(document.referrer, query.get('utm_source'))
  const key = 'themezyo-ai-attribution'
  try {
    if (current) {
      sessionStorage.setItem(key, JSON.stringify(current))
      return current
    }
    const stored = JSON.parse(sessionStorage.getItem(key) || 'null')
    if (stored && Object.values(aiHosts).includes(stored.source) && ['referrer', 'utm_source'].includes(stored.signal)) return stored
  } catch {}
  return current
}

export function trackSiteEvent(name, parameters = {}) {
  if (typeof window === 'undefined' || /bot|crawler|spider|headless/i.test(navigator.userAgent)) return
  const attribution = getAiAttribution()
  const data = {
    page_path: location.pathname,
    ...(attribution ? { ai_source: attribution.source, ai_signal: attribution.signal } : {}),
    ...parameters,
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, data)
  } else {
    window.dataLayer ||= []
    window.dataLayer.push((function () { return arguments })('event', name, data))
  }
}
