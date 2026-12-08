import { RichText } from '@payloadcms/richtext-lexical/react'

import { Picture } from '@/components/ui/Picture'
import { blockAnchor } from '@/lib/view/anchor'
import { toImage } from '@/lib/view/image'
import type { MediaTextBlock as Data } from '@/payload-types'

/**
 * Text beside a photo (About's story): the heading and editor text on 7/12, the graded photo on 5/12, on the side
 * the editor picks. Without a photo the text runs alone in a readable column — never an empty panel.
 */
export function MediaTextBlock({ block }: { block: Data }) {
  const image = toImage(block.image, 'hero')
  const hasBody = Boolean(block.body?.root?.children?.length)
  if (!block.heading && !hasBody) return null
  const headingId = block.id ? `media-text-${block.id}` : undefined
  const left = block.imageSide === 'left'
  const text = (
    <div className={image ? `lg:col-span-6 ${left ? 'lg:col-start-7' : ''} lg:row-start-1 self-center` : 'max-w-[45rem]'}>
      {block.heading && (
        <h2 id={headingId} className="text-h2 max-w-[18ch]">
          {block.heading}
        </h2>
      )}
      {hasBody && (
        <RichText
          data={block.body!}
          className={`${block.heading ? 'mt-8' : ''} text-[17px] leading-[1.7] muted [&>*+*]:mt-5 [&_a]:underline [&_a]:underline-offset-[3px] [&_ul]:pl-5 [&_ul]:list-[square]`}
        />
      )}
    </div>
  )
  return (
    <section className="surface-paper" id={blockAnchor(block)} aria-labelledby={block.heading ? headingId : undefined}>
      <div className={`wrap section ${image ? 'grid gap-10 lg:grid-cols-12 lg:gap-x-10' : ''}`} data-reveal>
        {text}
        {image && (
          <div className={`photo aspect-[4/3] lg:col-span-5 lg:row-start-1 ${left ? 'lg:col-start-1' : 'lg:col-start-8'}`}>
            <Picture image={image} sizes="(min-width: 1024px) 520px, 100vw" />
          </div>
        )}
      </div>
    </section>
  )
}
