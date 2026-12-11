const attempts = new Map()
const maxTrackedClients = 10000
let nextCleanup = 0

function getClientAddress(request) {
  // Nginx sets X-Real-IP or appends the connected address to X-Forwarded-For.
  return request.headers.get('x-real-ip')?.trim().slice(0, 128) ||
    request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim().slice(0, 128) ||
    'unknown'
}

export function checkRateLimit(request, scope, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now()
  if (now >= nextCleanup) {
    for (const [key, entry] of attempts) {
      if (entry.expiresAt <= now) attempts.delete(key)
    }
    nextCleanup = now + 60000
  }

  const key = scope + ':' + getClientAddress(request)
  const entry = attempts.get(key)
  if (!entry && attempts.size >= maxTrackedClients) return false
  const recent = (entry?.times || []).filter((timestamp) => now - timestamp < windowMs)
  if (recent.length >= limit) return false

  recent.push(now)
  attempts.set(key, { times: recent, expiresAt: now + windowMs })
  return true
}
