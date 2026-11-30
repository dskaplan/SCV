import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import { getWebsiteBasePath } from '~/app/w/[websiteSubUrl]/_lib/website-base-path'

export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<{ websiteSubUrl: string }> }>): Promise<Metadata> {
  const { websiteSubUrl } = await params
  const basePath = await getWebsiteBasePath(websiteSubUrl)
  return {
    // Guest-facing titles stand alone: no platform "| OSWP" suffix on nested pages.
    title: { absolute: 'Wedding Website', template: '%s' },
    // The root layout sets `icons`, which hides the nested icon.tsx; re-declare it here
    // so every guest page (save the date, invitation, RSVP, …) shows the website's favicon.
    icons: [{ rel: 'icon', url: `${basePath}/icon`, type: 'image/png', sizes: '32x32' }],
  }
}

export default async function WeddingWebsiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {/* Guest-facing pages keep the original styling; see globals.css. */}
      <div data-guest-surface className='contents'>
        {children}
      </div>
    </NextIntlClientProvider>
  )
}
