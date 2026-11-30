import { ButtonLink } from '@/components/ui/Button'

export type OptionCard = { key: string; title: string; body?: string | null; cta?: string | null; href: string }

/**
 * CG · options — two or three ways to work with us as numbered cards, each ending in an outline button (the page
 * keeps one primary). Three across when there are three, two otherwise, so no card sits alone on a row.
 */
export function OptionCards({ items }: { items: OptionCard[] }) {
  return (
    <ul className={`grid gap-4 ${items.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {items.map((o, i) => (
        <li key={o.key} className="card p-7 lg:p-8 flex flex-col">
          <span className="caps-micro muted tabular-nums" aria-hidden>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-8 text-h3">{o.title}</h3>
          {o.body && <p className="mt-4 text-[15px] muted leading-relaxed">{o.body}</p>}
          {o.cta && (
            <div className="mt-auto pt-8">
              <ButtonLink href={o.href} variant="outline" size="sm" data-engagement={o.title}>
                {o.cta}
              </ButtonLink>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
