import Link from 'next/link'

import { label } from '@/lib/view/copy'
import { siteCopy, siteHeader } from '@/lib/view/site'

type Crumb = { label: string; href: string }

/** An absolute URL for structured data, or null when the site's address is not configured. */
export function absoluteUrl(path: string): string | null {
  const base = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/+$/, '')
  return base ? `${base}${path}` : null
}

/** Serialises structured data for a `<script type="application/ld+json">`, with `<` escaped (Next's JSON-LD guide). */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/**
 * The inner-page breadcrumb: Home (Site copy) → the section as the main menu names it (the Header item whose link
 * is `section`) → the current page. The landmark's name is Site copy's `breadcrumb`; the current page carries
 * `aria-current`. Also writes the BreadcrumbList structured data. Without the Home label the trail is left out.
 */
export async function Breadcrumb({ section, current, path }: { section?: string; current: string; path: string }) {
  const [copy, header] = await Promise.all([siteCopy(), siteHeader()])
  const home = label(copy.labels?.breadcrumbHome)
  const name = label(copy.labels?.breadcrumb)
  if (!home || !name) return null

  const trail: Crumb[] = [{ label: home, href: '/' }]
  const item = section ? (header.nav ?? []).find((n) => n.href === section) : undefined
  if (item?.label) trail.push({ label: item.label, href: item.href })

  const urls = [...trail.map((c) => absoluteUrl(c.href)), absoluteUrl(path)]
  const structured = urls.every(Boolean)
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [...trail, { label: current, href: path }].map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.label,
          item: urls[i],
        })),
      }
    : null

  return (
    <nav aria-label={name} className="crumbs caps-micro">
      <ol>
        {trail.map((c) => (
          <li key={c.href}>
            <Link href={c.href}>{c.label}</Link>
            <span className="crumbs-sep" aria-hidden>
              /
            </span>
          </li>
        ))}
        <li>
          <span aria-current="page">{current}</span>
        </li>
      </ol>
      {structured && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />}
    </nav>
  )
}
