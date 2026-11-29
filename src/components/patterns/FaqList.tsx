import { RichText } from '@payloadcms/richtext-lexical/react'
import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'

import { Accordion } from '@/components/ui/interactive'
import type { Faq } from '@/payload-types'

/** FAQ records as the style guide's accordion (first answer open); answers keep their rich text. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <Accordion
      size="md"
      items={faqs.map((f) => ({
        title: f.question,
        body: <RichText data={f.answer} className="faq-answer muted" />,
      }))}
    />
  )
}

/** FAQPage structured data for the same records (the answers as plain text). */
export function faqStructuredData(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: convertLexicalToPlaintext({ data: f.answer }).trim() },
    })),
  }
}
