import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Nonce-based Content-Security-Policy, generated per request so that
 * script-src never needs 'unsafe-inline'. Static headers that don't need a
 * nonce (HSTS, X-Content-Type-Options, etc.) live in next.config.ts instead
 * -- this file only owns the parts of the policy that must vary per
 * request. See SECURITY.md for the full policy rationale.
 */
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');

  const isDev = process.env.NODE_ENV !== 'production';

  const csp = [
    "default-src 'self'",
    // 'unsafe-eval' is required in development only, for Next.js Fast
    // Refresh / React DevTools bridge. Production never includes it.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'", // Tailwind's generated stylesheet is static, but inline `style` attrs (used for a few JS-driven values, e.g. FAQ max-height) require this.
    "img-src 'self' data: https://raw.githubusercontent.com",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' mailto:",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ');

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);
  return response;
}

export const config = {
  matcher: [
    // Run on everything except static assets and image optimization files.
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
