import type { CollectionConfig } from 'payload'

import { Articles } from './Articles'
import { FAQs } from './FAQs'
import { Industries } from './Industries'
import { Pages } from './Pages'
import { Platforms } from './Platforms'
import { Problems } from './Problems'
import { Services } from './Services'
import { Topics } from './Topics'

export const catalogueCollections: CollectionConfig[] = [
  Services,
  Platforms,
  Industries,
  Problems,
  FAQs,
  Topics,
  Articles,
  Pages,
]
