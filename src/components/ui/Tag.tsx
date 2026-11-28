import type { ReactNode } from 'react'

export function Tag({ children, tone = 'neutral', className = '' }: { children: ReactNode; tone?: 'neutral' | 'ink' | 'accent' | 'outline'; className?: string }) {
  return <span className={`tag ${tone !== 'neutral' ? `tag--${tone}` : ''} ${className}`}>{children}</span>
}

const LEVELS = { Beginner: 1, Intermediate: 2, Advanced: 3 } as const

/** Level tag: one to three small bars before the word. */
export function LevelTag({ level }: { level: keyof typeof LEVELS }) {
  const n = LEVELS[level]
  return (
    <span className="tag tag--outline">
      <span className="level" aria-hidden>
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= n ? 'on' : ''} />
        ))}
      </span>
      {level}
    </span>
  )
}

/** Seat meter: one square per seat; free seats are outlined. */
export function Seats({ capacity, booked, showText = true }: { capacity: number; booked: number; showText?: boolean }) {
  const left = Math.max(0, capacity - booked)
  return (
    <span className="inline-flex flex-col gap-1.5">
      <span className="seats" aria-hidden>
        {Array.from({ length: capacity }, (_, i) => (
          <i key={i} className={i >= booked ? 'free' : ''} />
        ))}
      </span>
      {showText && (
        <span className="text-[13px] font-medium">
          {left === 0 ? 'Full — join the waitlist' : `${left} of ${capacity} seats left`}
        </span>
      )}
    </span>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`eyebrow caps-micro ${className}`}>{children}</span>
}
