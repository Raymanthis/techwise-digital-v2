import { IndexRow } from './IndexRow'

export type IndexItem = { key: string | number; href: string; icon?: string | null; title: string; line?: string | null; children?: IndexItem[] }
/** `id` anchors the group; `headingId` names it (the `lists` variant's `<h2>`). */
export type IndexGroup = { key: string; label: string; items: IndexItem[]; id?: string; headingId?: string }

/**
 * IX — ruled index columns. One column per group, each a heading over hairline rows of icon tile, name and an
 * optional line; the prompt arrives on hover. Children (Power Apps under Power Platform) sit indented on a hairline
 * elbow. Variants:
 * - `columns` (default): the groups side by side under tiny caps labels (Home's platforms on paper, industries on
 *   ink — the surface comes from the band);
 * - `lists`: two lists, each named by its own `<h2>` (a record page's "Platforms we use" beside "Where it fits
 *   best"); a single list keeps to two thirds of the width.
 */
export function IndexColumns({ groups, variant = 'columns' }: { groups: IndexGroup[]; variant?: 'columns' | 'lists' }) {
  if (variant === 'lists') {
    const both = groups.length > 1
    return (
      <div className={`grid gap-x-10 gap-y-16 ${both ? 'lg:grid-cols-2' : ''}`}>
        {groups.map((g) => (
          <div key={g.key} id={g.id} className={`min-w-0 ${both ? '' : 'lg:w-2/3'}`}>
            <h2 id={g.headingId} className="text-h2 mb-10">
              {g.label}
            </h2>
            <Rows items={g.items} />
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className={`grid gap-x-10 gap-y-12 ${groups.length >= 3 ? 'lg:grid-cols-3' : groups.length === 2 ? 'md:grid-cols-2' : ''}`}>
      {groups.map((g) => (
        <div key={g.key} id={g.id} className="min-w-0">
          <h3 className="caps-micro muted mb-4">{g.label}</h3>
          <Rows items={g.items} />
        </div>
      ))}
    </div>
  )
}

function Rows({ items }: { items: IndexItem[] }) {
  return (
    <ul className="border-t hairline">
      {items.map((p) => (
        <li key={p.key} className="border-b hairline">
          <IndexRow href={p.href} icon={p.icon} title={p.title} line={p.line} />
          {p.children && p.children.length > 0 && (
            <ul className="index-children">
              {p.children.map((c) => (
                <li key={c.key}>
                  <IndexRow href={c.href} icon={c.icon} title={c.title} line={c.line} child />
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )
}
