import Link from 'next/link'

import { Prompt } from '@/components/ui/Button'
import { LucideIcon } from '@/components/ui/LucideIcon'
import { Picture } from '@/components/ui/Picture'
import type { ImageData } from '@/lib/view/image'

export type GroupTile = { key: string | number; href: string; icon?: string | null; title: string; line?: string | null }
export type TileGroup = { key: string; id?: string; label: string; count?: string; image?: ImageData | null; tiles: GroupTile[] }

/**
 * GT — group tiles (new; the Industries hub's signature). One ruled row per group: the group's name and count on
 * the left, its tiles on the right (icon, name, one line, the prompt). Three (or six) tiles sit three across, two or four
 * two across, five three across with the first tile wide — no row is ragged. Variant `photo`: the group's one photo sits under its name — one photo per group, never
 * some tiles with photos and some without.
 */
/** Three across for multiples of three, two for even counts; five or seven go three across with the first tile wide. */
const wideFirst = (n: number) => n > 3 && n % 3 !== 0 && n % 2 !== 0
const colsFor = (n: number) => (n % 3 === 0 || wideFirst(n) ? 'sm:grid-cols-3' : 'sm:grid-cols-2')

export function GroupTiles({ groups, variant = 'plain' }: { groups: TileGroup[]; variant?: 'plain' | 'photo' }) {
  return (
    <div className="gt-groups">
      {groups.map((g) => (
        <section key={g.key} id={g.id} className="gt-group" aria-labelledby={g.id ? `${g.id}-title` : undefined}>
          <div className="lg:col-span-3 min-w-0">
            <h3 id={g.id ? `${g.id}-title` : undefined} className="text-h3 max-w-[14ch]">
              {g.label}
            </h3>
            {g.count && <p className="mt-3 caps-micro muted">{g.count}</p>}
            {variant === 'photo' && g.image && (
              <div className="photo aspect-[4/3] mt-8 hidden lg:block">
                <Picture image={g.image} decorative sizes="300px" />
              </div>
            )}
          </div>
          <ul className={`lg:col-span-9 grid gap-4 ${colsFor(g.tiles.length)}`}>
            {g.tiles.map((t, i) => (
              <li key={t.key} className={`min-w-0 ${i === 0 && wideFirst(g.tiles.length) ? 'sm:col-span-2' : ''}`}>
                <Link href={t.href} className="card gt-tile" data-nav-name={t.title}>
                  <span className="flex items-start justify-between">
                    <span className="icon-tile" aria-hidden>
                      <LucideIcon icon={t.icon} />
                    </span>
                    <Prompt className="card-chip bg-paper-200" />
                  </span>
                  <span className="mt-5 sm:mt-8 block text-h4 font-display">{t.title}</span>
                  {t.line && <span className="mt-2 block text-[14px] muted leading-snug">{t.line}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
