import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

/** The prompt glyph: a chevron, plus a block caret that appears after it on hover/focus of the host. */
export function Prompt({ className = '', live = false }: { className?: string; live?: boolean }) {
  return (
    <span className={`prompt ${live ? 'is-live' : ''} ${className}`} aria-hidden>
      <ChevronRight />
      <span className="caret" />
    </span>
  )
}

type Variant = 'primary' | 'ghost' | 'outline' | 'ink'
type Size = 'sm' | 'md' | 'lg'

type Common = {
  variant?: Variant
  size?: Size
  /** No chip (rare: dense toolbars). */
  bare?: boolean
  loading?: boolean
  /** Style guide only: force a visual state. */
  state?: 'hover' | 'focus' | 'active'
  children: ReactNode
  className?: string
}

function classes({ variant = 'primary', size = 'md', bare, loading, state, className = '' }: Omit<Common, 'children'>) {
  return [
    'btn',
    `btn--${variant}`,
    size !== 'md' ? `btn--${size}` : '',
    bare ? 'btn--bare' : '',
    loading ? 'is-loading' : '',
    state ? `is-${state}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
}

export function Button({ variant, size, bare, loading, state, className, children, ...rest }: Common & Omit<ComponentProps<'button'>, 'children'>) {
  return (
    <button type="button" className={classes({ variant, size, bare, loading, state, className })} aria-busy={loading || undefined} {...rest}>
      <span>{children}</span>
      {!bare && <Prompt />}
    </button>
  )
}

export function ButtonLink({ variant, size, bare, state, className, children, href, ...rest }: Common & Omit<ComponentProps<typeof Link>, 'children'>) {
  return (
    <Link href={href} className={classes({ variant, size, bare, state, className })} {...rest}>
      <span>{children}</span>
      {!bare && <Prompt />}
    </Link>
  )
}

/** Caps text link with the prompt chevron (cards, rows, "View all"). */
export function ActionLink({ children, className = '', state, ...rest }: { children: ReactNode; className?: string; state?: 'hover' } & Omit<ComponentProps<typeof Link>, 'children'>) {
  return (
    <Link className={`action-link ${state ? `is-${state}` : ''} ${className}`} {...rest}>
      <span>{children}</span>
      <Prompt />
    </Link>
  )
}
