import Image from 'next/image'
import { PLATES } from '~/templates/bluebird/components/primitives'

/** The couple's bird: a pair of Eastern Bluebirds on a branch, ink sketch with a light wash. */
export function Bluebirds({
  className = '',
  decorative = false,
  priority = false,
}: Readonly<{
  className?: string
  /** Leave it unnamed where something else names it (a labelled button). */
  decorative?: boolean
  priority?: boolean
}>) {
  return (
    <Image
      src={`${PLATES}/bluebirds.png`}
      alt={decorative ? '' : 'A pair of Eastern Bluebirds on a branch'}
      width={1512}
      height={689}
      priority={priority}
      className={`h-auto ${className}`}
    />
  )
}
