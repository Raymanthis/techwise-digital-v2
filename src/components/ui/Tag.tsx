import type { ReactNode } from 'react'

export function Tag({ children, tone = 'neutral', className = '' }: { children: ReactNode; tone?: 'neutral' | 'ink' | 'accent' | 'outline'; className?: string }) {
  return <span className={`tag ${tone !== 'neutral' ? `tag--${tone}` : ''} ${className}`}>{children}</span>
}

const LEVELS: Record<string, number> = { beginner: 1, intermediate: 2, advanced: 3 }

/** Level tag: one to three small bars before the word. `level` is the stored value; `label` the words shown. */
export function LevelTag({ level, label }: { level: string; label?: string }) {
  const n = LEVELS[level.toLowerCase()] ?? 0
  return (
    <span className="tag tag--outline">
      <span className="level" aria-hidden>
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= n ? 'on' : ''} />
        ))}
      </span>
      {label ?? level}
    </span>
  )
}

/** Seat meter: one square per seat; free seats are outlined. `text` is the line under it (e.g. "6 of 12 seats left"). */
export function Seats({ capacity, booked, text }: { capacity: number; booked: number; text?: string }) {
  return (
    <span className="inline-flex flex-col gap-1.5">
      <span className="seats" aria-hidden={text ? true : undefined}>
        {Array.from({ length: capacity }, (_, i) => (
          <i key={i} className={i >= booked ? 'free' : ''} />
        ))}
      </span>
      {text && <span className="text-[13px] font-medium">{text}</span>}
    </span>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`eyebrow caps-micro ${className}`}>{children}</span>
}
