# Security

This document describes the security architecture, assumptions, and
practices implemented in this project. It is written for engineers
reviewing or extending the codebase.

**No claim of certification is made anywhere in this project.** The
practices below are described as "aligned with" or "informed by" the
referenced frameworks, never as certified or audited compliance, per the
migration brief's explicit instruction.

> Implementation follows security practices aligned with OWASP ASVS 5.0,
> the OWASP Top 10, and ISO/IEC 27001:2022 principles. This is **not** an
> ISO 27001 certification and no formal third-party audit has been
> performed.

## 1. Threat model

This is a **static marketing site with a client-side-only contact form**.
There is:

- no authentication or user accounts,
- no database,
- no server-side processing of form submissions (the "Contact" form opens
  the visitor's own mail client via a `mailto:` link — nothing is sent to
  or stored on any server operated by this application),
- no first-party cookies set by the application.

Given that, the realistic threat surface is: (a) content-injection /
defacement via XSS, (b) clickjacking, (c) dependency supply-chain risk,
(d) MIME-sniffing / protocol-downgrade issues, and (e) the third-party
asset the CTA globe animation depends on. Each is addressed below.

## 2. Security headers

Two mechanisms are used, split by whether the value needs to vary per
request:

- **`next.config.ts` → `headers()`** sets static headers on every
  response: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy: strict-origin-when-cross-origin`, a restrictive
  `Permissions-Policy`, and `Strict-Transport-Security` (HSTS, 2-year
  max-age, includes subdomains, preload-eligible — only meaningful once
  the production deployment is served over HTTPS with a valid cert).
- **`proxy.ts`** (Next.js 16's renamed `middleware.ts` convention)
  generates a fresh, cryptographically random nonce on every request and
  emits the `Content-Security-Policy` header, because a strict CSP
  requires a per-request nonce for `script-src` — a static header cannot
  express that.

### Content-Security-Policy, directive by directive

```
default-src 'self';
script-src 'self' 'nonce-<random>' 'strict-dynamic'[ 'unsafe-eval' in dev only];
style-src 'self' 'unsafe-inline';
img-src 'self' data: https://raw.githubusercontent.com;
font-src 'self';
connect-src 'self';
object-src 'none';
base-uri 'self';
form-action 'self' mailto:;
frame-ancestors 'none';
upgrade-insecure-requests;
```

- **`script-src`** never uses `unsafe-inline`. `'strict-dynamic'` plus the
  per-request nonce lets Next.js's own hydration/chunk-loader scripts run
  (they inherit trust from the nonced root script) without needing to
  allow-list every hashed bundle by hand. `'unsafe-eval'` is present
  **only** when `NODE_ENV !== 'production'`, because Next.js's dev-mode
  Fast Refresh requires it; the production build never includes it.
- **`style-src 'unsafe-inline'`** is a deliberate, documented relaxation.
  A handful of values are genuinely dynamic and set via React's `style={{
  ... }}` prop (the FAQ accordion's `max-height`, the language-switch
  label colors) rather than static Tailwind classes, because they depend
  on component state computed at runtime. `style-src` XSS impact is far
  lower than `script-src` (no arbitrary code execution — at most CSS-based
  data exfiltration via attribute/selector tricks, which the rest of this
  policy already constrains), so this is judged an acceptable trade-off
  for a site with no sensitive data to exfiltrate in the first place. If
  this changes (e.g. the app later handles authenticated data), tighten
  this to a nonce as well.
- **`img-src`** allow-lists exactly one external origin,
  `raw.githubusercontent.com`, because `components/ui/AsciiGlobeCanvas.tsx`
  loads a specular Earth texture from there to drive the decorative
  rotating globe (this was already an external dependency in the source
  HTML — see AUDIT.md). No other third-party image host is trusted.
- **`connect-src 'self'`** — the app makes no `fetch`/XHR calls to any
  origin, first- or third-party.
- **`form-action 'self' mailto:'`** — the only form on the page
  (`components/sections/Contact.tsx`) submits via `window.location.href =
  'mailto:...'`, not an HTML form POST, but the directive is scoped to
  allow that pattern explicitly rather than left overly permissive.
