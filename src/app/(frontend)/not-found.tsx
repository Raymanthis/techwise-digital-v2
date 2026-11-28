import type { Metadata } from 'next'

import { ActionLink } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Tag'
import { siteHeader } from '@/lib/view/site'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

/** 404 inside the site chrome: a plain heading and the four main sections from the menu as a way back in. */
export default async function NotFound() {
  const header = await siteHeader()
  const sections = (header.nav ?? []).filter((n) => n.megaKind && n.megaKind !== 'none')
  return (
    <section className="surface-paper">
      <div className="wrap section min-h-[60svh] grid content-center">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-5 text-h1 max-w-[16ch]">This page isn’t here.</h1>
        <p className="mt-5 text-lead muted max-w-[46ch]">It may have moved when the site was rebuilt. These are good places to pick up from.</p>
        {sections.length > 0 && (
          <ul className="mt-10 grid gap-3 sm:flex sm:flex-wrap sm:gap-x-8">
            {sections.map((s) => (
              <li key={s.href}>
                <ActionLink href={s.href}>{s.label}</ActionLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
