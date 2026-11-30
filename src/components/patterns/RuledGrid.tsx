import Link from 'next/link'
import type { ReactNode } from 'react'

export type RuledItem = { key: string; title: string; line?: string | null; icon?: ReactNode; href?: string }

/** Columns that fill every row (never a lone item): 4, 7 and 8 sit four across, others three. */
const fullRows = (n: number) => ([4, 7, 8].includes(n) ? 'lg:grid-cols-4' : 'lg:grid-cols-3')

/**
 * RG — the ruled grid: items under a hairline, each with a small index (or an icon tile), a title and a sentence.
 * Variants:
 * - `index` (default): three or four across, title at h4 — a service's deliverables;
 * - `pairs`: two across with titles at h3 and room for a longer paragraph — an industry's challenges;
 * - `icons`: as `index` with an accent icon tile in place of the number; each item may link (`href`), and `links`
 *   adds a caps label and a row of square tag links under the grid (an industry's platforms under its services).
 */
export function RuledGrid({
  items,
  variant = 'index',
  links,
}: {
  items: RuledItem[]
  variant?: 'index' | 'pairs' | 'icons'
  links?: { label?: string; items: { key: string; label: string; href: string }[] } | null
}) {
  if (variant === 'pairs') {
    // An odd count never leaves a lone item: the last one spans both columns, its title on the left and its
    // sentence aligned to the right-hand column.
    const odd = items.length % 2 === 1
    return (
      <ol className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {items.map((d, i) => {
          const n = (
            <span className="rg-n tabular-nums" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
          )
          if (odd && i === items.length - 1 && items.length > 1) {
            return (
              <li
                key={d.key}
                className="min-w-0 border-t hairline pt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 md:col-span-2 md:grid-cols-[auto_minmax(0,1fr)_calc(50%-1.5rem)]"
              >
                {n}
                <h3 className="text-h3 min-w-0">{d.title}</h3>
                {d.line && (
                  <p className="col-start-2 mt-4 md:col-start-3 md:row-start-1 md:mt-2 muted leading-relaxed max-w-[48ch]">
                    {d.line}
                  </p>
                )}
              </li>
            )
          }
          return (
            <li key={d.key} className="min-w-0 border-t hairline pt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6">
              {n}
              <div className="min-w-0">
                <h3 className="text-h3">{d.title}</h3>
                {d.line && <p className="mt-4 muted leading-relaxed max-w-[48ch]">{d.line}</p>}
              </div>
            </li>
          )
        })}
      </ol>
    )
  }
  const grid = (
    <ol className={`grid gap-x-8 gap-y-10 sm:grid-cols-2 ${fullRows(items.length)}`}>
      {items.map((d, i) => (
        <li key={d.key} className="min-w-0 border-t hairline pt-5">
          {variant === 'icons' && d.icon ? (
            <span className="icon-tile" aria-hidden>
              {d.icon}
            </span>
          ) : (
            <span className="caps-micro muted tabular-nums" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
          )}
          <h3 className="mt-4 text-h4">
            {d.href ? (
              <Link href={d.href} className="hover:underline underline-offset-4 decoration-1" data-nav-name={d.title}>
                {d.title}
              </Link>
            ) : (
              d.title
            )}
          </h3>
          {d.line && <p className="mt-3 text-[15px] muted leading-relaxed max-w-[38ch]">{d.line}</p>}
        </li>
      ))}
    </ol>
  )
  if (!links?.items.length) return grid
  return (
    <>
      {grid}
      <div className="mt-14 pt-6 border-t hairline flex flex-wrap items-center gap-x-5 gap-y-3">
        {links.label && <p className="caps-micro muted">{links.label}</p>}
        <ul className="flex flex-wrap gap-2">
          {links.items.map((l) => (
            <li key={l.key}>
              <Link href={l.href} className="tag tag--outline tag-link" data-nav-name={l.label}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
