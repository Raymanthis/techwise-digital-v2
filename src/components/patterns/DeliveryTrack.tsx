/**
 * Three steps on a track (ink): a numbered square on a hairline that runs on to the next step, then the title,
 * the step's paragraph and, when there is one, a small "label · value" line (a typical length). The first square
 * is accent — "you start here". On phones the track turns and runs down the left. `tone="light"` (new) draws it
 * on paper or white: ink nodes, line-strong track.
 */
export function DeliveryTrack({ steps, tone = 'ink' }: { steps: { key: string; title: string; body?: string | null; meta?: { label: string; value: string } }[]; tone?: 'ink' | 'light' }) {
  const muted = tone === 'ink' ? 'text-on-dark-muted' : 'muted'
  return (
    <ol className={`step-track ${tone === 'light' ? 'step-track--light' : ''}`}>
      {steps.map((s, i) => (
        <li key={s.key}>
          <span className="step-node" aria-hidden>
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <h3 className="text-h3">{s.title}</h3>
            {s.body && <p className={`mt-4 text-[15px] leading-relaxed ${muted} max-w-[40ch]`}>{s.body}</p>}
            {s.meta && (
              <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 border-t hairline pt-4 text-[14px]">
                <span className={`caps-micro ${muted}`}>{s.meta.label}</span>
                <span className="font-medium">{s.meta.value}</span>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
