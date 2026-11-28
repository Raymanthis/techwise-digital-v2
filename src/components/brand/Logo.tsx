import { useId } from 'react'

type Tone = 'light' | 'dark'

/**
 * The TechWise mark: an ink square holding a W drawn as one zig-zag stroke. The last upstroke is accent, so the W
 * finishes as a rising tick. Square ends, miter joins. 40-unit grid.
 */
export function LogoMark({ size = 40, title, className, onDark = false }: { size?: number; title?: string; className?: string; onDark?: boolean }) {
  const clip = useId()
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={className}
    >
      <defs>
        <clipPath id={clip}>
          <rect x="26" y="0" width="14" height="40" />
        </clipPath>
      </defs>
      <rect width="40" height="40" rx="2" fill={onDark ? 'var(--ink-700)' : 'var(--ink-900)'} />
      <path
        d="M8.5 11.5 L13.75 27.5 L20 15.5 L26.25 27.5 L31.5 11.5"
        fill="none"
        stroke="var(--on-dark)"
        strokeWidth="3.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeMiterlimit="6"
      />
      <path
        d="M20 15.5 L26.25 27.5 L31.5 11.5"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeMiterlimit="6"
        clipPath={`url(#${clip})`}
      />
    </svg>
  )
}

/** Horizontal lock-up (default), stacked (footer) or the mark alone. */
export function Logo({
  variant = 'horizontal',
  tone = 'light',
  size = 32,
  className = '',
}: {
  variant?: 'horizontal' | 'stacked' | 'mark'
  tone?: Tone
  size?: number
  className?: string
}) {
  if (variant === 'mark') return <LogoMark size={size} title="TechWise Digital" className={className} />
  const main = tone === 'dark' ? 'var(--on-dark)' : 'var(--ink-900)'
  const sub = tone === 'dark' ? 'var(--on-dark-muted)' : 'var(--ink-500)'
  const fs = Math.round(size * 0.62)
  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-start gap-3 ${className}`} aria-label="TechWise Digital" role="img">
        <LogoMark size={size} onDark={tone === 'dark'} />
        <span className="font-display leading-[0.95]" style={{ fontSize: fs * 1.15, letterSpacing: '-0.025em' }} aria-hidden>
          <span style={{ color: main, fontWeight: 620 }}>TechWise</span>
          <br />
          <span style={{ color: sub, fontWeight: 420 }}>Digital</span>
        </span>
      </span>
    )
  }
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: size * 0.32 }} aria-label="TechWise Digital" role="img">
      <LogoMark size={size} onDark={tone === 'dark'} />
      <span className="font-display whitespace-nowrap leading-none" style={{ fontSize: fs, letterSpacing: '-0.025em' }} aria-hidden>
        <span style={{ color: main, fontWeight: 620 }}>TechWise</span>
        <span style={{ color: sub, fontWeight: 420 }}> Digital</span>
      </span>
    </span>
  )
}
