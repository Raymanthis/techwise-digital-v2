import { FaqList, faqStructuredData } from '@/components/patterns/FaqList'
import { StickySplit, stickySplitGrid } from '@/components/patterns/StickySplit'
import { jsonLd } from '@/components/page/Breadcrumb'
import type { Faq, FaqBlock as FaqData } from '@/payload-types'

/** FQ — questions on a Pages doc: the sticky heading on the left, the style guide accordion on the right, plus FAQPage data. */
export function FaqBlock({ block }: { block: FaqData }) {
  const faqs = (block.faqs ?? []).filter((f): f is Faq => typeof f === 'object' && f !== null)
  if (!faqs.length || !block.heading) return null
  const headingId = block.id ? `faq-${block.id}` : 'faq-title'
  return (
    <section className="surface-paper" aria-labelledby={headingId}>
      <div className={`wrap section ${stickySplitGrid}`} data-reveal>
        <StickySplit heading={block.heading} headingId={headingId}>
          <FaqList faqs={faqs} />
        </StickySplit>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqStructuredData(faqs)) }} />
    </section>
  )
}
