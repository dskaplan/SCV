import type { InvitedHousehold } from '~/app/w/[websiteSubUrl]/_lib/invited-household'

type PersonalizedWelcomeProps = {
  invitedHousehold: InvitedHousehold
}

/**
 * A slim, theme-aware banner shown to guests we recognise from their invite
 * link. It greets the household by name and sits above the template's home
 * surface, inheriting the template's colours and fonts via CSS variables, so it
 * stays visually consistent across every template without per-template code.
 */
export function PersonalizedWelcome({ invitedHousehold }: Readonly<PersonalizedWelcomeProps>) {
  const labelFont = 'font-[family-name:var(--tpl-label-font,var(--tpl-body-font))]'

  return (
    <aside
      className='ui-welcome w-full border-border/60 border-b bg-primary/5 px-6 py-3 text-center'
      aria-label='Personalized welcome'
    >
      {/* 16px: the guest-site floor, for older relatives on phones. */}
      <p className={`text-balance text-base text-foreground/80 tracking-wide ${labelFont}`}>
        Welcome, <span className='font-medium text-foreground'>{invitedHousehold.greeting}</span>
        {' \u2014 '}we&apos;re so glad you&apos;re here.
      </p>
    </aside>
  )
}
