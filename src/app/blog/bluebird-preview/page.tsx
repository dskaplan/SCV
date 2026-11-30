// Temporary preview harness — delete before commit. ?surface=save-the-date shows the Save the Date.

import { resolveTemplate, TemplateThemeProvider } from '~/templates'
import { BluebirdHome } from '~/templates/bluebird/components/home'
import { BluebirdSaveTheDateCard } from '~/templates/bluebird/components/save-the-date'

const d = new Date('2027-06-12T00:00:00.000Z')
const ev = (
  id: string,
  name: string,
  startTime: string,
  venue: string,
  attire: string | null = null
) => ({
  id,
  name,
  date: d,
  startTime,
  endTime: null,
  venue,
  attire,
  description: null,
  weddingId: 'w',
  collectRsvp: true,
  questions: [],
})
const weddingData = {
  brideFirstName: 'Micaela',
  groomFirstName: 'David',
  brideLastName: 'M',
  groomLastName: 'K',
  date: { standardFormat: 'Saturday, June 12, 2027', numberFormat: '6/12/2027' },
  daysRemaining: 195,
  sections: [],
  websiteBuilderEnabled: true,
  events: [
    ev('2', 'Cocktails on the lawn', '18:00', 'The meadow'),
    ev('1', 'Ceremony', '17:00', 'By the creek', 'Garden cocktail'),
    ev('3', 'Dinner & dancing', '19:30', 'The barn'),
  ],
  website: {
    url: 'https://example.com',
    headerImageUrl: null,
    coverPhotoUrl: null,
    isRsvpEnabled: true,
    coupleImageUrls: [],
    introText: 'Join us for an evening at Mill Grove, where the phoebes come back every spring.',
  },
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ surface?: string }>
}) {
  const std = (await searchParams).surface === 'save-the-date'
  return (
    <div data-guest-surface>
      <TemplateThemeProvider template={resolveTemplate('bluebird')}>
        {std ? (
          <main className='flex min-h-screen items-center justify-center px-4 py-10 md:py-20'>
            <BluebirdSaveTheDateCard
              bride='Micaela'
              groom='David'
              dateLabel='June 12, 2027'
              websiteHref='/w/preview'
              websiteLabel='View our website'
              household={{
                names: ['Ada Lovelace', 'Charles Babbage'],
                updateHref: '/w/preview/save-the-date/update',
                updated: true,
                labels: {
                  updateDetails: 'Update your details',
                  detailsUpdated: 'Your details were updated.',
                  note: 'Formal invitation to come. For now, please make sure we have the correct names and mailing address for you.',
                },
              }}
            />
          </main>
        ) : (
          <BluebirdHome
            path='/w/preview'
            weddingData={weddingData as never}
            introText={weddingData.website.introText}
          />
        )}
      </TemplateThemeProvider>
    </div>
  )
}
