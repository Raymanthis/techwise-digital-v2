import type { ReactNode } from 'react'

export type Surface = 'paper' | 'white' | 'ink'

/**
 * Surfaces for a page's bands, in order, after an ink opener and before the ink footer (design direction §8):
 * light bands alternate paper → white; a band that asks for ink gets it only when neither neighbour is ink, so two
 * ink bands never touch — the last band is never ink because the footer is. Missing bands are simply not in the
 * list, so the rhythm holds whatever a record leaves out.
 */
export function allocateSurfaces(bands: { ink?: boolean }[], opener: Surface = 'ink'): Surface[] {
  const out: Surface[] = []
  let prev: Surface = opener
  bands.forEach((band, i) => {
    const last = i === bands.length - 1
    const surface: Surface = band.ink && prev !== 'ink' && !last ? 'ink' : prev === 'paper' ? 'white' : 'paper'
    out.push(surface)
    prev = surface
  })
  return out
}

/** One full-width band of a page: its surface, an anchor id, the heading that names it, and the one reveal. */
export function Band({ surface, id, headingId, children, className = '' }: { surface: Surface; id?: string; headingId?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`surface-${surface}`} aria-labelledby={headingId}>
      <div className={`wrap section ${className}`} data-reveal>
        {children}
      </div>
    </section>
  )
}
