import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  const host = request.headers.get('host') || ''

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * 1. /api routes
     * 2. /_next (Next.js static & image files)
     * 3. Static assets in public folder (e.g. favicon.ico, logo.svg, sitemap.xml, robots.txt)
     */
    '/((?!api|_next|static|.*\\..*).*)',
  ],
}
