import type { ReactNode } from 'react'

/**
 * The split section opening used by SG, FQ and CN: the heading holds the left third and stays in view while the
 * right two thirds scroll (from 1024 px); on phones it simply sits above. `note` is a small line under the heading.
 */
export function StickySplit({ heading, headingId, note, children }: { heading: string; headingId: string; note?: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-[96px]">
          <h2 id={headingId} className="text-h2 max-w-[12ch]">
            {heading}
          </h2>
          {note && <div className="mt-6 text-[14px] muted max-w-[34ch]">{note}</div>}
        </div>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </>
  )
}

/** The grid classes a Band needs to hold a StickySplit. */
export const stickySplitGrid = 'grid gap-10 lg:grid-cols-12 lg:gap-x-10'
