import { NextResponse } from 'next/server'
import { deliverSubmission, readSubmission, submissionResponse } from '../../../lib/formSubmissions'
import { checkRateLimit } from '../../../lib/rateLimit'

const fields = { name: { max: 120 }, email: { max: 254 }, ideaTitle: { max: 160 }, category: { max: 100 }, details: { min: 20, max: 5000 } }

export function GET() {
  return NextResponse.json(
    { message: 'Project ideas must be submitted with a POST request.' },
    { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } }
  )
}

export async function POST(request) {
  if (!checkRateLimit(request, 'template-request', 5)) {
    return submissionResponse('Too many requests. Please try again later.', 429)
  }

  const { error, values } = await readSubmission(request, fields)
  if (error) return error

  return deliverSubmission({
    subject: 'New project idea submitted',
    title: 'New project idea',
    fields: { Name: values.name, Email: values.email, 'Idea title': values.ideaTitle, Category: values.category, Details: values.details },
  })
}
