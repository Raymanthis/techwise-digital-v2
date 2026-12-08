import { BadgeCheck, Award } from 'lucide-react'

import { RuledGrid } from '@/components/patterns/RuledGrid'
import { SectionHead } from '@/components/patterns/SectionHead'
import { blockAnchor } from '@/lib/view/anchor'
import { siteCertifications } from '@/lib/view/company'
import type { CertificationsStripBlock as Data } from '@/payload-types'

const ORDER = { 'partner-designation': 0, award: 1, 'staff-certification': 2 } as const

/**
 * RG · icons — partner designations first, then staff certifications: the title, and under it the exam code or
 * the programme that awards it. Sample entries are staging-only; none left → no band.
 */
export async function CertificationsStripBlock({ block }: { block: Data }) {
  const certs = [...(await siteCertifications())].sort((a, b) => ORDER[a.kind] - ORDER[b.kind])
  if (!certs.length) return null
  const headingId = block.id ? `certifications-${block.id}` : undefined
  const items = certs.map((c) => ({
    key: String(c.id),
    title: c.title,
    line: [c.code, c.issuer].filter(Boolean).join(' · ') || null,
    icon: c.kind === 'staff-certification' ? <BadgeCheck strokeWidth={2} /> : <Award strokeWidth={2} />,
  }))
  return (
    <section className="surface-paper" id={blockAnchor(block)} aria-labelledby={block.heading ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {block.heading && <SectionHead heading={block.heading} id={headingId} className="mb-12 lg:mb-16" />}
        <RuledGrid variant="icons" items={items} />
      </div>
    </section>
  )
}
