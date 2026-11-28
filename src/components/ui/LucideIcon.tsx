import * as Lucide from 'lucide-react'
import type { LucideProps } from 'lucide-react'
import type { ComponentType } from 'react'

const pascal = (name: string) =>
  name
    .trim()
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

const registry = Lucide as unknown as Record<string, unknown>

/**
 * A Lucide icon by the kebab-case name an editor typed in the CMS (`chart-column`, `building-2`). Server only:
 * the whole icon set stays on the server. An unknown or empty name draws nothing.
 */
export function LucideIcon({ icon, ...props }: { icon: string | null | undefined } & Omit<LucideProps, 'ref'>) {
  if (!icon) return null
  const found = registry[pascal(icon)]
  // Lucide icons are forwardRef objects; anything else under that name (helpers, the icons map) is not one.
  if (!found || typeof found !== 'object' || !('render' in found)) return null
  const Icon = found as ComponentType<LucideProps>
  return <Icon aria-hidden {...props} />
}
