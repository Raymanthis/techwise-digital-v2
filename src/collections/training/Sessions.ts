import type {
  Access,
  CollectionAfterReadHook,
  CollectionBeforeChangeHook,
  CollectionConfig,
  NumberFieldSingleValidation,
  Payload,
} from 'payload'

import { adminOnly, isStaff, trainingStaff, trainingStaffField } from '../../access/roles'
import { publicRead } from '../../access/visibility'
import { sampleFields, seedMetaFields } from '../../fields'
import { seatsTaken } from '../../lib/booking/seats'
import { revalidateAfterChange, revalidateAfterDelete } from '../../lib/cms/revalidate'

const ZONE = 'Europe/London'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "5 Mar 2027" in UK time, independent of the server's locale data. */
export function formatSessionDate(value: string | Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: ZONE,
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).formatToParts(new Date(value))
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  return `${get('day')} ${MONTHS[get('month') - 1]} ${get('year')}`
}

/** Seats currently in use for a session: paid bookings plus unexpired holds. */
export async function countSeatsTaken(
  payload: Payload,
  sessionId: number | string,
  req?: Parameters<Payload['find']>[0]['req'],
): Promise<number> {
  const { docs } = await payload.find({
    collection: 'bookings',
    where: { and: [{ session: { equals: sessionId } }, { status: { in: ['paid', 'held', 'partially-refunded'] } }] },
    depth: 0,
    pagination: false,
    overrideAccess: true,
    req,
  })
  return seatsTaken(docs, new Date())
}

const validateCapacity: NumberFieldSingleValidation = async (value, { id, operation, req }) => {
  if (typeof value !== 'number' || value < 1) return 'Capacity must be at least 1.'
  if (operation === 'update' && id) {
    const taken = await countSeatsTaken(req.payload, id, req)
    if (value < taken) return `Capacity can't be lower than the ${taken} seats already taken`
  }
  return true
}

const addVirtualSeatFields: CollectionAfterReadHook = async ({ doc, req }) => {
  if (!doc?.id) return doc
  const taken = await countSeatsTaken(req.payload, doc.id, req)
  const capacity = typeof doc.capacity === 'number' ? doc.capacity : 0
  doc.seatsTaken = taken
  doc.seatsLeft = Math.max(0, capacity - taken)
  doc.isPast = doc.startsAt ? new Date(doc.startsAt).getTime() < Date.now() : false
  return doc
}

const setTitle: CollectionBeforeChangeHook = async ({ data, originalDoc, req }) => {
  const courseRef = data.course ?? originalDoc?.course
  const startsAt = data.startsAt ?? originalDoc?.startsAt
  if (!courseRef || !startsAt) return data

  let courseTitle: string | undefined
  if (typeof courseRef === 'object' && 'title' in courseRef) {
    courseTitle = courseRef.title as string
  } else {
    const id = typeof courseRef === 'object' ? courseRef.id : courseRef
    const course = await req.payload.findByID({
      collection: 'courses',
      id,
      depth: 0,
      overrideAccess: true,
      req,
    })
    courseTitle = course.title
  }
  data.title = `${courseTitle} — ${formatSessionDate(startsAt)}`
  return data
}

/** Public read, except that anonymous visitors never see `isTest` sessions, in any site mode. */
const sessionsRead: Access = async (args) => {
  const base = await publicRead('default')(args)
  if (isStaff(args.req.user)) return base
  const notTest = { isTest: { not_equals: true } }
  if (base === true) return notTest
  if (base === false) return false
  return { and: [base, notTest] }
}

export const Sessions: CollectionConfig = {
  slug: 'sessions',
  labels: { singular: 'Session', plural: 'Sessions' },
  admin: {
    group: 'Training',
    useAsTitle: 'title',
    defaultColumns: ['title', 'startsAt', 'capacity', 'seatsLeft', 'status'],
  },
  access: {
    read: sessionsRead,
    create: trainingStaff,
    update: trainingStaff,
    delete: adminOnly,
  },
  versions: { maxPerDoc: 50 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete], beforeChange: [setTitle], afterRead: [addVirtualSeatFields] },
  fields: [
    {
      name: 'title',
      type: 'text',
      admin: { readOnly: true, description: 'Filled in automatically from the course and date.' },
    },
    { name: 'course', type: 'relationship', relationTo: 'courses', required: true, index: true },
    {
      type: 'row',
      fields: [
        {
          name: 'startsAt',
          type: 'date',
          required: true,
          index: true,
          timezone: {
            defaultTimezone: ZONE,
            supportedTimezones: [{ label: 'UK time (Europe/London)', value: ZONE }],
            required: true,
          },
          admin: { date: { pickerAppearance: 'dayAndTime', timeIntervals: 15 } },
        },
        {
          name: 'endsAt',
          type: 'date',
          required: true,
          timezone: {
            defaultTimezone: ZONE,
            supportedTimezones: [{ label: 'UK time (Europe/London)', value: ZONE }],
            required: true,
          },
          admin: { date: { pickerAppearance: 'dayAndTime', timeIntervals: 15 } },
          validate: (value, { siblingData }) => {
            if (!value) return 'End time is required.'
            const start = (siblingData as { startsAt?: string | Date } | undefined)?.startsAt
            if (start && new Date(value as string | Date).getTime() <= new Date(start).getTime()) {
              return 'The end time must be after the start time.'
            }
            return true
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'capacity',
          type: 'number',
          required: true,
          min: 1,
          validate: validateCapacity,
        },
        {
          name: 'priceOverride',
          type: 'number',
          min: 0,
          admin: { description: 'In pence, excluding VAT. Leave empty to use the course price.' },
        },
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'scheduled',
          index: true,
          options: [
            { label: 'Scheduled', value: 'scheduled' },
            { label: 'Cancelled', value: 'cancelled' },
          ],
        },
      ],
    },
    {
      name: 'joiningLink',
      type: 'text',
      access: { read: trainingStaffField },
      admin: { description: 'Private. Sent to attendees by email; never shown on the website.' },
    },
    {
      name: 'isTest',
      type: 'checkbox',
      label: 'Test session',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Unlisted £1 live test session; reachable only by a signed admin link',
      },
    },
    { name: 'seatsTaken', type: 'number', virtual: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'seatsLeft', type: 'number', virtual: true, admin: { readOnly: true, position: 'sidebar' } },
    { name: 'isPast', type: 'checkbox', virtual: true, admin: { readOnly: true, position: 'sidebar' } },
    ...sampleFields(),
    ...seedMetaFields(),
  ],
}
