import { ImageResponse } from 'next/og'
import { siteName, siteTitle } from '../../lib/siteIdentity'

export const dynamic = 'force-static'

export function GET() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 84, background: 'linear-gradient(135deg, #090e21, #18275b)', color: '#fff' }}>
      <div style={{ fontSize: 40, color: '#a5f3fc', marginBottom: 32 }}>{siteName}</div>
      <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.08, maxWidth: 980 }}>{siteTitle}</div>
    </div>,
    { width: 1200, height: 630 },
  )
}
