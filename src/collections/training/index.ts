import type { CollectionConfig } from 'payload'

import { Bookings } from './Bookings'
import { Courses } from './Courses'
import { Sessions } from './Sessions'
import { SupportTiers } from './SupportTiers'
import { Waitlist } from './Waitlist'
import { WebhookEvents } from './WebhookEvents'

export const trainingCollections: CollectionConfig[] = [
  Courses,
  Sessions,
  Bookings,
  Waitlist,
  SupportTiers,
  WebhookEvents,
]
