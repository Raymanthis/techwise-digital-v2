import type { ReactNode } from 'react'

export type StepItem = { key: string; icon: ReactNode; label: string; title: string; body?: string | null }

/** The reference's principles row: accent icon tile, a caps label, title and a short paragraph per item. */
export function StepsRow({ items }: { items: StepItem[] }) {
  const cols = items.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'
  return (
    <ol className={`grid gap-10 lg:gap-12 ${cols}`}>
      {items.map((s) => (
        <li key={s.key} className="min-w-0">
          <span className="icon-tile" aria-hidden>
            {s.icon}
          </span>
          <p className="mt-6 caps-micro muted">{s.label}</p>
          <h3 className="mt-2 text-h4">{s.title}</h3>
          {s.body && <p className="mt-3 text-[15px] muted leading-relaxed max-w-[40ch]">{s.body}</p>}
        </li>
      ))}
    </ol>
  )
}
