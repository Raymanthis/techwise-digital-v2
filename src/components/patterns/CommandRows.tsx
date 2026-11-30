import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

import { Prompt } from '@/components/ui/Button'

export type CommandItem = { key: string; verb: string; line?: string | null; href: string; target: string }

/**
 * VR — command rows (new; the brand's prompt idea made into a section). "What we do with it": each row reads like
 * a typed command — the prompt chip, the verb in caps, then what it means in plain words and the service that does
 * it. The whole row links to that service; on hover the caret blinks in the chip. Variants come from the band:
 * on ink (the signature) the verb is accent; on paper or white it is ink.
 */
export function CommandRows({ items }: { items: CommandItem[] }) {
  return (
    <ol className="cmd-list">
      {items.map((c) => (
        <li key={c.key}>
          <Link href={c.href} className="cmd-row" data-nav-name={c.target}>
            <span className="cmd-verb">
              <Prompt className="cmd-chip" />
              <span className="caps-label">{c.verb}</span>
            </span>
            {c.line && <span className="cmd-line">{c.line}</span>}
            <span className="cmd-target">
              <ChevronRight size={14} strokeWidth={2.4} aria-hidden />
              {c.target}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
