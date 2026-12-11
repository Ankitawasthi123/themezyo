import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { getTemplateById } from '../../../data/templates'
import { sendApiNotification } from '../../../lib/emailNotifications'

const privateHeaders = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' }

export async function GET(request, { params }) {
  const { id } = await params
  const template = getTemplateById(id)
  if (!template) return new Response('Template not found.', { status: 404, headers: privateHeaders })

  const city = request.nextUrl.searchParams.get('city')?.trim()
  if (!city || city.length > 120) return new Response('Enter a city up to 120 characters.', { status: 400, headers: privateHeaders })

  const publicPath = path.join(/* turbopackIgnore: true */ process.cwd(), 'public')
  const zipPath = template.zipPath && path.resolve(publicPath, template.zipPath.replace(/^\/+/, ''))
  if (!zipPath || !zipPath.startsWith(publicPath + path.sep) || path.extname(zipPath) !== '.zip') {
    return new Response('The template archive is temporarily unavailable. Please try again or contact support.', { status: 503, headers: privateHeaders })
  }

  let archive
  try {
    // postbuild copies the verified public archive directory into the standalone bundle.
    archive = await readFile(/* turbopackIgnore: true */ zipPath)
    if (archive.length < 22 || archive.subarray(0, 2).toString() !== 'PK') throw new Error('Invalid archive')
  } catch {
    console.error('Template archive unavailable:', id)
    return new Response('The template archive is temporarily unavailable. Please try again or contact support.', { status: 503, headers: privateHeaders })
  }

  const fileName = path.basename(zipPath)
  await sendApiNotification({
    subject: template.title + ' template downloaded',
    title: 'Template downloaded',
    fields: {
      Template: template.title,
      'Template ID': id,
      Category: template.category,
      City: city,
      'Download file': fileName,
      'Downloaded at': new Date().toISOString(),
    },
  })

  return new Response(archive, {
    headers: {
      ...privateHeaders,
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="' + fileName + '"',
    },
  })
}
