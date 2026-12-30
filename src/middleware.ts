import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Countries blocked from the whole site. ISO 3166-1 alpha-2 codes.
const BLOCKED_COUNTRIES = new Set(['IN']);

export function middleware(request: NextRequest) {
  // Vercel sets this header from the visitor's IP address at the edge.
  const country = request.headers.get('x-vercel-ip-country');

  if (country && BLOCKED_COUNTRIES.has(country)) {
    return new NextResponse('Access denied. This website is not available in your country.', {
      status: 403,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/:path*',
};
