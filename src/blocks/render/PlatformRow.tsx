import Link from 'next/link'

import { SectionHead } from '@/components/patterns/SectionHead'
import { Prompt } from '@/components/ui/Button'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { OPTIONS } from '@/lib/view/options'
import { siteMegaMenus, sitePlatforms } from '@/lib/view/site'
import type { Platform, PlatformRowBlock as PlatformRowData } from '@/payload-types'

import { sectionHeading } from './shared'

const parentId = (p: Platform) => (typeof p.parent === 'object' && p.parent ? p.parent.id : (p.parent ?? null))

function PlatformLink({ platform, child = false }: { platform: Platform; child?: boolean }) {
  return (
    <Link href={`/platforms/${platform.slug}`} className={`index-row ${child ? 'is-child' : ''}`} data-nav-name={platform.title}>
      <span className="index-tile" aria-hidden>
        <LucideIcon icon={platform.icon} size={15} strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="block text-[16px] font-medium leading-snug">{platform.title}</span>
        {platform.navSummary && <span className="block text-[13px] muted leading-snug mt-0.5">{platform.navSummary}</span>}
      </span>
      <Prompt />
    </Link>
  )
}

/**
 * Platforms (paper) — new pattern, the reference is silent: one ruled column per product family under its caps
 * label. Each row is a 28 px icon tile, the product and its one-line summary; the prompt chip arrives on hover.
 * Products that belong to another (Power Apps, Power BI under Power Platform) sit indented beneath it on a
 * hairline elbow.
 */
export async function PlatformRowBlock({ block }: { block: PlatformRowData }) {
  const [platforms, megas] = await Promise.all([sitePlatforms(), siteMegaMenus()])
  const families = OPTIONS.platformFamily
    .map((f) => {
      const inFamily = platforms.filter((p) => p.family === f.value)
      const ids = new Set(inFamily.map((p) => p.id))
      const tops = inFamily.filter((p) => !parentId(p) || !ids.has(parentId(p)!))
      return { ...f, rows: tops.map((p) => ({ platform: p, children: inFamily.filter((c) => parentId(c) === p.id) })) }
    })
    .filter((f) => f.rows.length)
  if (!families.length) return null

  const hub = megas.find((m) => m.kind === 'platforms')
  const head = sectionHeading(block)
  const headingId = block.id ? `platforms-${block.id}` : undefined
  return (
    <section className="surface-paper" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && (
          <SectionHead {...head} id={headingId} action={hub ? { label: hub.hubLabel, href: hub.hubHref } : null} className="mb-12 lg:mb-16" />
        )}
        <div className={`grid gap-x-10 gap-y-12 ${families.length >= 3 ? 'lg:grid-cols-3' : families.length === 2 ? 'md:grid-cols-2' : ''}`}>
          {families.map((f) => (
            <div key={f.value} className="min-w-0">
              <h3 className="caps-micro muted mb-4">{f.label}</h3>
              <ul className="border-t hairline">
                {f.rows.map(({ platform, children }) => (
                  <li key={platform.id} className="border-b hairline">
                    <PlatformLink platform={platform} />
                    {children.length > 0 && (
                      <ul className="index-children">
                        {children.map((c) => (
                          <li key={c.id}>
                            <PlatformLink platform={c} child />
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
