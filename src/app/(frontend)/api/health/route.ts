// Liveness check for Railway (the service's health check path). Deliberately touches no database, so a
// slow or migrating Postgres never fails a deploy's health check.
export const dynamic = 'force-dynamic'

export function GET() {
  return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
}
