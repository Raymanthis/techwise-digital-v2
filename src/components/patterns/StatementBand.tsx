import type { LucideIcon } from 'lucide-react'

/** The reference's statement band (paper): centred eyebrow as the heading, a large statement, small proof items. */
export function StatementBand({ heading, statement, items, id }: { heading?: string | null; statement?: string | null; items: { icon: LucideIcon; text: string }[]; id?: string }) {
  return (
    <section className="surface-paper" id={id} aria-labelledby={heading && id ? `${id}-h` : undefined}>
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
