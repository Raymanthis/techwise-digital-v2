import { NextResponse, type NextRequest } from 'next/server'

import { resolveRedirect } from './lib/redirects'

/** Sends addresses from the old site to their new home with a permanent (301) redirect. */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const hit = resolveRedirect(pathname, search)
  if (!hit) return NextResponse.next()
  return NextResponse.redirect(new URL(hit.location, request.url), hit.status)
}

export const config = {
  // Skip the admin, the API and static assets; only page addresses can be old-site addresses.
  matcher: ['/((?!api|admin|_next/static|_next/image|favicon.ico|images|fonts).*)'],
}
