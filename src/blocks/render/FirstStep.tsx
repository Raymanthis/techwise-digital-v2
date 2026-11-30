import { FirstStep } from '@/components/patterns/FirstStep'
import { label } from '@/lib/view/copy'
import { toImage } from '@/lib/view/image'
import { siteCopy, siteHowWeWork } from '@/lib/view/site'
import type { FirstStepBlock as FirstStepData } from '@/payload-types'

import { cta } from './shared'

/**
 * FS — first step: `panel` (paper), `band` (ink, with How we work's three steps as the track) or beside a photo.
 * A photo layout without a photo is drawn as the panel.
 */
export async function FirstStepBlock({ block }: { block: FirstStepData }) {
  if (!block.heading) return null
  const layout = block.layout === 'photo' && !block.image ? 'panel' : (block.layout ?? 'panel')
  const [hww, copy] = await Promise.all([siteHowWeWork(), siteCopy()])
  const steps = (hww.steps ?? []).map((s) => s.title).filter(Boolean)
  const headingId = block.id ? `first-step-${block.id}` : undefined
  return (
    <section className={layout === 'band' ? 'surface-ink' : 'surface-paper'} aria-labelledby={headingId}>
      <div className="wrap section" data-reveal>
        <FirstStep
          variant={layout}
          headingId={headingId}
          data={{
            eyebrow: block.eyebrow,
            title: block.heading,
            body: block.body,
            cta: cta(block.cta),
            image: toImage(block.image, 'hero'),
            track: layout === 'band' && steps.length ? { thenLabel: label(copy.platformPage?.startNext), steps } : null,
          }}
        />
      </div>
    </section>
  )
}
