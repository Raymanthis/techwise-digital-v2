import type { Block } from 'payload'

import { certificationsStripBlock } from './certificationsStrip'
import { collectionIndexBlock } from './collectionIndex'
import { ctaBandBlock } from './ctaBand'
import { factsGridBlock } from './factsGrid'
import { familyCardsBlock } from './familyCards'
import { familyMapBlock } from './familyMap'
import { faqBlock } from './faq'
import { firstStepBlock } from './firstStep'
import { formEmbedBlock } from './formEmbed'
import { heroBlock } from './hero'
import { industryRailBlock } from './industryRail'
import { latestArticlesBlock } from './latestArticles'
import { mapBlock } from './map'
import { mediaTextBlock } from './mediaText'
import { platformRowBlock } from './platformRow'
import { problemRowsBlock } from './problemRows'
import { processStepsBlock } from './processSteps'
import { proofBandBlock } from './proofBand'
import { proofStripBlock } from './proofStrip'
import { richTextBlock } from './richText'
import { scenarioSpotlightBlock } from './scenarioSpotlight'
import { serviceAccordionBlock } from './serviceAccordion'
import { teamGridBlock } from './teamGrid'
import { tiersTableBlock } from './tiersTable'
import { timelineBlock } from './timeline'
import { upcomingSessionsBlock } from './upcomingSessions'

export const pageBlocks: Block[] = [
  heroBlock,
  proofStripBlock,
  familyCardsBlock,
  problemRowsBlock,
  serviceAccordionBlock,
  processStepsBlock,
  platformRowBlock,
  industryRailBlock,
  proofBandBlock,
  upcomingSessionsBlock,
  latestArticlesBlock,
  ctaBandBlock,
  richTextBlock,
  mediaTextBlock,
  factsGridBlock,
  timelineBlock,
  teamGridBlock,
  certificationsStripBlock,
  faqBlock,
  mapBlock,
  formEmbedBlock,
  collectionIndexBlock,
  tiersTableBlock,
  familyMapBlock,
  firstStepBlock,
  scenarioSpotlightBlock,
]
