import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { loadVisitorWedding } from '~/app/w/[websiteSubUrl]/_lib/load-visitor-wedding'
import { grantWebsiteAccess } from '~/app/w/[websiteSubUrl]/_lib/website-access'
import { getWebsiteBasePath } from '~/app/w/[websiteSubUrl]/_lib/website-base-path'
import PasswordPage from '~/components/website/password-page'
import WeddingSurface from '~/components/website/wedding-surface'
import { resolveTemplate, TemplateThemeProvider } from '~/templates'
import { BluebirdNotice } from '~/templates/bluebird/components/notice'
import { BLUEBIRD_TEMPLATE_ID } from '~/templates/catalog'

type InvitationPageProps = {
  params: Promise<{
    websiteSubUrl: string
  }>
}

export async function generateMetadata({ params }: InvitationPageProps): Promise<Metadata> {
  const { websiteSubUrl } = await params
  const { loadResult } = await loadVisitorWedding(websiteSubUrl)

  return {
    title:
      loadResult.status === 'ready'
        ? `Invitation — ${loadResult.weddingData.groomFirstName} & ${loadResult.weddingData.brideFirstName}`
        : 'Invitation',
  }
}

export default async function InvitationPage({ params }: InvitationPageProps) {
  const { websiteSubUrl } = await params
  const { loadResult } = await loadVisitorWedding(websiteSubUrl)

  const verifyWebsitePassword = async (passwordInput: string) => {
    'use server'
    return grantWebsiteAccess(websiteSubUrl, passwordInput)
  }

  if (loadResult.status === 'not-found') return notFound()
  if (loadResult.status === 'password-required') {
    return <PasswordPage verifyWebsitePassword={verifyWebsitePassword} />
  }

  const { weddingData } = loadResult
  const invitationLocked = !weddingData.websiteBuilderEnabled || !weddingData.website.isRsvpEnabled
  // shortcut: only Bluebird has a themed notice; other templates keep the old 404 until they get one.
  if (invitationLocked && weddingData.website.templateId === BLUEBIRD_TEMPLATE_ID) {
    return (
      <TemplateThemeProvider template={resolveTemplate(BLUEBIRD_TEMPLATE_ID)}>
        <BluebirdNotice
          title='Invitations to come'
          message='Our invitations are on their way. Check back soon. Everything else you need is on our website.'
          linkHref={(await getWebsiteBasePath(websiteSubUrl)) || '/'}
          linkLabel='Back to the website'
        />
      </TemplateThemeProvider>
    )
  }

  return (
    <WeddingSurface websiteSubUrl={websiteSubUrl} weddingData={weddingData} surface='Invitation' />
  )
}
