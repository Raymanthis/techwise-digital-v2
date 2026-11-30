import Link from 'next/link'

import { Prompt } from '@/components/ui/Button'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { Picture } from '@/components/ui/Picture'
import type { ImageData } from '@/lib/view/image'

import { NeedFilterGrid, type FilterCard } from './NeedFilterGrid'

export type ServiceCardData = { slug: string; title: string; line?: string | null; outcome?: string | null; icon?: string | null; image?: ImageData | null; needs: string[] }
export type ServiceGroupData = { key: string; id?: string; label: string; services: ServiceCardData[] }

/**
 * CG · grouped — the Services hub's signature: a filter by need above the service cards in their groups. Each
 * group heads its own grid; the grid picks its columns (never more than four) and, when it must, lets the first
 * card span two (with the service's photo) so every row is full. The filter runs in the browser and keeps the
 * choice in the address (`?need=`); without script every card shows.
 */
export function ServiceGrid({
  groups,
  needs,
  labels,
}: {
  groups: ServiceGroupData[]
  needs: { value: string; label: string }[]
  labels: { filter?: string; all?: string; result?: string; count?: string; needTags?: boolean }
}) {
  const needLabel = (v: string) => needs.find((n) => n.value === v)?.label
  const cards: FilterCard[] = groups.flatMap((g) =>
    g.services.map((s) => ({
      group: g.key,
      key: s.slug,
      needs: s.needs,
      node: <ServiceCard service={s} needLabel={needLabel} />,
      wide: <ServiceCard service={s} needLabel={needLabel} wide />,
    })),
  )
  return (
    <NeedFilterGrid
      groups={groups.map((g) => ({ key: g.key, id: g.id, label: g.label }))}
      cards={cards}
      needs={labels.filter && labels.all ? needs : []}
      labels={labels}
    />
  )
}

/** A service card: icon tile and prompt chip, the name (the link), its short line and its needs as tags. */
function ServiceCard({ service: s, needLabel, wide = false }: { service: ServiceCardData; needLabel: (v: string) => string | undefined; wide?: boolean }) {
  const tags = s.needs.map(needLabel).filter(Boolean) as string[]
  const photo = wide && s.image
  return (
    <article className={`card h-full overflow-hidden ${photo ? 'sm:grid sm:grid-cols-2' : ''}`}>
      {photo && (
        <div className="photo hidden sm:block min-h-56">
          <Picture image={s.image!} decorative sizes="(min-width: 1024px) 320px, 50vw" />
        </div>
      )}
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start justify-between">
          <span className="icon-tile" aria-hidden>
            <LucideIcon icon={s.icon} />
          </span>
          <Prompt className="card-chip bg-paper-200" />
        </div>
        <h4 className={`mt-6 sm:mt-10 ${wide ? 'text-h3' : 'text-h4'}`}>
          <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 after:content-['']" data-nav-name={s.title}>
            {s.title}
          </Link>
        </h4>
        {(wide ? s.outcome || s.line : s.line) && <p className="mt-2 text-[14px] muted max-w-[40ch]">{wide ? s.outcome || s.line : s.line}</p>}
        {tags.length > 0 && (
          <ul className="mt-auto pt-6 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
