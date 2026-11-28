import { CaseStudyCard, TestimonialCard, type CaseCardData } from '@/components/patterns/Cards'
import { SectionHead } from '@/components/patterns/SectionHead'
import { listCaseStudies, listTestimonials } from '@/lib/cms'
import { toImage } from '@/lib/view/image'
import { isStaging } from '@/lib/site-mode'
import { label } from '@/lib/view/copy'
import { siteCopy } from '@/lib/view/site'
import type { CaseStudy, ProofBandBlock as ProofBandData, Testimonial } from '@/payload-types'

import { sectionHeading } from './shared'

const idOf = (v: unknown) => (typeof v === 'object' && v !== null ? (v as { id: number }).id : typeof v === 'number' ? v : null)

/** Results are shown on the live site only once the client has confirmed them; staging shows every one. */
function resultOf(study: CaseStudy) {
  const results = (study.results ?? []).filter((r) => r.figure && r.label)
  const usable = isStaging() ? results : results.filter((r) => r.clientConfirmed)
  return usable[0] ? { figure: usable[0].figure, label: usable[0].label } : undefined
}

/** A quote about a different client from the case study, so the band shows two voices, not one twice. */
function pickTestimonial(testimonials: Testimonial[], study: CaseStudy | undefined): Testimonial | undefined {
  if (!study) return testimonials[0]
  const sector = idOf(study.sector)
  return testimonials.find((t) => idOf(t.sector) !== sector) ?? testimonials[0]
}

/**
 * Proof (paper): the ink case-study card (7/12) beside a testimonial (5/12). On the live site sample records are
 * absent: with one of the two missing the other spans the row; with neither the section is not drawn.
 */
export async function ProofBandBlock({ block }: { block: ProofBandData }) {
  const [studies, testimonials, copy] = await Promise.all([listCaseStudies({ limit: 1 }), listTestimonials({ limit: 12 }), siteCopy()])
  const study = studies[0]
  const quote = pickTestimonial(testimonials, study)
  if (!study && !quote) return null

  let card: CaseCardData | null = null
  const readLabel = label(copy.labels?.readCaseStudy)
  const tagLabel = label(copy.labels?.caseStudy)
  if (study && readLabel) {
    const sector = typeof study.sector === 'object' && study.sector ? study.sector.title : null
    card = {
      title: study.title,
      href: `/case-studies/${study.slug}`,
      image: toImage(study.image, 'card'),
      tags: [...(tagLabel ? [{ label: tagLabel, tone: 'accent' as const }] : []), ...(sector ? [{ label: sector }] : [])],
      result: resultOf(study),
      actionLabel: readLabel,
    }
  }

  if (!card && !quote) return null
  const both = Boolean(card && quote)
  const head = sectionHeading(block)
  const headingId = block.id ? `proof-band-${block.id}` : undefined
  return (
    <section className="surface-paper" aria-labelledby={head ? headingId : undefined}>
      <div className="wrap section" data-reveal>
        {head && <SectionHead {...head} id={headingId} className="mb-12 lg:mb-16" />}
        <div className="grid gap-4 lg:grid-cols-12">
          {card && <CaseStudyCard data={card} className={both ? 'lg:col-span-7' : 'lg:col-span-12'} />}
          {quote && (
            <TestimonialCard
              quote={quote.quote}
              name={quote.name}
              role={quote.role}
              company={quote.companyDescriptor}
              className={both ? 'lg:col-span-5' : 'lg:col-span-12'}
            />
          )}
        </div>
      </div>
    </section>
  )
}
