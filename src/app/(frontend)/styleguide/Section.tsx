import type { ReactNode } from 'react'

export function SgSection({ id, n, title, lead, children, tone = 'paper' }: { id: string; n: string; title: string; lead?: ReactNode; children: ReactNode; tone?: 'paper' | 'white' | 'ink' }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`surface-${tone} scroll-mt-4`}>
      <div className="wrap py-20 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-12 mb-12">
          <div className="lg:col-span-4">
            <span className="eyebrow caps-micro">{n}</span>
            <h2 id={`${id}-h`} className="mt-4 text-h2">{title}</h2>
          </div>
          {lead && <div className="lg:col-span-6 lg:col-start-7 lg:pt-8 muted text-lead">{lead}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}

export function Spec({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-3 content-start ${className}`}>
      <p className="caps-micro muted">{label}</p>
      {children}
    </div>
  )
}
