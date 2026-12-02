'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'

import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { HouseholdSubmitButton } from '~/components/website/household-invite/household-submit-button'
import type { HouseholdInviteData } from '~/server/application/household-invite/household-invite.service'

type HouseholdDetailsFormProps = {
  inviteData: HouseholdInviteData
  action: (formData: FormData) => Promise<void>
  errorMessage?: string | null
  inviteHref: string
}

// Fonts come from the wedding template the page is framed in.
const headingFont = 'font-[family-name:var(--tpl-heading-font)]'
const labelFont = 'font-[family-name:var(--tpl-label-font,var(--tpl-body-font))]'

const valueOrEmpty = (value: string | null) => value ?? ''

type ZippopotamPlace = { 'place name': string; 'state abbreviation': string }

// Fills city, state and country from a US zip code, keeping anything the guest typed.
// Free, keyless lookup; if it fails the guest just types the address as usual.
async function fillFromZip(zipInput: HTMLInputElement) {
  const form = zipInput.form
  if (!form) return
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement
  const zip = zipInput.value.trim()
  const country = field('country')
  if (!/^\d{5}$/.test(zip)) return
  if (country.value.trim() && !/^(us|usa|united states)$/i.test(country.value.trim())) return

  try {
    const res = await fetch(`https://api.zippopotam.us/us/${zip}`)
    if (!res.ok) return
    const place = ((await res.json()) as { places?: ZippopotamPlace[] }).places?.[0]
    if (!place) return
    const fillIfEmpty = (input: HTMLInputElement, value: string) => {
      if (!input.value.trim()) input.value = value
    }
    fillIfEmpty(field('city'), place['place name'])
    fillIfEmpty(field('state'), place['state abbreviation'])
    fillIfEmpty(country, 'United States')
  } catch {
    // Offline or blocked: nothing to fill.
  }
}

export function HouseholdDetailsForm({
  inviteData,
  action,
  errorMessage,
  inviteHref,
}: Readonly<HouseholdDetailsFormProps>) {
  const t = useTranslations('household')
  return (
    <form action={action} className='mt-10 space-y-10'>
      {errorMessage ? (
        <p
          role='alert'
          className='border border-destructive/30 bg-destructive/10 px-4 py-3 text-base text-destructive'
        >
          {errorMessage}
        </p>
      ) : null}

      <section className='space-y-5'>
        <h2 className={`${labelFont} text-muted-foreground text-xs uppercase tracking-[0.22em]`}>
          {t('members')}
        </h2>

        <div className='space-y-6'>
          {inviteData.guests.map((guest, index) => (
            <fieldset key={guest.id} className='border border-border p-5'>
              <input type='hidden' name='guestId' value={guest.id} />
              <legend className={`${headingFont} px-2 text-xl`}>
                {[guest.firstName, guest.lastName].filter(Boolean).join(' ')}
              </legend>

              <div className='mt-4 grid gap-4 md:grid-cols-2'>
                <div className='space-y-2'>
                  <Label htmlFor={`guest-${guest.id}-firstName`}>{t('firstName')}</Label>
                  <Input
                    id={`guest-${guest.id}-firstName`}
                    name={`guest-${guest.id}-firstName`}
                    defaultValue={guest.firstName}
                    required
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor={`guest-${guest.id}-lastName`}>{t('lastName')}</Label>
                  <Input
                    id={`guest-${guest.id}-lastName`}
                    name={`guest-${guest.id}-lastName`}
                    defaultValue={guest.lastName}
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor={`guest-${guest.id}-email`}>{t('email')}</Label>
                  <Input
                    id={`guest-${guest.id}-email`}
                    name={`guest-${guest.id}-email`}
                    type='email'
                    placeholder={index === 0 ? undefined : t('optional')}
                    className='placeholder:text-muted-foreground/60'
                    defaultValue={valueOrEmpty(guest.email)}
                  />
                </div>
              </div>
            </fieldset>
          ))}
        </div>
      </section>

      <section className='space-y-5'>
        <h2 className={`${labelFont} text-muted-foreground text-xs uppercase tracking-[0.22em]`}>
          {t('mailingAddress')}
        </h2>

        <div className='grid gap-4'>
          <div className='space-y-2'>
            <Label htmlFor='address1'>{t('streetAddress')}</Label>
            <Input
              id='address1'
              name='address1'
              autoComplete='address-line1'
              defaultValue={valueOrEmpty(inviteData.household.address1)}
            />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='address2'>{t('aptSuite')}</Label>
            <Input
              id='address2'
              name='address2'
              autoComplete='address-line2'
              defaultValue={valueOrEmpty(inviteData.household.address2)}
            />
          </div>
          <div className='grid gap-4 md:grid-cols-2'>
            <div className='space-y-2'>
              <Label htmlFor='zipCode'>{t('postalCode')}</Label>
              <Input
                id='zipCode'
                name='zipCode'
                autoComplete='postal-code'
                onBlur={(event) => fillFromZip(event.currentTarget)}
                defaultValue={valueOrEmpty(inviteData.household.zipCode)}
              />
            </div>
          </div>
          <div className='grid gap-4 md:grid-cols-2'>
            <div className='space-y-2'>
              <Label htmlFor='city'>{t('city')}</Label>
              <Input
                id='city'
                name='city'
                autoComplete='address-level2'
                defaultValue={valueOrEmpty(inviteData.household.city)}
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='state'>{t('stateProvince')}</Label>
              <Input
                id='state'
                name='state'
                autoComplete='address-level1'
                defaultValue={valueOrEmpty(inviteData.household.state)}
              />
            </div>
          </div>
          <div className='grid gap-4 md:grid-cols-2'>
            <div className='space-y-2'>
              <Label htmlFor='country'>{t('country')}</Label>
              <Input
                id='country'
                name='country'
                autoComplete='country-name'
                defaultValue={valueOrEmpty(inviteData.household.country)}
              />
            </div>
          </div>
        </div>
      </section>

      <p className='max-w-xl text-base text-muted-foreground leading-7'>{t('privacyNote')}</p>

      <div className='flex flex-wrap items-center gap-3'>
        <HouseholdSubmitButton />
        <Button asChild type='button' variant='outline'>
          <Link href={inviteHref}>{t('backToSaveTheDate')}</Link>
        </Button>
      </div>
    </form>
  )
}
