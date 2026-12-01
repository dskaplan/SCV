import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

import { loadWeddingBySubUrl } from '~/app/w/[websiteSubUrl]/_lib/load-wedding-by-suburl'
import { BLUEBIRD_TEMPLATE_ID, TEMPLATE_CATALOG } from '~/templates/catalog'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

type IconRouteProps = {
  params: Promise<{ websiteSubUrl: string }>
}

export default async function Icon({ params }: IconRouteProps) {
  const { websiteSubUrl } = await params
  const loadResult = await loadWeddingBySubUrl(websiteSubUrl)

  // Bluebird uses the couple's bluebird, cropped to the male's head and breast.
  if (
    loadResult.status === 'ready' &&
    loadResult.weddingData.website.templateId === BLUEBIRD_TEMPLATE_ID
  ) {
    const bird = await readFile(
      join(process.cwd(), 'public/templates/bluebird/plates/bluebird-icon.png')
    )
    return new ImageResponse(
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F7F5F0',
          backgroundImage: `url(data:image/png;base64,${bird.toString('base64')})`,
          backgroundSize: '30px 30px',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: 7,
        }}
      ></div>,
      { ...size }
    )
  }

  let initials = 'W'
  let background = '#d98a6a'
  const color = '#ffffff'

  if (loadResult.status === 'ready') {
    const { brideFirstName, groomFirstName, website } = loadResult.weddingData
    const brideInitial = brideFirstName?.[0] ?? ''
    const groomInitial = groomFirstName?.[0] ?? ''
    initials = `${brideInitial}${groomInitial}`.toUpperCase() || 'W'

    const template =
      TEMPLATE_CATALOG.find((meta) => meta.id === website.templateId) ?? TEMPLATE_CATALOG[0]
    const [, accent] = template?.swatches ?? []
    background = accent ?? background
  }

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background,
        color,
        fontSize: 18,
        fontWeight: 600,
        letterSpacing: '0.02em',
      }}
    >
      {initials}
    </div>,
    { ...size }
  )
}
