import Link from 'next/link'
import { Bluebirds } from '~/templates/bluebird/components/bluebirds'
import { focusRing, paperCardStyle, sans, serif } from '~/templates/bluebird/components/primitives'

type BluebirdNoticeProps = {
  title: string
  message: string
  linkHref: string
  linkLabel: string
}

/** A small paper card for the moments a guest lands somewhere unexpected. */
export function BluebirdNotice({
  title,
  message,
  linkHref,
  linkLabel,
}: Readonly<BluebirdNoticeProps>) {
  return (
    <main className='flex min-h-screen items-center justify-center px-4 py-10 md:py-20'>
      <article
        className='flex w-full max-w-md flex-col items-center gap-5 bg-card px-8 py-12 text-center md:gap-6 md:px-12 md:py-14'
        style={paperCardStyle}
      >
        <Bluebirds className='w-40 md:w-48' />
        <h1 className={`${serif} text-balance text-3xl leading-tight md:text-4xl`}>{title}</h1>
        <p className='max-w-sm text-pretty text-base text-muted-foreground leading-7'>{message}</p>
        <Link
          href={linkHref}
          className={`${sans} ${focusRing} mt-2 inline-flex min-h-11 items-center border border-foreground px-8 text-[0.8125rem] text-foreground uppercase tracking-[0.24em] transition-colors hover:bg-foreground hover:text-background`}
        >
          {linkLabel}
        </Link>
      </article>
    </main>
  )
}
