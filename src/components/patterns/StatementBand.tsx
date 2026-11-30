import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import type { Surface } from '@/components/page/Band'

/**
 * ST — the reference's statement band. `centred` (Home): the eyebrow as the heading, a large statement, small
 * proof items. `split` (new): the eyebrow heading on the left third, the statement on the right two thirds, with
 * the proof items (or an action) under it, left-aligned — an inner page's or hub's opening statement.
 */
export function StatementBand({
  heading,
  statement,
  items,
  id,
  layout = 'centred',
  surface = 'paper',
  action,
}: {
  heading?: string | null
  statement?: string | null
  items: { icon: LucideIcon; text: string }[]
  id?: string
  layout?: 'centred' | 'split'
  surface?: Surface
  action?: ReactNode
}) {
  if (layout === 'split') {
    return (
      <section className={`surface-${surface}`} id={id} aria-labelledby={heading && id ? `${id}-h` : undefined}>
        <div className="wrap section grid gap-8 lg:grid-cols-12 lg:gap-x-10" data-reveal>
          <div className="lg:col-span-4">
            {heading && (
              <h2 id={id ? `${id}-h` : undefined} className="eyebrow caps-micro lg:mt-3">
                {heading}
              </h2>
            )}
          </div>
          <div className="lg:col-span-8">
            {statement && <p className="text-statement font-display max-w-[34ch]">{statement}</p>}
            {items.length > 0 && (
              <ul className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
                {items.map(({ icon: Icon, text }) => (
                  <li key={text} className="inline-flex items-center gap-3 text-[13px] font-medium max-w-[32ch]">
                    <Icon size={18} strokeWidth={1.75} aria-hidden />
                    {text}
                  </li>
                ))}
              </ul>
            )}
            {action && <div className="mt-10">{action}</div>}
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className={`surface-${surface}`} id={id} aria-labelledby={heading && id ? `${id}-h` : undefined}>
      <div className="wrap section text-center" data-reveal>
        {heading && (
          <h2 id={id ? `${id}-h` : undefined} className="eyebrow caps-micro">
            {heading}
          </h2>
        )}
        {statement && <p className="mt-8 text-statement font-display max-w-[32ch] mx-auto">{statement}</p>}
        {items.length > 0 && (
          <ul className="mt-14 flex flex-wrap justify-center gap-x-16 gap-y-8">
            {items.map(({ icon: Icon, text }) => (
              <li key={text} className="grid justify-items-center content-start gap-3 text-[13px] font-medium max-w-[32ch] text-balance">
                <Icon size={18} strokeWidth={1.75} aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
