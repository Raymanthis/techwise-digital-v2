import type { Page } from '@/payload-types'

import { CtaBandBlock } from './CtaBand'
import { FamilyCardsBlock } from './FamilyCards'
import { HeroBlock } from './Hero'
import { IndustryRailBlock } from './IndustryRail'
import { LatestArticlesBlock } from './LatestArticles'
import { PlatformRowBlock } from './PlatformRow'
import { ProblemRowsBlock } from './ProblemRows'
import { ProcessStepsBlock } from './ProcessSteps'
import { ProofBandBlock } from './ProofBand'
import { ProofStripBlock } from './ProofStrip'
import { ServiceAccordionBlock } from './ServiceAccordion'
import { UpcomingSessionsBlock } from './UpcomingSessions'

export type LayoutBlock = NonNullable<Page['layout']>[number]

/** One server component per block type. A block type without a renderer yet draws nothing. */
function RenderBlock({ block }: { block: LayoutBlock }) {
  switch (block.blockType) {
    case 'hero':
      return <HeroBlock block={block} />
    case 'proofStrip':
      return <ProofStripBlock block={block} />
    case 'familyCards':
      return <FamilyCardsBlock block={block} />
    case 'problemRows':
      return <ProblemRowsBlock block={block} />
    case 'serviceAccordion':
      return <ServiceAccordionBlock block={block} />
    case 'processSteps':
      return <ProcessStepsBlock block={block} />
    case 'platformRow':
      return <PlatformRowBlock block={block} />
    case 'industryRail':
      return <IndustryRailBlock block={block} />
    case 'proofBand':
      return <ProofBandBlock block={block} />
    case 'upcomingSessions':
      return <UpcomingSessionsBlock block={block} />
    case 'latestArticles':
      return <LatestArticlesBlock block={block} />
    case 'ctaBand':
      return <CtaBandBlock block={block} />
    default:
      return null
  }
}

/** A page's blocks, in the order the editor set them. */
export function RenderBlocks({ blocks }: { blocks: Page['layout'] }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, i) => (
        <RenderBlock key={block.id ?? `${block.blockType}-${i}`} block={block} />
      ))}
    </>
  )
}
