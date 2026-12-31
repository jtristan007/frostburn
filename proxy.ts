import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/proxy'

const publicPaths = [
  '/',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/quote',
  '/pay',
  '/portal',
  '/terms',
  '/privacy',
  '/security',
  '/jobber-alternative',
  '/housecall-pro-alternative',
  '/servicetitan-alternative',
  '/fieldedge-alternative',
  '/hvac-software-small-business',
  '/hvac-invoicing-software',
  '/pricing',
  '/compare',
  '/templates',
  '/api/stripe/webhook',
  '/api/cron',
  // Search engine + social preview files -- must never redirect to /login.
  '/robots.txt',
  '/sitemap.xml',
  '/opengraph-image',
  '/twitter-image',
  // Install-as-app files (app/manifest.ts, app/apple-icon.png).
  '/manifest.webmanifest',
  '/apple-icon.png',
]

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (publicPaths.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    return NextResponse.next()
  }

  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|vtt)$).*)',
  ],
}
