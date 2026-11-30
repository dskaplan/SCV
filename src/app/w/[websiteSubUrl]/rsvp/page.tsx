import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { loadVisitorWedding } from '~/app/w/[websiteSubUrl]/_lib/load-visitor-wedding'
import { resolveRecognizedRsvpHousehold } from '~/app/w/[websiteSubUrl]/_lib/recognized-rsvp-household'
import { grantWebsiteAccess } from '~/app/w/[websiteSubUrl]/_lib/website-access'
import { getWebsiteBasePath } from '~/app/w/[websiteSubUrl]/_lib/website-base-path'
import { RsvpFormProvider } from '~/components/contexts/rsvp-form-context'
import MainRsvpForm from '~/components/website/forms/main'
import PasswordPage from '~/components/website/password-page'
import RsvpNotAcceptingMessage from '~/components/website/rsvp-not-accepting-message'
import { resolveTemplate, TemplateThemeProvider } from '~/templates'
import { BluebirdNotice } from '~/templates/bluebird/components/notice'
import { BLUEBIRD_TEMPLATE_ID } from '~/templates/catalog'
import { VoyageSiteShell } from '~/templates/voyage/components/site-shell'

type RsvpPageProps = {
  params: Promise<{
    websiteSubUrl: string
  }>
}

export async function generateMetadata({ params }: RsvpPageProps): Promise<Metadata> {
  const { websiteSubUrl } = await params
  const { loadResult } = await loadVisitorWedding(websiteSubUrl)

  let title = 'RSVP'
  if (loadResult.status === 'ready') {
    const { groomFirstName, groomLastName, brideFirstName, brideLastName } = loadResult.weddingData
    const groomName = groomFirstName && groomLastName ? `${groomFirstName} ${groomLastName}` : ''
    const brideName = brideFirstName && brideLastName ? `${brideFirstName} ${brideLastName}` : ''
    const coupleName =
      groomName && brideName ? `${groomName} & ${brideName}` : groomName || brideName
    if (coupleName) title = `${coupleName} — RSVP`
  }

  return {
    title,
  }
}

export default async function RsvpPage({ params }: RsvpPageProps) {
  const { websiteSubUrl } = await params
  const basePath = await getWebsiteBasePath(websiteSubUrl)
  const { loadResult, inviteToken } = await loadVisitorWedding(websiteSubUrl)

  const verifyWebsitePassword = async (passwordInput: string) => {
    'use server'
    return grantWebsiteAccess(websiteSubUrl, passwordInput)
  }

  if (loadResult.status === 'not-found') return notFound()
  if (loadResult.status === 'password-required') {
    return <PasswordPage verifyWebsitePassword={verifyWebsitePassword} />
  }

  const template = resolveTemplate(loadResult.weddingData.website.templateId)

  if (!loadResult.weddingData.website.isRsvpEnabled) {
    return (
      <TemplateThemeProvider template={template}>
        {template.id === BLUEBIRD_TEMPLATE_ID ? (
          <BluebirdNotice
            title='RSVPs not yet open'
            message='We’re not quite ready to accept RSVPs yet. Check back soon!'
            linkHref={basePath || '/'}
            linkLabel='Back to the website'
          />
        ) : (
          <RsvpNotAcceptingMessage basePath={basePath} />
        )}
      </TemplateThemeProvider>
    )
  }

  // The guest cleared the gate — if we recognize their save-the-date invite,
  // skip the name search and drop them straight onto the confirm step.
  const recognizedHousehold = await resolveRecognizedRsvpHousehold(websiteSubUrl, inviteToken)

  const form = (
    <RsvpFormProvider recognizedHousehold={recognizedHousehold}>
      <MainRsvpForm
        weddingData={loadResult.weddingData}
        basePath={basePath}
        embedded={template.id === 'voyage' && loadResult.weddingData.websiteBuilderEnabled}
      />
    </RsvpFormProvider>
  )

  return (
    <TemplateThemeProvider template={template}>
      {template.id === 'voyage' && loadResult.weddingData.websiteBuilderEnabled ? (
        <VoyageSiteShell weddingData={loadResult.weddingData} path={basePath} current='rsvp'>
          {form}
        </VoyageSiteShell>
      ) : (
        form
      )}
    </TemplateThemeProvider>
  )
}
