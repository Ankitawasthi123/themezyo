import { NextResponse } from 'next/server'
import { deliverSubmission, readSubmission, submissionResponse } from '../../../lib/formSubmissions'
import { checkRateLimit } from '../../../lib/rateLimit'

const fields = { email: { max: 254 } }

export function GET() {
  return NextResponse.json(
    { message: 'Newsletter requests must be submitted with a POST request.' },
    { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } }
  )
}

export async function POST(request) {
  if (!checkRateLimit(request, 'newsletter', 10)) {
    return submissionResponse('Too many requests. Please try again later.', 429)
  }

  const { error, values } = await readSubmission(request, fields)
  if (error) return error

  return deliverSubmission({
    subject: 'New newsletter request',
    title: 'Newsletter email request',
    fields: { Email: values.email, Source: 'homepage_newsletter' },
  })
}
