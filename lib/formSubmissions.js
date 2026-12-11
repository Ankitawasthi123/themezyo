import { NextResponse } from 'next/server'
import { sendApiNotification } from './emailNotifications'

const maxBodyBytes = 32 * 1024
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function submissionResponse(message, status, extra = {}) {
  return NextResponse.json({ message, ...extra }, { status, headers: { 'Cache-Control': 'no-store' } })
}

export async function readSubmission(request, fields) {
  if (Number(request.headers.get('content-length')) > maxBodyBytes) {
    return { error: submissionResponse('Form submission is too large.', 413) }
  }

  const reader = request.body?.getReader()
  if (!reader) return { error: submissionResponse('Invalid JSON body.', 400) }

  const decoder = new TextDecoder()
  let bytes = 0
  let raw = ''
  let payload
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > maxBodyBytes) {
        await reader.cancel()
        return { error: submissionResponse('Form submission is too large.', 413) }
      }
      raw += decoder.decode(value, { stream: true })
    }
    payload = JSON.parse(raw + decoder.decode())
  } catch {
    return { error: submissionResponse('Invalid JSON body.', 400) }
  } finally {
    reader.releaseLock()
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { error: submissionResponse('Expected a JSON form object.', 400) }
  }

  const errors = {}
  const values = {}
  for (const [key, { min = 1, max }] of Object.entries(fields)) {
    const value = typeof payload[key] === 'string' ? payload[key].trim() : ''
    if (!value) errors[key] = 'Required'
    else if (value.length < min) errors[key] = 'Please add at least ' + min + ' characters.'
    else if (value.length > max) errors[key] = 'Please use at most ' + max + ' characters.'
    else if (key === 'email' && !emailPattern.test(value)) errors[key] = 'Invalid email address.'
    else values[key] = key === 'email' ? value.toLowerCase() : value
  }

  if (Object.keys(errors).length) {
    return { error: submissionResponse('Please check the form fields.', 422, { errors }) }
  }

  return { values }
}

export async function deliverSubmission(notification) {
  try {
    const result = await sendApiNotification(notification)
    if (result.sent) return submissionResponse('Request received.', 201)
    console.warn('Form delivery unavailable:', result.reason)
  } catch {
    console.error('Form delivery failed unexpectedly.')
  }
  return submissionResponse('We could not send your request. Please try again or email support directly.', 503)
}
