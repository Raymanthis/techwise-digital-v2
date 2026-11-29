import Link from 'next/link'

import { Prompt } from '@/components/ui/Button'
import { LucideIcon } from '@/components/ui/LucideIcon'

/**
 * One ruled index row (platforms, industries, services): a 28 px icon tile, the name and an optional one-line
 * summary; the prompt chip arrives on hover and the tile turns accent. The whole row is the link. `child` is the
 * tighter row used for products indented under a parent.
 */
export function IndexRow({ href, icon, title, line, child = false }: { href: string; icon?: string | null; title: string; line?: string | null; child?: boolean }) {
  return (
    <Link href={href} className={`index-row ${child ? 'is-child' : ''}`} data-nav-name={title}>
      <span className="index-tile" aria-hidden>
        <LucideIcon icon={icon} size={15} strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="block text-[16px] font-medium leading-snug">{title}</span>
        {line && <span className="block text-[13px] muted leading-snug mt-0.5">{line}</span>}
      </span>
      <Prompt />
    </Link>
  )
}