- **`frame-ancestors 'none'`** plus the static `X-Frame-Options: DENY`
  gives defense-in-depth against clickjacking across both modern
  (CSP-aware) and legacy browsers.

## 3. XSS protection

- **No `dangerouslySetInnerHTML` renders user input, anywhere.** The only
  use in the codebase is in `app/layout.tsx`, and it renders
  `JSON.stringify()` of five constants statically authored in
  `lib/structured-data.ts` — never anything derived from a request, a
  query string, or form input. It is also covered by the same per-request
  CSP nonce as every other script on the page.
- The contact form (`components/sections/Contact.tsx`) never renders
  user-supplied text back into the DOM; it only reads `FormData` values to
  build a `mailto:` URL, which the browser itself is responsible for
  escaping.
- All other text content is either static JSX or looked up by a
  compile-time-checked key from `lib/i18n/dictionary.ts` — there is no
  code path that renders arbitrary strings as HTML.

## 4. Secrets & environment variables

There are currently **no secrets, API keys, or environment variables** in
this project — see `.env.example` for the explanation. If a real backend
is added later for the contact form (recommended — see AUDIT.md), any
credentials must go in `.env.local` (never committed; already covered by
`.gitignore`) and only variables genuinely meant for the browser should
ever use the `NEXT_PUBLIC_` prefix.

## 5. Dependency management

- Dependencies are kept to the minimum needed for the stated stack: Next.js,
  React, Tailwind (+ PostCSS/Autoprefixer), and dev-only tooling
  (TypeScript, ESLint, Prettier, Vitest, Testing Library, Playwright).
  Nothing was added "because it's popular."
- Every version in `package.json` was resolved and verified to exist
  against the npm registry at the time of writing (see `README.md` →
  "Validation performed" for exact commands run).
- Run `bun install && bun audit` (or `npm audit` if using npm) periodically
  and before deploying, to catch newly disclosed vulnerabilities in
  transitive dependencies. This was not run against a live registry
  vulnerability database as part of this migration — see AUDIT.md → "Known
  limitations."

## 6. Client/server boundary

- Server Components are the default; `'use client'` is only added to
  components that genuinely need interactivity or browser APIs (language
  toggle, scroll listeners, canvas animations, form handling). See
  AUDIT.md for the one deliberate exception to "server components by
  default" (the client-side language switcher) and why it was necessary
  for functional parity with the source page.
- No component reads `process.env` values that aren't explicitly prefixed
  `NEXT_PUBLIC_` and intended for the browser (currently: none exist).

## 7. Error handling

- `app/error.tsx` and `app/not-found.tsx` render user-facing messages only.
  `error.tsx` explicitly logs `error.digest`/`error.message` to
  `console.error` (server/browser console, not the rendered page) and
  never interpolates `error.stack`, a file path, or any internal detail
  into the DOM.
- No route returns raw exception output to the client in production
  (Next.js's own default behavior for the App Router, left unmodified in
  `next.config.ts`).

## 8. CSRF

Not applicable in the current implementation: there are no state-changing
server requests (no API routes, no form POST to this origin — the
contact "form" opens a `mailto:` link client-side only). If a real
backend/API route is added later, revisit this section and add
origin-checking / CSRF tokens for any state-changing endpoint.

## 9. Incident reporting

This is a template project without a live production deployment or
operator at the time of writing. Before shipping to production, replace
this section with a real contact channel (e.g. `security@pakuantara.com`)
and, if applicable, a `security.txt` file per RFC 9116.

## 10. Secure deployment practices (recommendations)

- Serve exclusively over HTTPS (required for `Strict-Transport-Security`
  to have any effect, and for `upgrade-insecure-requests` to be
  meaningful).
- Keep `NODE_ENV=production` in the deployed environment so
  `'unsafe-eval'` never appears in the shipped CSP.
- Re-run `bun run lint`, `bun run typecheck`, `bun test`, and
  `bun run build` in CI on every change, per `.github`-style pipelines (not
  included in this deliverable, but the scripts are ready to be wired
  into one).
