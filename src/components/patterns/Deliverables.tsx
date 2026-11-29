/**
 * What's included: each deliverable as a ruled cell — a small index, the title, one sentence. Four across when the
 * count fills rows of four (4, 7, 8), three across otherwise, so the last row is never a lone item.
 */
export function Deliverables({ items }: { items: { key: string; title: string; line?: string | null }[] }) {
  const four = [4, 7, 8].includes(items.length)
  return (
    <ol className={`grid gap-x-8 gap-y-10 sm:grid-cols-2 ${four ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {items.map((d, i) => (
        <li key={d.key} className="min-w-0 border-t hairline pt-5">
          <span className="caps-micro muted tabular-nums" aria-hidden>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-4 text-h4">{d.title}</h3>
          {d.line && <p className="mt-3 text-[15px] muted leading-relaxed max-w-[38ch]">{d.line}</p>}
        </li>
      ))}
    </ol>
  )
}
