import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

import type { Page } from '@/payload-types'

import { CollectionIndexBlock } from './CollectionIndex'
import { CtaBandBlock } from './CtaBand'
import { FamilyCardsBlock } from './FamilyCards'
import { FamilyMapBlock } from './FamilyMap'
import { FaqBlock } from './Faq'
import { FirstStepBlock } from './FirstStep'
import { HeroBlock } from './Hero'
import { IndustryRailBlock } from './IndustryRail'
import { LatestArticlesBlock } from './LatestArticles'
import { PlatformRowBlock } from './PlatformRow'
import { ProblemRowsBlock } from './ProblemRows'
import { ProcessStepsBlock } from './ProcessSteps'
import { ProofBandBlock } from './ProofBand'
import { ProofStripBlock } from './ProofStrip'
import { ScenarioSpotlightBlock } from './ScenarioSpotlight'
import { ServiceAccordionBlock } from './ServiceAccordion'
import { RichTextBlock } from './RichText'
import { MediaTextBlock } from './MediaText'
import { FactsGridBlock } from './FactsGrid'
import { TimelineBlock } from './Timeline'
import { TeamGridBlock } from './TeamGrid'
import { CertificationsStripBlock } from './CertificationsStrip'
import { MapBlock } from './Map'
import { FormEmbedBlock } from './FormEmbed'
import { TiersTableBlock } from './TiersTable'
import type { BlockPage } from './shared'
import { UpcomingSessionsBlock } from './UpcomingSessions'

export type LayoutBlock = NonNullable<Page['layout']>[number]

/** One server component per block type. A block type without a renderer yet draws nothing. */
function RenderBlock({ block, page }: { block: LayoutBlock; page?: BlockPage }) {
  switch (block.blockType) {
    case 'hero':
      return <HeroBlock block={block} page={page} />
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
    case 'collectionIndex':
      return <CollectionIndexBlock block={block} />
    case 'familyMap':
      return <FamilyMapBlock block={block} />
    case 'firstStep':
      return <FirstStepBlock block={block} />
    case 'scenarioSpotlight':
      return <ScenarioSpotlightBlock block={block} />
    case 'faq':
      return <FaqBlock block={block} />
    case 'richText':
      return <RichTextBlock block={block} />
    case 'mediaText':
      return <MediaTextBlock block={block} />
    case 'factsGrid':
      return <FactsGridBlock block={block} />
    case 'timeline':
      return <TimelineBlock block={block} />
    case 'teamGrid':
      return <TeamGridBlock block={block} />
    case 'certificationsStrip':
      return <CertificationsStripBlock block={block} />
    case 'map':
      return <MapBlock block={block} />
    case 'formEmbed':
      return <FormEmbedBlock block={block} />
    case 'tiersTable':
      return <TiersTableBlock block={block} />
    default:
      return null
  }
}

/**
 * A page's blocks, in the order the editor set them.
 * - `rhythm: 'fixed'` (Home): every block draws on its own surface, as designed for that page.
 * - `rhythm: 'auto'` (hubs and other Pages docs): the surfaces follow design direction §8 whatever order an editor
 *   picks — light bands alternate paper → white, a block that prefers ink gets it only when neither neighbour is
 *   dark (two dark bands never touch; the last band is never ink because the footer is), photo bands keep their
 *   photo. Blocks with nothing to show are dropped before the rhythm is worked out, so a missing band never
 *   leaves two of one surface side by side.
 */
export async function RenderBlocks({ blocks, page, rhythm = 'fixed' }: { blocks: Page['layout']; page?: BlockPage; rhythm?: 'fixed' | 'auto' }) {
  if (!blocks?.length) return null
  if (rhythm === 'fixed') {
    return (
      <>
        {blocks.map((block, i) => (
          <RenderBlock key={block.id ?? `${block.blockType}-${i}`} block={block} page={page} />
        ))}
      </>
    )
  }
  // Each block renderer is an async server function returning its band (a <section>) or null; resolve them first.
  type Drawn = { key: string; node: ReactNode; kind: Kind }
  const resolved = await Promise.all(
    blocks.map(async (block, i): Promise<Drawn | null> => {
      const el = RenderBlock({ block, page })
      const node: ReactNode = isValidElement(el) && typeof el.type === 'function' ? await (el.type as (p: unknown) => Promise<ReactNode> | ReactNode)(el.props) : el
      return node ? { key: block.id ?? `${block.blockType}-${i}`, node, kind: kindOf(block) } : null
    }),
  )
  const drawn = resolved.filter((d): d is Drawn => d !== null)

  const surfaces = allocate(drawn.map((d) => d.kind))
  return <>{drawn.map((d, i) => <SurfaceSwap key={d.key} node={d.node} surface={surfaces[i]} />)}</>
}

type Kind = 'opener' | 'photo' | 'dark' | 'light'

/** Which surface a block asks for: the inner opener and photo bands keep theirs; these prefer ink. */
function kindOf(block: LayoutBlock): Kind {
  switch (block.blockType) {
    case 'hero':
      return block.variant === 'photo' ? 'photo' : 'opener'
    case 'ctaBand':
      return block.image ? 'photo' : 'light'
    case 'serviceAccordion':
    case 'industryRail':
    case 'scenarioSpotlight':
    case 'familyMap':
      return 'dark'
    case 'processSteps':
      return block.layout === 'track' ? 'dark' : 'light'
    case 'firstStep':
      return block.layout === 'band' ? 'dark' : 'light'
    default:
      return 'light'
  }
}

type Tone = 'keep' | 'paper' | 'white' | 'ink'

function allocate(kinds: Kind[]): Tone[] {
  const out: Tone[] = []
  let prev: 'dark' | 'paper' | 'white' = 'dark'
  kinds.forEach((k, i) => {
    if (k === 'opener' || k === 'photo') {
      out.push('keep')
      prev = 'dark'
      return
    }
    const last = i === kinds.length - 1
    const nextDark = kinds[i + 1] === 'photo' || kinds[i + 1] === 'opener'
    if (k === 'dark' && prev !== 'dark' && !last && !nextDark) {
      out.push('ink')
      prev = 'dark'
      return
    }
    const tone = prev === 'paper' ? 'white' : 'paper'
    out.push(tone)
    prev = tone
  })
  return out
}

/**
 * Puts the allocated surface on a band: a root `<section>` gets its `surface-*` class swapped; a pattern component
 * (StatementBand) gets it as its `surface` prop. Anything else is left as drawn.
 */
function SurfaceSwap({ node, surface }: { node: ReactNode; surface: Tone }) {
  if (surface === 'keep' || !isValidElement(node)) return <>{node}</>
  if (typeof node.type === 'function') return cloneElement(node as ReactElement<{ surface?: string }>, { surface })
  const el = node as ReactElement<{ className?: string }>
  const cls = el.props.className
  if (el.type !== 'section' || typeof cls !== 'string' || !/\bsurface-(paper|white|ink)\b/.test(cls)) return <>{node}</>
  return cloneElement(el, { className: cls.replace(/\bsurface-(paper|white|ink)\b/, `surface-${surface}`) })
}
