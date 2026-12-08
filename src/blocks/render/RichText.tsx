import { RichText } from '@payloadcms/richtext-lexical/react'
import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'

import { StatementBand } from '@/components/patterns/StatementBand'
import { blockAnchor } from '@/lib/view/anchor'
import type { RichTextBlock as Data } from '@/payload-types'

type Lexical = NonNullable<Data['content']>
type LexNode = Lexical['root']['children'][number]

/** Long-form type for legal pages and articles: h2/h3 on the scale, ruled h2s, square bullets, underlined links. */
const prose = [
  'max-w-[45rem] text-[17px] leading-[1.7]',
  '[&>*+*]:mt-5',
  '[&_h2]:text-h3 [&_h2]:font-display [&>h2]:mt-14 [&>h2:first-child]:mt-0 [&>h2]:pt-6 [&>h2]:border-t [&>h2]:border-(--tone-line)',
  '[&_h3]:text-h4 [&_h3]:font-display [&>h3]:mt-10',
  '[&_ul]:pl-5 [&_ul]:list-[square] [&_ol]:pl-5 [&_ol]:list-decimal [&_li+li]:mt-2 [&_li]:pl-1',
  '[&_a]:underline [&_a]:underline-offset-[3px] [&_a]:decoration-1 hover:[&_a]:decoration-2',
  '[&_strong]:font-semibold',
].join(' ')

const isHeading = (n: LexNode | undefined) => n?.type === 'heading'

/**
 * RT — editor text on a Pages doc.
 * - `prose`: long-form or legal text in a readable column (h2/h3, lists, links) on a light band.
 * - `statement`: ST `split` — an opening heading in the text becomes the caps label on the left, the paragraphs the
 *   display statement on the right (a hub's or About's "what we believe").
 * Empty content draws nothing.
 */
export function RichTextBlock({ block }: { block: Data }) {
  const content = block.content
  const nodes = content?.root?.children ?? []
  if (!content || !nodes.length || !convertLexicalToPlaintext({ data: content }).trim()) return null
  const id = blockAnchor(block)

  if (block.variant === 'statement') {
    const [first, ...rest] = nodes
    const label = isHeading(first) ? plain(content, [first]) : null
    const statement = plain(content, isHeading(first) ? rest : nodes)
    if (!statement) return null
    return <StatementBand layout="split" id={id ?? (block.id ? `statement-${block.id}` : undefined)} heading={label} statement={statement} items={[]} />
  }

  return (
    <section className="surface-paper" id={id}>
      <div className="wrap section" data-reveal>
        <RichText data={content} className={prose} />
      </div>
    </section>
  )
}

/** The visible text of some top-level nodes, paragraphs joined by a space. */
function plain(content: Lexical, children: LexNode[]): string {
  if (!children.length) return ''
  return convertLexicalToPlaintext({ data: { ...content, root: { ...content.root, children } } })
    .replace(/\s+/g, ' ')
    .trim()
}
