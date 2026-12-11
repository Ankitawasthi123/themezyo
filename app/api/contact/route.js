import { NextResponse } from 'next/server'
import { deliverSubmission, readSubmission, submissionResponse } from '../../../lib/formSubmissions'
import { checkRateLimit } from '../../../lib/rateLimit'

const fields = { name: { max: 120 }, email: { max: 254 }, subject: { max: 160 }, message: { min: 10, max: 5000 } }

export function GET() {
  return NextResponse.json(
    { message: 'Contact messages must be submitted with a POST request.' },
    { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } }
  )
}

export async function POST(request) {
  if (!checkRateLimit(request, 'contact', 5)) {
    return submissionResponse('Too many requests. Please try again later.', 429)
  }

  const { error, values } = await readSubmission(request, fields)
  if (error) return error

  return deliverSubmission({
    subject: 'New contact form message',
    title: 'Contact form message',
    fields: { Name: values.name, Email: values.email, Subject: values.subject, Message: values.message },
  })
}
