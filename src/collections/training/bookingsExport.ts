import type { Endpoint } from 'payload'

import { hasRole } from '../../access/roles'

type CsvBooking = {
  buyer?: { name?: string | null; email?: string | null; company?: string | null } | null
  attendees?: { name?: string | null; email?: string | null }[] | null
  quantity?: number | null
  amount?: number | null
  status?: string | null
  createdAt?: string | null
}

const HEADER = ['Buyer', 'Buyer email', 'Company', 'Attendees', 'Quantity', 'Amount (GBP)', 'Status', 'Created']

/** Quote a cell, and defuse spreadsheet formulas (a leading = + - @ would otherwise run). */
function cell(value: unknown): string {
  let text = value === null || value === undefined ? '' : String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

export function bookingsToCsv(bookings: CsvBooking[]): string {
  const rows = bookings.map((b) => [
    b.buyer?.name,
    b.buyer?.email,
    b.buyer?.company,
    (b.attendees ?? []).map((a) => `${a.name ?? ''} <${a.email ?? ''}>`).join('; '),
    b.quantity,
    typeof b.amount === 'number' ? (b.amount / 100).toFixed(2) : '',
    b.status,
    b.createdAt,
  ])
  return [HEADER, ...rows].map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n'
}

/** GET /api/bookings/export?session=<id> — training staff only. Without `session`, exports every booking. */
export const exportBookingsEndpoint: Endpoint = {
  path: '/export',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user, 'admin', 'training-manager')) {
      return Response.json({ errors: [{ message: 'You are not allowed to perform this action.' }] }, { status: 403 })
    }
    const sessionId = req.searchParams?.get('session')
    const { docs } = await req.payload.find({
      collection: 'bookings',
      where: sessionId ? { session: { equals: sessionId } } : {},
      sort: 'createdAt',
      depth: 0,
      pagination: false,
      overrideAccess: true,
      req,
    })
    return new Response(bookingsToCsv(docs as CsvBooking[]), {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="bookings${sessionId ? `-session-${sessionId}` : ''}.csv"`,
      },
    })
  },
}
