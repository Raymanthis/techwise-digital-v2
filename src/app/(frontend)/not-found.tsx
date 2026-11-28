import type { Metadata } from 'next'

import { ActionLink } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Tag'
import { siteCopy } from '@/lib/view/site'

export async function generateMetadata(): Promise<Metadata> {
  const copy = await siteCopy()
  return { ...(copy.notFound?.heading ? { title: copy.notFound.heading } : {}), robots: { index: false } }
}

/** 404 inside the site chrome: heading, one line and the links set in Site copy as a way back in. */
export default async function NotFound() {
  const nf = (await siteCopy()).notFound ?? {}
  const links = (nf.links ?? []).filter((l) => l.label && l.href)
  return (
    <section className="surface-paper">
      <div className="wrap section min-h-[60svh] grid content-center">
        {nf.eyebrow && <Eyebrow>{nf.eyebrow}</Eyebrow>}
        {nf.heading && <h1 className="mt-5 text-h1 max-w-[16ch]">{nf.heading}</h1>}
        {nf.body && <p className="mt-5 text-lead muted max-w-[46ch]">{nf.body}</p>}
        {links.length > 0 && (
          <ul className="mt-10 grid gap-3 sm:flex sm:flex-wrap sm:gap-x-8">
            {links.map((l) => (
              <li key={l.href}>
                <ActionLink href={l.href}>{l.label}</ActionLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
